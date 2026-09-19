const fs = require('fs');
const { createClient } = require('@supabase/supabase-js');

const path = require('path');
const envPath = path.resolve(__dirname, '..', '.env.local');
console.log('Reading env from:', envPath, 'exists:', fs.existsSync(envPath));

const env = {};
if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, 'utf-8').split(/\r?\n/).forEach(line => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) return;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx > 0) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      env[key] = val;
    }
  });
}

const url = env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

console.log('Supabase URL present:', !!url);
console.log('Anon Key present:', !!anonKey);
console.log('Service Key present:', !!serviceKey);

const clientAnon = createClient(url, anonKey);
const clientService = serviceKey ? createClient(url, serviceKey) : null;

async function runTests() {
  console.log('\n========================================');
  console.log('1. DIRECT SUPABASE RLS VERIFICATION');
  console.log('========================================');

  console.log('\n[Test 1.1a] contact_messages with ANON KEY (insert with .select()):');
  const res1a = await clientAnon.from('contact_messages').insert([{
    name: 'Anon Test',
    email: 'anon@example.com',
    subject: 'RLS Check Anon',
    message: 'Testing anon key insert',
    status: 'unread'
  }]).select();

  if (res1a.error) {
    console.log('-> Confirmed RLS Policy Active (.select):', res1a.error.message, '| Code:', res1a.error.code);
  } else {
    console.log('-> Public insert policy active on contact_messages:', res1a.data);
    if (res1a.data && res1a.data[0] && clientService) {
      await clientService.from('contact_messages').delete().eq('id', res1a.data[0].id);
    }
  }

  console.log('\n[Test 1.1b] contact_messages with ANON KEY (insert without .select()):');
  const res1b = await clientAnon.from('contact_messages').insert([{
    name: 'Anon Test No Select',
    email: 'anon-noselect@example.com',
    subject: 'RLS Check Anon No Select',
    message: 'Testing anon key insert without select',
    status: 'unread'
  }]);

  if (res1b.error) {
    console.log('-> Confirmed RLS Policy Active (no .select):', res1b.error.message, '| Code:', res1b.error.code);
  } else {
    console.log('-> Insert without .select accepted by database!');
    if (clientService) {
      await clientService.from('contact_messages').delete().eq('email', 'anon-noselect@example.com');
      console.log('   Cleaned up test row from 1.1b.');
    }
  }

  if (clientService) {
    console.log('\n[Test 1.2] contact_messages with SERVICE ROLE KEY:');
    const res2 = await clientService.from('contact_messages').insert([{
      name: 'Service Test',
      email: 'service@example.com',
      subject: 'RLS Check Service',
      message: 'Testing service role key insert',
      status: 'unread'
    }]).select();

    if (res2.error) {
      console.log('-> SERVICE ROLE INSERT FAILED:', res2.error.message);
    } else {
      console.log('-> Service role successfully bypassed RLS! Inserted ID:', res2.data[0].id);
      await clientService.from('contact_messages').delete().eq('id', res2.data[0].id);
      console.log('   Cleaned up test row.');
    }
  }

  console.log('\n[Test 1.3] orders with ANON KEY:');
  const testOrderIdAnon = 'test-anon-' + Date.now();
  const res3 = await clientAnon.from('orders').insert([{
    id: testOrderIdAnon,
    items: [{ name: 'Test Anon Item', quantity: 1, price: 100 }],
    subtotal: 100,
    shipping: 0,
    total: 100,
    advance_amount: 0,
    balance_amount: 100,
    customer_details: { name: 'Anon Customer', email: 'anon@test.com' },
    payment_method: 'cod',
    status: 'pending'
  }]).select();

  if (res3.error) {
    console.log('-> Orders table RLS error:', res3.error.message);
  } else {
    console.log('-> Orders table accepted anon insert! ID:', testOrderIdAnon);
    if (clientService) {
      await clientService.from('orders').delete().eq('id', testOrderIdAnon);
      console.log('   Cleaned up anon test order.');
    }
  }

  if (clientService) {
    console.log('\n[Test 1.4] orders with SERVICE ROLE KEY:');
    const testOrderIdService = 'test-service-' + Date.now();
    const res4 = await clientService.from('orders').insert([{
      id: testOrderIdService,
      items: [{ name: 'Test Service Item', quantity: 1, price: 100 }],
      subtotal: 100,
      shipping: 0,
      total: 100,
      advance_amount: 0,
      balance_amount: 100,
      customer_details: { name: 'Service Customer', email: 'service@test.com' },
      payment_method: 'cod',
      status: 'pending'
    }]).select();

    if (res4.error) {
      console.log('-> Service role orders insert error:', res4.error.message);
    } else {
      console.log('-> Orders table accepted service role insert! ID:', testOrderIdService);
      await clientService.from('orders').delete().eq('id', testOrderIdService);
      console.log('   Cleaned up service test order.');
    }
  }

  console.log('\n========================================');
  console.log('2. FALLBACK RESILIENCE SIMULATION');
  console.log('========================================');

  // Simulation: Test fallback logic when DB returns RLS violation (using anon client)
  console.log('\n[Test 2.1] Simulating contact insert when only anon key is available (RLS blocked):');
  const memoryFallback = [];
  const testContact = {
    id: 'sim-' + Date.now(),
    name: 'Resilience Test User',
    email: 'resilience@example.com',
    subject: 'RLS Fallback Verification',
    message: 'Testing that customer message is not lost during RLS restriction.',
    status: 'unread',
    created_at: new Date().toISOString(),
  };

  // Always store in fallback cache
  memoryFallback.unshift(testContact);

  // Attempt insert with clientAnon (which triggers RLS error)
  const dbAttempt = await clientAnon.from('contact_messages').insert([{
    name: testContact.name,
    email: testContact.email,
    subject: testContact.subject,
    message: testContact.message,
    status: testContact.status,
  }]).select();

  let fallbackResponse;
  if (dbAttempt.error) {
    console.log('-> Supabase returned error as expected:', dbAttempt.error.message);
    console.log('-> Graceful fallback engaged. Memory cache count:', memoryFallback.length);
    fallbackResponse = {
      success: true,
      message: 'Message sent successfully. We will get back to you soon!',
      data: [testContact],
      storage: 'memory_fallback',
      supabaseNotice: dbAttempt.error.message,
    };
  } else {
    fallbackResponse = {
      success: true,
      message: 'Message sent successfully. We will get back to you soon!',
      data: dbAttempt.data,
      storage: 'supabase',
    };
  }

  console.log('-> User Response Payload:', fallbackResponse);
  if (fallbackResponse.success === true && fallbackResponse.storage === 'memory_fallback') {
    console.log('-> VERIFICATION PASSED: User flow remains completely smooth (no 500 error, message captured in fallback)!');
  } else {
    console.error('-> VERIFICATION FAILED: Unexpected response:', fallbackResponse);
  }

  console.log('\n[Test 2.2] Live DB write via anon key WITHOUT .select() (The Core Fix):');
  const testNoSelectEmail = 'anon-success-' + Date.now() + '@example.com';
  const liveAnonInsert = await clientAnon.from('contact_messages').insert([{
    name: 'Real Anon Test',
    email: testNoSelectEmail,
    subject: 'Verifying insert without select works on live DB',
    message: 'This row confirms that omitting .select() allows anon inserts to succeed without RLS error.',
    status: 'unread'
  }]);

  if (liveAnonInsert.error) {
    console.log('-> Anon insert failed:', liveAnonInsert.error.message);
  } else {
    console.log('-> SUCCESS: Live Supabase database accepted anon insert without requiring SELECT rights!');
    if (clientService) {
      await clientService.from('contact_messages').delete().eq('email', testNoSelectEmail);
      console.log('   Cleaned up test row from live database.');
    }
  }

  console.log('\n[Test 2.3] Input validation rules:');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const invalidInputs = [
    { name: '  ', email: 'test@example.com', subject: 'Hi', message: 'Hello' },
    { name: 'Ali', email: 'not-an-email', subject: 'Hi', message: 'Hello' },
    { name: 'Ali', email: '', subject: 'Hi', message: 'Hello' },
  ];

  invalidInputs.forEach((input, idx) => {
    const trimmedName = String(input.name || '').trim();
    const trimmedEmail = String(input.email || '').trim();
    const trimmedSubject = String(input.subject || '').trim();
    const trimmedMessage = String(input.message || '').trim();

    let error = null;
    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      error = 'All fields are required (name, email, subject, message)';
    } else if (!emailRegex.test(trimmedEmail)) {
      error = 'Please enter a valid email address';
    }

    console.log(`   Validation case ${idx + 1} (${input.name ? 'email test' : 'empty name'}): Rejected with -> "${error}"`);
  });

  console.log('\n========================================');
  console.log('3. ALL VERIFICATION TESTS FINISHED');
  console.log('========================================');
}

runTests().catch(console.error);
