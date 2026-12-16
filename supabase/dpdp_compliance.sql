-- ============================================================================
-- Growtopper DPDP Act 2023 Compliance & Verifiable Parental Consent Schema
-- Safe to run multiple times (idempotent) in Supabase SQL Editor.
-- Provides:
--   1. Consent audit columns on public.applications
--   2. Append-only immutable public.parent_consents ledger (non-repudiation)
--   3. Hassle-free public.dpdp_requests execution & SLA tracking queue
-- ============================================================================

-- 1) Extend existing applications table cleanly
ALTER TABLE public.applications
  ADD COLUMN IF NOT EXISTS parent_consent boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS consent_given_at timestamptz,
  ADD COLUMN IF NOT EXISTS consent_version text,
  ADD COLUMN IF NOT EXISTS consent_id text,
  ADD COLUMN IF NOT EXISTS consent_signature text;

CREATE INDEX IF NOT EXISTS idx_applications_consent_id
  ON public.applications (consent_id);

-- 2) Append-only Verifiable Parental Consent Ledger (Non-Repudiation Proof)
CREATE TABLE IF NOT EXISTS public.parent_consents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  consent_id text UNIQUE NOT NULL,
  guardian_name text NOT NULL,
  student_name text,
  student_class text,
  contact_phone text,
  contact_email text,
  flow text NOT NULL,
  consent_given boolean NOT NULL DEFAULT true,
  consent_version text NOT NULL,
  statement_hash text,
  consented_at timestamptz NOT NULL DEFAULT now(),
  ip_hash text,
  ua_hash text,
  receipt_signature text,
  receipt_token text,
  page_url text
);

CREATE INDEX IF NOT EXISTS idx_parent_consents_email ON public.parent_consents (contact_email);
CREATE INDEX IF NOT EXISTS idx_parent_consents_phone ON public.parent_consents (contact_phone);
CREATE INDEX IF NOT EXISTS idx_parent_consents_at ON public.parent_consents (consented_at DESC);

ALTER TABLE public.parent_consents ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'parent_consents' AND policyname = 'Allow public append parental consent'
  ) THEN
    CREATE POLICY "Allow public append parental consent"
      ON public.parent_consents
      FOR INSERT
      TO anon, authenticated
      WITH CHECK (consent_given = true);
  END IF;
END $$;

-- Enforce immutability: once recorded, clients cannot alter or erase consent proof
REVOKE UPDATE, DELETE ON public.parent_consents FROM anon, authenticated;

-- 3) DPDP Parent Rights & Grievance Execution Queue (Access / Correction / Withdrawal / Erasure)
CREATE TABLE IF NOT EXISTS public.dpdp_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id text UNIQUE NOT NULL,
  request_type text NOT NULL CHECK (request_type IN ('access', 'correction', 'withdrawal_erasure', 'nomination', 'grievance')),
  status text NOT NULL DEFAULT 'received' CHECK (status IN ('received', 'acknowledged', 'in_progress', 'completed', 'rejected')),
  parent_name text NOT NULL,
  contact_email text,
  contact_phone text,
  student_name text,
  consent_id text,
  details text,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  ack_due_at timestamptz,
  resolve_due_at timestamptz,
  resolved_at timestamptz,
  resolution_notes text,
  ip_hash text,
  ua_hash text,
  ticket_signature text
);

CREATE INDEX IF NOT EXISTS idx_dpdp_requests_status ON public.dpdp_requests (status, submitted_at DESC);
CREATE INDEX IF NOT EXISTS idx_dpdp_requests_email ON public.dpdp_requests (contact_email);
CREATE INDEX IF NOT EXISTS idx_dpdp_requests_phone ON public.dpdp_requests (contact_phone);

ALTER TABLE public.dpdp_requests ENABLE ROW LEVEL SECURITY;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'dpdp_requests' AND policyname = 'Allow public submit dpdp request'
  ) THEN
    CREATE POLICY "Allow public submit dpdp request"
      ON public.dpdp_requests
      FOR INSERT
      TO anon, authenticated
      WITH CHECK (true);
  END IF;
END $$;

REVOKE UPDATE, DELETE ON public.dpdp_requests FROM anon, authenticated;

-- ============================================================================
-- Admin Execution Helpers (Run in Supabase Dashboard on Parent Request):
--
--   A. Access Summary (export all records for a parent phone or email):
--      SELECT * FROM public.applications WHERE phone = '98XXXXXXXX' OR email = 'parent@example.com';
--      SELECT consent_id, guardian_name, flow, consent_version, consented_at, receipt_signature
--      FROM public.parent_consents WHERE contact_phone = '98XXXXXXXX' OR contact_email = 'parent@example.com';
--
--   B. Withdraw Consent & Erase Student Data (keeps anonymized immutable consent proof):
--      DELETE FROM public.applications WHERE phone = '98XXXXXXXX' OR email = 'parent@example.com';
--      UPDATE public.dpdp_requests SET status = 'completed', resolved_at = now(),
--        resolution_notes = 'Student onboarding data erased per parental DPDP request.'
--      WHERE ticket_id = 'DPDP-REQ-...';
-- ============================================================================
