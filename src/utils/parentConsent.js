export const CONSENT_VERSION = '2026-12-DPDP-v1';
export const CONSENT_STORAGE_KEY = 'gt_parent_consent_v1';

/**
 * Optional Supabase SQL schema reference (safe fallback runs automatically if not applied yet):
 *
 *   alter table public.applications
 *     add column if not exists parent_consent boolean default false,
 *     add column if not exists consent_given_at timestamptz,
 *     add column if not exists consent_version text;
 *
 *   create table if not exists public.parent_consents (
 *     id uuid primary key default gen_random_uuid(),
 *     consent_id text not null,
 *     guardian_name text not null,
 *     student_name text,
 *     student_class text,
 *     contact_phone text,
 *     contact_email text,
 *     flow text not null,
 *     consent_given boolean not null default true,
 *     consent_version text not null,
 *     consented_at timestamptz not null default now(),
 *     page_url text
 *   );
 */

export function generateConsentId() {
  const ts = Date.now().toString(36).toUpperCase();
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `GTC-${ts}-${rnd}`;
}

export function getStoredParentalConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export async function recordParentalConsent({
  flow = 'general-intake',
  guardianName = '',
  studentName = '',
  studentClass = '',
  contactPhone = '',
  contactEmail = ''
} = {}) {
  const consentedAt = new Date().toISOString();
  const consentId = generateConsentId();
  const record = {
    consentId,
    flow,
    guardianName: String(guardianName || '').trim(),
    studentName: String(studentName || '').trim(),
    studentClass: String(studentClass || '').trim(),
    contactPhone: String(contactPhone || '').trim(),
    contactEmail: String(contactEmail || '').trim().toLowerCase(),
    consentGiven: true,
    consentVersion: CONSENT_VERSION,
    consentedAt,
    pageUrl: typeof window !== 'undefined' ? window.location.pathname : '/'
  };

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota errors
  }

  const { supabase } = await import('../supabase');
  if (supabase) {
    // 1. Update verified auth user metadata if an active session exists
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (sessionData?.session?.user) {
        await supabase.auth.updateUser({
          data: {
            parent_consent: true,
            parent_consent_id: consentId,
            parent_consent_at: consentedAt,
            consent_version: CONSENT_VERSION,
            guardian_name: record.guardianName || undefined
          }
        });
      }
    } catch {
      // Safe non-blocking fallback
    }

    // 2. Persist dedicated verifiable parental consent ledger row if table is present
    try {
      await supabase.from('parent_consents').insert([
        {
          consent_id: consentId,
          guardian_name: record.guardianName || 'Verified Guardian',
          student_name: record.studentName || null,
          student_class: record.studentClass || null,
          contact_phone: record.contactPhone || null,
          contact_email: record.contactEmail || null,
          flow: record.flow,
          consent_given: true,
          consent_version: CONSENT_VERSION,
          consented_at: consentedAt,
          page_url: record.pageUrl
        }
      ]);
    } catch {
      // Safe non-blocking fallback when standalone parent_consents table is not yet provisioned
    }
  }

  return record;
}

/**
 * Triggers the global DPDP Parental Consent pop-up before redirecting or opening student data intake flows.
 */
export function requestParentConsent({ flow, targetUrl, newTab = false, label = '' }) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('gt:open-parent-consent', {
      detail: { flow, targetUrl, newTab, label }
    })
  );
}
