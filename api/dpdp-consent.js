import {
  buildCookieHeader,
  createRateLimitToken,
  getClientIp,
  getClientUaFingerprint,
  insertSupabaseRow,
  isAllowedOrigin,
  isHttpsRequest,
  parseCookies,
  parseRateLimitToken,
  readJsonBody,
  sha256Hex,
  signDpdpPayload,
  verifyDpdpToken
} from './_certCrypto.js';

const CONSENT_STATEMENT_BY_VERSION = {
  '2026-12-DPDP-v1':
    'I confirm I am the parent or lawful guardian of the student (under 18), and I give explicit verifiable consent under the Digital Personal Data Protection Act, 2023 (Section 9) to process student and parent onboarding, mentoring, and study-log data per the Growtopper Privacy Policy and Terms of Service.'
};

const REGULATORY_BASIS = 'DPDP Act 2023 Sec. 6 & Sec. 9 (Verifiable Parental Consent) • IT Act 2000';
const DPDP_RL_COOKIE = 'gt_dpdp_rl';
const DPDP_WINDOW_SEC = 10 * 60;
const DPDP_MAX_BURST = 25;

function setApiHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, private, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
}

function clamp(v, len) {
  return String(v ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, len);
}

export default async function handler(req, res) {
  setApiHeaders(res);
  const method = (req.method || 'GET').toUpperCase();

  if (method === 'GET') {
    const urlObj = new URL(req.url || '/', 'https://www.growtopper.app');
    const token = req.query?.token ?? urlObj.searchParams.get('token') ?? '';
    const result = verifyDpdpToken('dpdp-consent', token);
    if (!result.valid || !result.data) {
      return res.status(200).json({ valid: false, data: null });
    }
    const ver = result.data.ver || '2026-12-DPDP-v1';
    const legalStatement = CONSENT_STATEMENT_BY_VERSION[ver] || CONSENT_STATEMENT_BY_VERSION['2026-12-DPDP-v1'];
    const receiptDigest = sha256Hex(JSON.stringify(result.data)).slice(0, 32);
    return res.status(200).json({
      valid: true,
      data: result.data,
      signature: result.signature,
      receiptDigest,
      legalStatement,
      regulatoryBasis: REGULATORY_BASIS,
      fiduciary: 'Growtopper Education (Bhubaneswar, Odisha, India)'
    });
  }

  if (method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Cross-site request blocked.' });
  }

  // Signed burst protection against automated abuse
  const nowSec = Math.floor(Date.now() / 1000);
  const cookies = parseCookies(req.headers?.cookie || '');
  const rl = parseRateLimitToken(cookies[DPDP_RL_COOKIE]);
  const windowActive = rl.l > nowSec;
  const nextCount = windowActive ? rl.c + 1 : 1;
  const nextLock = windowActive ? rl.l : nowSec + DPDP_WINDOW_SEC;
  res.setHeader(
    'Set-Cookie',
    buildCookieHeader(DPDP_RL_COOKIE, createRateLimitToken(nextCount, nextLock), isHttpsRequest(req), DPDP_WINDOW_SEC)
  );
  if (nextCount > DPDP_MAX_BURST) {
    return res.status(429).json({ error: 'Too many requests. Please wait a few minutes before retrying.' });
  }

  const body = await readJsonBody(req);
  if (body?.consentGiven !== true) {
    return res.status(400).json({ error: 'Affirmative parental consent confirmation is required.' });
  }

  const guardianName = clamp(body?.guardianName, 100);
  if (!guardianName || guardianName.length < 2) {
    return res.status(400).json({ error: 'Parent or legal guardian name is required.' });
  }

  const consentedAt = new Date().toISOString();
  const consentVersion = clamp(body?.consentVersion || '2026-12-DPDP-v1', 40);
  const flow = clamp(body?.flow || 'student-intake', 60);
  const studentName = clamp(body?.studentName, 100);
  const studentClass = clamp(body?.studentClass, 32);
  const contactPhone = clamp(body?.contactPhone, 20);
  const contactEmail = clamp(body?.contactEmail, 120).toLowerCase();
  const pageUrl = clamp(body?.pageUrl || '/', 200);

  if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    return res.status(400).json({ error: 'Invalid contact email format.' });
  }

  const ipHash = sha256Hex(`gt-dpdp-ip:${getClientIp(req)}`).slice(0, 16);
  const uaHash = getClientUaFingerprint(req);
  const noticeText = CONSENT_STATEMENT_BY_VERSION[consentVersion] || CONSENT_STATEMENT_BY_VERSION['2026-12-DPDP-v1'];
  const statementHash = sha256Hex(`${consentVersion}:${noticeText}`).slice(0, 24);

  const consentId =
    clamp(body?.consentId, 48) ||
    `GTC-${Date.now().toString(36).toUpperCase()}-${sha256Hex(`${ipHash}:${guardianName}:${consentedAt}`).slice(0, 4).toUpperCase()}`;

  const canonicalReceipt = {
    id: consentId,
    g: guardianName,
    sn: studentName,
    sc: studentClass,
    ph: contactPhone ? sha256Hex(`ph:${contactPhone}`).slice(0, 12) : '',
    em: contactEmail ? sha256Hex(`em:${contactEmail}`).slice(0, 12) : '',
    fl: flow,
    ver: consentVersion,
    sh: statementHash,
    at: consentedAt,
    ip: ipHash,
    ua: uaHash,
    pg: pageUrl
  };

  const { token: receiptToken, signature } = signDpdpPayload('dpdp-consent', canonicalReceipt);
  const receiptDigest = sha256Hex(JSON.stringify(canonicalReceipt)).slice(0, 32);
  const verifyUrl = `https://www.growtopper.app/privacy-rights?token=${encodeURIComponent(receiptToken)}`;

  const dbRes = await insertSupabaseRow('parent_consents', {
    consent_id: consentId,
    guardian_name: guardianName,
    student_name: studentName || null,
    student_class: studentClass || null,
    contact_phone: contactPhone || null,
    contact_email: contactEmail || null,
    flow,
    consent_given: true,
    consent_version: consentVersion,
    statement_hash: statementHash,
    consented_at: consentedAt,
    ip_hash: ipHash,
    ua_hash: uaHash,
    receipt_signature: signature,
    receipt_token: receiptToken,
    page_url: pageUrl
  });

  return res.status(200).json({
    ok: true,
    dbPersisted: Boolean(dbRes.persisted),
    receipt: {
      consentId,
      guardianName,
      studentName,
      studentClass,
      flow,
      consentVersion,
      statementHash,
      legalStatement: noticeText,
      regulatoryBasis: REGULATORY_BASIS,
      consentedAt,
      ipHash,
      uaHash,
      receiptDigest,
      signature,
      receiptToken,
      verifyUrl
    }
  });
}
