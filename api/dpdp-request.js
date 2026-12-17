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

const VALID_REQUEST_TYPES = new Set([
  'access',
  'correction',
  'withdrawal_erasure',
  'nomination',
  'grievance'
]);

const DPDP_REQ_RL_COOKIE = 'gt_dpdp_req_rl';
const DPDP_WINDOW_SEC = 10 * 60;
const DPDP_MAX_BURST = 15;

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
    const result = verifyDpdpToken('dpdp-request', token);
    return res.status(200).json(result);
  }

  if (method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Cross-site request blocked.' });
  }

  const nowSec = Math.floor(Date.now() / 1000);
  const cookies = parseCookies(req.headers?.cookie || '');
  const rl = parseRateLimitToken(cookies[DPDP_REQ_RL_COOKIE]);
  const windowActive = rl.l > nowSec;
  const nextCount = windowActive ? rl.c + 1 : 1;
  const nextLock = windowActive ? rl.l : nowSec + DPDP_WINDOW_SEC;
  res.setHeader(
    'Set-Cookie',
    buildCookieHeader(DPDP_REQ_RL_COOKIE, createRateLimitToken(nextCount, nextLock), isHttpsRequest(req), DPDP_WINDOW_SEC)
  );
  if (nextCount > DPDP_MAX_BURST) {
    return res.status(429).json({ error: 'Rate limit exceeded. Please wait before submitting another request.' });
  }

  const body = await readJsonBody(req);
  const requestType = clamp(body?.requestType || '', 40);
  if (!VALID_REQUEST_TYPES.has(requestType)) {
    return res.status(400).json({ error: 'Select a valid DPDP request type.' });
  }

  const parentName = clamp(body?.parentName, 100);
  const contactEmail = clamp(body?.contactEmail, 120).toLowerCase();
  const contactPhone = clamp(body?.contactPhone, 20);
  const studentName = clamp(body?.studentName, 100);
  const consentId = clamp(body?.consentId, 48);
  const details = clamp(body?.details, 1000);

  if (!parentName || (!contactEmail && !contactPhone)) {
    return res.status(400).json({
      error: 'Parent/guardian name and either registered email or mobile number are required.'
    });
  }
  if (contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
    return res.status(400).json({ error: 'Enter a valid email address.' });
  }

  const submittedAt = new Date().toISOString();
  const ackDueAt = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();
  const resolveDueAt = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString();
  const ipHash = sha256Hex(`gt-dpdp-ip:${getClientIp(req)}`).slice(0, 16);
  const uaHash = getClientUaFingerprint(req);

  const ticketId = `DPDP-REQ-${Date.now().toString(36).toUpperCase()}-${sha256Hex(`${parentName}:${submittedAt}:${ipHash}`).slice(0, 4).toUpperCase()}`;

  const canonicalTicket = {
    tid: ticketId,
    rt: requestType,
    pn: parentName,
    em: contactEmail ? sha256Hex(`em:${contactEmail}`).slice(0, 12) : '',
    ph: contactPhone ? sha256Hex(`ph:${contactPhone}`).slice(0, 12) : '',
    sn: studentName,
    cid: consentId,
    at: submittedAt
  };

  const { token: ticketToken, signature } = signDpdpPayload('dpdp-request', canonicalTicket);

  const dbRes = await insertSupabaseRow('dpdp_requests', {
    ticket_id: ticketId,
    request_type: requestType,
    status: 'received',
    parent_name: parentName,
    contact_email: contactEmail || null,
    contact_phone: contactPhone || null,
    student_name: studentName || null,
    consent_id: consentId || null,
    details: details || null,
    submitted_at: submittedAt,
    ack_due_at: ackDueAt,
    resolve_due_at: resolveDueAt,
    ip_hash: ipHash,
    ua_hash: uaHash,
    ticket_signature: signature
  });

  return res.status(200).json({
    ok: true,
    dbPersisted: Boolean(dbRes.persisted),
    ticket: {
      ticketId,
      requestType,
      status: 'received',
      parentName,
      contactEmail,
      contactPhone,
      studentName,
      consentId,
      details,
      submittedAt,
      ackDueAt,
      resolveDueAt,
      signature,
      ticketToken
    }
  });
}
