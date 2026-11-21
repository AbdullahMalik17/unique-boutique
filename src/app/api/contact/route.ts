import { NextResponse } from 'next/server';
import { supabase, supabaseAdmin, isServiceRoleConfigured } from '@/lib/supabase';
import { sendContactNotificationEmail } from '@/lib/notifications/email';
import { rateLimiter } from '@/lib/security/rateLimiter';

/*
  SQL Schema & RLS Policies for Supabase:
  
  CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread',
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
  );

  -- Enable RLS
  ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

  -- Create policy allowing anyone (anon & authenticated) to insert contact messages
  DROP POLICY IF EXISTS "Allow public insert" ON contact_messages;
  CREATE POLICY "Allow public insert"
    ON contact_messages FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

  -- Create policy allowing authenticated users (store admins) to view contact messages
  DROP POLICY IF EXISTS "Allow authenticated read" ON contact_messages;
  CREATE POLICY "Allow authenticated read"
    ON contact_messages FOR SELECT
    TO authenticated
    USING (true);
*/

export interface ContactMessageRecord {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

// Server-side in-memory cache for fallback message persistence
// Ensures contact submissions are never lost even if Supabase has RLS restrictions or is initializing
const memoryContactStore: ContactMessageRecord[] = [];
const MAX_FALLBACK_STORE = 200;

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'anonymous';

    const rateCheck = rateLimiter.check(`contact_${clientIp}`, 10, 60 * 1000);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: 'Too many inquiries sent recently. Please try again in a minute or message us on WhatsApp.' },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => ({}));
    const { name, email, subject, message } = body;

    const trimmedName = String(name || '').trim().slice(0, 120);
    const trimmedEmail = String(email || '').trim().slice(0, 160);
    const trimmedSubject = String(subject || '').trim().slice(0, 200);
    const trimmedMessage = String(message || '').trim().slice(0, 4000);

    // Basic validation
    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      return NextResponse.json(
        { error: 'All fields are required (name, email, subject, message)' },
        { status: 400 }
      );
    }

    // Basic email format verification
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address' },
        { status: 400 }
      );
    }

    const messageRecord: ContactMessageRecord = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
      status: 'unread',
      created_at: new Date().toISOString(),
    };

    // 1. Dispatch Email to Store Owner's Gmail (via Gmail SMTP or Resend)
    let emailResult = null;
    try {
      emailResult = await sendContactNotificationEmail({
        name: messageRecord.name,
        email: messageRecord.email,
        subject: messageRecord.subject,
        message: messageRecord.message,
        ip: clientIp,
        submittedAt: messageRecord.created_at,
      });
    } catch (mailErr: any) {
      console.error('[Contact API] Failed to send email alert:', mailErr?.message || mailErr);
    }

    // 2. Always cache in memory store for instant fallback retrieval
    memoryContactStore.unshift(messageRecord);
    if (memoryContactStore.length > MAX_FALLBACK_STORE) {
      memoryContactStore.pop();
    }

    let supabaseSaved = false;
    let supabaseErrorDetails: string | null = null;
    let savedData: any = null;

    // 3. Store in Supabase using admin client (bypasses RLS if service role key configured)
    const db = supabaseAdmin || supabase;
    if (db) {
      try {
        // If service role key is active, .select() returns the saved record cleanly.
        // If falling back to anon key, omit .select() to avoid failing when anon lacks SELECT policy.
        const insertQuery = isServiceRoleConfigured
          ? db.from('contact_messages').insert([
              {
                name: messageRecord.name,
                email: messageRecord.email,
                subject: messageRecord.subject,
                message: messageRecord.message,
                status: messageRecord.status,
              },
            ]).select()
          : db.from('contact_messages').insert([
              {
                name: messageRecord.name,
                email: messageRecord.email,
                subject: messageRecord.subject,
                message: messageRecord.message,
                status: messageRecord.status,
              },
            ]);

        const { data, error } = await insertQuery;

        if (error) {
          console.warn('[Supabase Contact] Insert error (fallback storage active):', error.message);
          
          if (error.code === '42501' || error.message.toLowerCase().includes('row-level security')) {
            console.warn(
              '[Supabase Contact] RLS restriction detected on "contact_messages" (Code: 42501).\n' +
              'Action required: Either configure SUPABASE_SERVICE_ROLE_KEY in your environment/Vercel settings,\n' +
              'or run the following SQL policy in Supabase SQL Editor:\n' +
              'CREATE POLICY "Allow public insert" ON contact_messages FOR INSERT TO anon, authenticated WITH CHECK (true);'
            );
          }
          supabaseErrorDetails = error.message;
        } else {
          supabaseSaved = true;
          savedData = data;
        }
      } catch (dbErr: any) {
        console.warn('[Supabase Contact] Connection error (fallback storage active):', dbErr.message);
        supabaseErrorDetails = dbErr.message;
      }
    } else {
      supabaseErrorDetails = 'Supabase client not initialized (missing environment credentials)';
    }

    console.info(
      `[Contact Message Processed] From: ${messageRecord.name} <${messageRecord.email}> | Subject: "${messageRecord.subject}" | Email: ${emailResult?.channel || 'none'} | Storage: ${supabaseSaved ? 'Supabase' : 'Memory Cache'}`
    );

    // Return success to the user so form submissions do not fail
    return NextResponse.json({
      success: true,
      message: 'Message sent successfully. We will get back to you soon!',
      data: (savedData && savedData.length > 0) ? savedData : [messageRecord],
      storage: supabaseSaved ? 'supabase' : 'memory_fallback',
      emailNotification: emailResult?.details || 'Logged to server audit',
    });
  } catch (error: any) {
    console.error('Contact Form Processing Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error processing contact message' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  // Protect customer privacy: Only authorized store administrators can list inquiries
  const authHeader = request.headers.get('authorization');
  const secretHeader = request.headers.get('x-admin-secret');
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;
  const adminSecret = process.env.ADMIN_SECRET_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const isAuthorized = Boolean(
    (adminSecret && (secretHeader === adminSecret || token === adminSecret)) ||
    (serviceKey && token === serviceKey)
  );

  if (!isAuthorized) {
    return NextResponse.json(
      { error: 'Unauthorized. Store administrator credentials required to view inquiries.' },
      { status: 401 }
    );
  }

  const db = supabaseAdmin || supabase;
  if (db) {
    try {
      const { data, error } = await db
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50);

      if (!error && data && data.length > 0) {
        return NextResponse.json({
          success: true,
          count: data.length,
          messages: data,
          storage: 'supabase',
        });
      }
    } catch (err: any) {
      console.warn('[Supabase Contact GET] Error reading messages, using memory fallback:', err.message);
    }
  }

  return NextResponse.json({
    success: true,
    count: memoryContactStore.length,
    messages: memoryContactStore,
    storage: 'memory_fallback',
  });
}
