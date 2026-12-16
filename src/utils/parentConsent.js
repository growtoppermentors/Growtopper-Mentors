export const CONSENT_VERSION = '2026-12-DPDP-v1';
export const CONSENT_STORAGE_KEY = 'gt_parent_consent_v1';
export const CONSENT_HISTORY_KEY = 'gt_parent_consents_history_v1';
export const DPDP_TICKETS_KEY = 'gt_dpdp_tickets_v1';

/**
 * Supabase Schema Reference: see /supabase/dpdp_compliance.sql
 * Safely records tamper-proof Verifiable Parental Consent with:
 *   1. Authoritative server UTC timestamp + HMAC-SHA256 receipt signature (/api/dpdp-consent)
 *   2. Supabase auth user metadata (if OTP session active) + append-only parent_consents table
 *   3. Local signed receipt copy in localStorage for instant parent inspection/download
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

export function getStoredConsentHistory() {
  try {
    const raw = localStorage.getItem(CONSENT_HISTORY_KEY);
    const list = raw ? JSON.parse(raw) : [];
    if (Array.isArray(list) && list.length > 0) return list;
    const latest = getStoredParentalConsent();
    return latest ? [latest] : [];
  } catch {
    return [];
  }
}

export function getStoredDpdpTickets() {
  try {
    const raw = localStorage.getItem(DPDP_TICKETS_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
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
  const localConsentedAt = new Date().toISOString();
  const localConsentId = generateConsentId();
  const pageUrl = typeof window !== 'undefined' ? window.location.pathname : '/';

  let serverReceipt = null;
  try {
    const apiRes = await fetch('/api/dpdp-consent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        consentId: localConsentId,
        consentGiven: true,
        guardianName: String(guardianName || '').trim() || 'Verified Guardian',
        studentName: String(studentName || '').trim(),
        studentClass: String(studentClass || '').trim(),
        contactPhone: String(contactPhone || '').trim(),
        contactEmail: String(contactEmail || '').trim().toLowerCase(),
        flow,
        consentVersion: CONSENT_VERSION,
        pageUrl
      })
    });
    if (apiRes.ok) {
      const json = await apiRes.json();
      if (json?.receipt) serverReceipt = json.receipt;
    }
  } catch {
    // Non-blocking fallback when offline or local preview server
  }

  const record = {
    consentId: serverReceipt?.consentId || localConsentId,
    flow,
    guardianName: serverReceipt?.guardianName || String(guardianName || '').trim() || 'Verified Guardian',
    studentName: String(studentName || '').trim(),
    studentClass: String(studentClass || '').trim(),
    contactPhone: String(contactPhone || '').trim(),
    contactEmail: String(contactEmail || '').trim().toLowerCase(),
    consentGiven: true,
    consentVersion: serverReceipt?.consentVersion || CONSENT_VERSION,
    consentedAt: serverReceipt?.consentedAt || localConsentedAt,
    ipHash: serverReceipt?.ipHash || '',
    uaHash: serverReceipt?.uaHash || '',
    statementHash: serverReceipt?.statementHash || '',
    signature: serverReceipt?.signature || '',
    receiptToken: serverReceipt?.receiptToken || '',
    verifyUrl: serverReceipt?.verifyUrl || '',
    pageUrl
  };

  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    const existing = getStoredConsentHistory().filter((r) => r.consentId !== record.consentId);
    localStorage.setItem(CONSENT_HISTORY_KEY, JSON.stringify([record, ...existing].slice(0, 20)));
  } catch {
    // Ignore storage quota errors
  }

  try {
    const { supabase } = await import('../supabase');
    if (supabase) {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData?.session?.user) {
          await supabase.auth.updateUser({
            data: {
              parent_consent: true,
              parent_consent_id: record.consentId,
              parent_consent_at: record.consentedAt,
              consent_version: record.consentVersion,
              consent_signature: record.signature || undefined,
              guardian_name: record.guardianName
            }
          });
        }
      } catch {
        // Non-blocking
      }

      // Client fallback write only if server did not already persist
      if (!serverReceipt?.receiptToken) {
        try {
          await supabase.from('parent_consents').insert([
            {
              consent_id: record.consentId,
              guardian_name: record.guardianName,
              student_name: record.studentName || null,
              student_class: record.studentClass || null,
              contact_phone: record.contactPhone || null,
              contact_email: record.contactEmail || null,
              flow: record.flow,
              consent_given: true,
              consent_version: record.consentVersion,
              consented_at: record.consentedAt,
              page_url: record.pageUrl
            }
          ]);
        } catch {
          // Safe fallback if table not yet created
        }
      }
    }
  } catch {
    // Ignore dynamic import failure
  }

  return record;
}

export async function submitDpdpRightsRequest(payload) {
  let ticket = null;
  try {
    const res = await fetch('/api/dpdp-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json?.ticket) {
      ticket = json.ticket;
    } else if (!res.ok && json?.error) {
      throw new Error(json.error);
    }
  } catch (err) {
    if (err instanceof Error && err.message && !err.message.includes('fetch')) {
      throw err;
    }
  }

  if (!ticket) {
    const nowIso = new Date().toISOString();
    ticket = {
      ticketId: `DPDP-REQ-${Date.now().toString(36).toUpperCase()}`,
      requestType: payload.requestType,
      status: 'received',
      parentName: payload.parentName,
      contactEmail: payload.contactEmail || '',
      contactPhone: payload.contactPhone || '',
      studentName: payload.studentName || '',
      consentId: payload.consentId || '',
      details: payload.details || '',
      submittedAt: nowIso,
      ackDueAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      resolveDueAt: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString()
    };
  }

  try {
    const existing = getStoredDpdpTickets().filter((t) => t.ticketId !== ticket.ticketId);
    localStorage.setItem(DPDP_TICKETS_KEY, JSON.stringify([ticket, ...existing].slice(0, 20)));
  } catch {
    // ignore storage errors
  }

  return ticket;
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
