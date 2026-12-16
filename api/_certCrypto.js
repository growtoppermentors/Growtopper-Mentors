import crypto from 'node:crypto';

const ID_SALT = 'gt-cert-id-v1:';
const PW_SALT = 'gt-cert-pw-v1:';
const EXPECTED_ID_HASH = '0a64e75f7b1486eda620e771101246e002c3f589214ce301ed63a92f0a568508';
const EXPECTED_PW_HASH = '941cf661af5bf3663a08395c71b9acc8bba23dc1f716dee94374ca3da834b9fd';

const DERIVED_FALLBACK_SECRET = crypto
  .createHash('sha256')
  .update(`gt-cert-signing-v1:${EXPECTED_ID_HASH}:${EXPECTED_PW_HASH}`)
  .digest('hex');

export const SESSION_COOKIE_NAME = 'gt_cert_session';
export const SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours

function getSigningSecret() {
  return process.env.CERT_SIGNING_SECRET || DERIVED_FALLBACK_SECRET;
}

function sha256Hex(value) {
  return crypto.createHash('sha256').update(String(value ?? '')).digest('hex');
}

function safeEqualStrings(a, b) {
  const bufA = Buffer.from(String(a ?? ''), 'utf8');
  const bufB = Buffer.from(String(b ?? ''), 'utf8');
  if (bufA.length !== bufB.length) {
    // Burn comparable time before returning false
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function verifyAdminCredentials(userId, password) {
  const normalizedId = String(userId ?? '').trim();
  const rawPassword = String(password ?? '');
  if (!normalizedId || !rawPassword) return false;

  const envId = process.env.CERT_ADMIN_ID;
  const envPw = process.env.CERT_ADMIN_PASSWORD;

  if (envId && envPw) {
    return safeEqualStrings(normalizedId, envId) && safeEqualStrings(rawPassword, envPw);
  }

  const idDigest = sha256Hex(`${ID_SALT}${normalizedId}`);
  const pwDigest = sha256Hex(`${PW_SALT}${rawPassword}`);

  return safeEqualStrings(idDigest, EXPECTED_ID_HASH) && safeEqualStrings(pwDigest, EXPECTED_PW_HASH);
}

function signHmac(data) {
  return crypto.createHmac('sha256', getSigningSecret()).update(data).digest('base64url');
}

export function createSessionToken(userId) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(
    JSON.stringify({
      sub: sha256Hex(`${ID_SALT}${userId}`).slice(0, 16),
      exp,
      nonce: crypto.randomBytes(8).toString('hex')
    }),
    'utf8'
  ).toString('base64url');

  const sig = signHmac(`sess:${payload}`);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, sig] = parts;
  const expectedSig = signHmac(`sess:${payloadB64}`);
  if (!safeEqualStrings(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.exp !== 'number') return null;
    if (Math.floor(Date.now() / 1000) > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return cookies;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) cookies[key] = decodeURIComponent(val);
  }
  return cookies;
}

export function isHttpsRequest(req) {
  const proto = req.headers?.['x-forwarded-proto'];
  if (typeof proto === 'string') return proto.split(',')[0].trim() === 'https';
  const host = req.headers?.host || '';
  return !host.includes('localhost') && !host.includes('127.0.0.1');
}

export function buildSessionCookieHeader(token, secure, maxAge = SESSION_TTL_SECONDS) {
  const attrs = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAge}`
  ];
  if (secure) attrs.push('Secure');
  return attrs.join('; ');
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) raw = raw.slice(0, 64 * 1024);
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve({});
      }
    });
    req.on('error', () => resolve({}));
  });
}

export function signCertificatePayload(certSummary) {
  const canonical = JSON.stringify({
    r: String(certSummary.r || '').trim(),
    n: String(certSummary.n || '').trim(),
    g: String(certSummary.g || '').trim(),
    p: String(certSummary.p || '').trim(),
    h: String(certSummary.h || '').trim(),
    d: String(certSummary.d || '').trim(),
    s: String(certSummary.s || '').trim()
  });
  const encoded = Buffer.from(canonical, 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`cert:${encoded}`)
    .digest('base64url')
    .slice(0, 22);
  return { c: encoded, s: sig };
}

export function verifyCertificateToken(encoded, sig) {
  if (!encoded || !sig || typeof encoded !== 'string' || typeof sig !== 'string') {
    return { valid: false, data: null };
  }
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`cert:${encoded}`)
    .digest('base64url')
    .slice(0, 22);

  if (!safeEqualStrings(sig, expectedSig)) {
    return { valid: false, data: null };
  }

  try {
    const decoded = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!decoded || !decoded.r || !decoded.n) {
      return { valid: false, data: null };
    }
    return {
      valid: true,
      data: {
        refNo: decoded.r,
        studentName: decoded.n,
        grade: decoded.g || '',
        programTitle: decoded.p || '',
        honor: decoded.h || '',
        issueDate: decoded.d || '',
        signatoryName: decoded.s || ''
      }
    };
  } catch {
    return { valid: false, data: null };
  }
}
