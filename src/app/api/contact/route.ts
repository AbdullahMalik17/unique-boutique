import { NextResponse } from 'next/server';
import { supabase, supabaseAdmin } from '@/lib/supabase';

/*
  SQL Schema for Supabase:
  
  create table contact_messages (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    email text not null,
    subject text not null,
    message text not null,
    status text default 'unread',
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
  );

  -- Enable RLS
  alter table contact_messages enable row level security;

  -- Create a policy that allows anyone to insert
  create policy "Anyone can insert contact messages"
    on contact_messages for insert
    with check (true);

  -- Create a policy that allows only authenticated admins to select
  create policy "Only admins can view contact messages"
    on contact_messages for select
    using (auth.role() = 'authenticated');
*/

export async function POST(request: Request) {
  const db = supabaseAdmin || supabase;
  if (!db) {
    return NextResponse.json(
      { error: 'Database connection not established' },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const { name, email, subject, message } = body;

    // Basic validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Store in Supabase
    const { data, error } = await db
      .from('contact_messages')
      .insert([
        {
          name,
          email,
          subject,
          message,
          status: 'unread',
        },
      ])
      .select();

    if (error) {
      console.error('Supabase Error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Note: To send a real email, you would integrate a service like Resend or Nodemailer here.
    // Example: await sendEmailNotification(name, email, subject, message);

    return NextResponse.json({ 
      success: true, 
      message: 'Message sent successfully. We will get back to you soon!',
      data 
    });
  } catch (error: any) {
    console.error('Contact Form Error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
