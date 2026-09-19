-- ==============================================================================
-- UNIQUE BOUTIQUE - SUPABASE DATABASE SETUP & ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
-- Instructions:
-- 1. Open your Supabase Project: https://supabase.com/dashboard/project/_
-- 2. Go to "SQL Editor" on the left sidebar
-- 3. Click "+ New query"
-- 4. Paste this entire file and click "Run" (or Ctrl+Enter / Cmd+Enter)
-- ==============================================================================

-- Enable UUID extension if not already available
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==============================================================================
-- 1. TABLE: contact_messages
-- ==============================================================================

-- Create table if it doesn't already exist
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'unread',
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Drop any existing conflicting policies to ensure clean application
DROP POLICY IF EXISTS "Allow public insert" ON contact_messages;
DROP POLICY IF EXISTS "Anyone can insert contact messages" ON contact_messages;
DROP POLICY IF EXISTS "Enable insert for all users" ON contact_messages;
DROP POLICY IF EXISTS "Allow authenticated read" ON contact_messages;
DROP POLICY IF EXISTS "Only admins can view contact messages" ON contact_messages;

-- Policy 1: Allow ANY user (anonymous visitor or authenticated) to submit a contact message
CREATE POLICY "Allow public insert"
  ON contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy 2: Allow authenticated admins/staff to read contact messages
CREATE POLICY "Allow authenticated read"
  ON contact_messages
  FOR SELECT
  TO authenticated
  USING (true);


-- ==============================================================================
-- 2. TABLE: orders
-- ==============================================================================

-- Create table if it doesn't already exist
CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  items JSONB,
  subtotal NUMERIC,
  shipping NUMERIC,
  total NUMERIC,
  advance_amount NUMERIC,
  balance_amount NUMERIC,
  customer_details JSONB,
  payment_method TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Drop any existing conflicting policies
DROP POLICY IF EXISTS "Allow public insert" ON orders;
DROP POLICY IF EXISTS "Anyone can insert orders" ON orders;
DROP POLICY IF EXISTS "Enable insert for all users" ON orders;
DROP POLICY IF EXISTS "Allow public select" ON orders;
DROP POLICY IF EXISTS "Allow public read own order" ON orders;
DROP POLICY IF EXISTS "Allow authenticated read" ON orders;

-- Policy 1: Allow ANY user (anonymous customer or logged in) to create/place orders
CREATE POLICY "Allow public insert"
  ON orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Policy 2: Allow public tracking/lookup of orders by ID
CREATE POLICY "Allow public select"
  ON orders
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- ==============================================================================
-- Verification queries (optional check)
-- ==============================================================================
SELECT tablename, rowsecurity FROM pg_tables WHERE tablename IN ('contact_messages', 'orders');
SELECT tablename, policyname, roles, cmd, qual, with_check FROM pg_policies WHERE tablename IN ('contact_messages', 'orders');
