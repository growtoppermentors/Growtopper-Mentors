import crypto from 'node:crypto';

const ID_SALT = 'gt-cert-id-v1:';
const PW_SALT = 'gt-cert-pw-v1:';
const EXPECTED_ID_HASH = '0a64e75f7b1486eda620e771101246e002c3f589214ce301ed63a92f0a568508';
const EXPECTED_PW_HASH = '941cf661af5bf3663a08395c71b9acc8bba23dc1f716dee94374ca3da834b9fd';

const DERIVED_FALLBACK_SECRET = crypto
  .createHash('sha256')
  .update(`gt-cert-signing-v2:${EXPECTED_ID_HASH}:${EXPECTED_PW_HASH}`)
  .digest('hex');

export const SESSION_COOKIE_NAME = 'gt_cert_session';
export const RATE_LIMIT_COOKIE_NAME = 'gt_cert_rl';
export const SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours
export const MAX_LOGIN_ATTEMPTS = 6;
export const LOCKOUT_SECONDS = 15 * 60; // 15 minutes

function getSigningSecret() {
  return process.env.CERT_SIGNING_SECRET || DERIVED_FALLBACK_SECRET;
}

export function sha256Hex(value) {
  return crypto.createHash('sha256').update(String(value ?? '')).digest('hex');
}

function safeEqualStrings(a, b) {
  const bufA = Buffer.from(String(a ?? ''), 'utf8');
  const bufB = Buffer.from(String(b ?? ''), 'utf8');
  if (bufA.length !== bufB.length) {
    crypto.timingSafeEqual(bufA, bufA);
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getClientUaFingerprint(req) {
  const ua = String(req?.headers?.['user-agent'] || 'unknown').slice(0, 200);
  return sha256Hex(`ua:${ua}`).slice(0, 12);
}

export function getClientIp(req) {
  const fwd = req?.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req?.socket?.remoteAddress || 'unknown';
}

export function verifyAdminCredentials(userId, password) {
  const normalizedId = String(userId ?? '').trim();
  const rawPassword = String(password ?? '');
  if (!normalizedId || !rawPassword || normalizedId.length > 64 || rawPassword.length > 128) {
    return false;
  }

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

export function createSessionToken(userId, req) {
  const now = Math.floor(Date.now() / 1000);
  const exp = now + SESSION_TTL_SECONDS;
  const payload = Buffer.from(
    JSON.stringify({
      sub: sha256Hex(`${ID_SALT}${userId}`).slice(0, 16),
      iat: now,
      exp,
      ua: getClientUaFingerprint(req),
      jti: crypto.randomBytes(10).toString('hex')
    }),
    'utf8'
  ).toString('base64url');

  const sig = signHmac(`sess:${payload}`);
  return `${payload}.${sig}`;
}

export function verifySessionToken(token, req) {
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
    if (req && parsed.ua && !safeEqualStrings(parsed.ua, getClientUaFingerprint(req))) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function createRateLimitToken(count, lockedUntil) {
  const payload = Buffer.from(JSON.stringify({ c: count, l: lockedUntil }), 'utf8').toString('base64url');
  const sig = signHmac(`rl:${payload}`);
  return `${payload}.${sig}`;
}

export function parseRateLimitToken(token) {
  if (!token || typeof token !== 'string') return { c: 0, l: 0 };
  const parts = token.split('.');
  if (parts.length !== 2) return { c: 0, l: 0 };
  const [payloadB64, sig] = parts;
  if (!safeEqualStrings(sig, signHmac(`rl:${payloadB64}`))) return { c: 0, l: 0 };
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    return {
      c: Number(parsed?.c) || 0,
      l: Number(parsed?.l) || 0
    };
  } catch {
    return { c: 0, l: 0 };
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

export function buildCookieHeader(name, value, secure, maxAge) {
  const attrs = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAge}`
  ];
  if (secure) attrs.push('Secure');
  return attrs.join('; ');
}

const ALLOWED_WEB_HOSTS = new Set([
  'www.growtopper.app',
  'growtopper.app',
  'ai.growtopper.app',
  'localhost',
  '127.0.0.1'
]);

function isTrustedOriginUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_WEB_HOSTS.has(host) || host.endsWith('.vercel.app');
  } catch {
    return false;
  }
}

export function isAllowedOrigin(req) {
  const origin = req.headers?.origin;
  const referer = req.headers?.referer;
  const fetchSite = String(req.headers?.['sec-fetch-site'] || '').toLowerCase();

  if (origin && !isTrustedOriginUrl(origin)) return false;
  if (!origin && referer && !isTrustedOriginUrl(referer)) return false;
  if (fetchSite === 'cross-site' && !isTrustedOriginUrl(origin || referer)) return false;
  return true;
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
      if (raw.length > 32 * 1024) raw = raw.slice(0, 32 * 1024);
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

function clampField(value, maxLen) {
  return String(value ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

export function signCertificatePayload(certSummary) {
  const canonical = JSON.stringify({
    r: clampField(certSummary.r, 48),
    n: clampField(certSummary.n, 120),
    g: clampField(certSummary.g, 140),
    p: clampField(certSummary.p, 160),
    h: clampField(certSummary.h, 64),
    d: clampField(certSummary.d, 32),
    s: clampField(certSummary.s, 80)
  });
  const encoded = Buffer.from(canonical, 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`cert:${encoded}`)
    .digest('base64url')
    .slice(0, 24);
  return { c: encoded, s: sig };
}

export function verifyCertificateToken(encoded, sig) {
  if (!encoded || !sig || typeof encoded !== 'string' || typeof sig !== 'string') {
    return { valid: false, data: null };
  }
  if (encoded.length > 2048 || sig.length > 64) {
    return { valid: false, data: null };
  }
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`cert:${encoded}`)
    .digest('base64url')
    .slice(0, 24);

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

export function signDpdpPayload(prefix, payloadObj) {
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${prefix}:${payloadB64}`)
    .digest('base64url')
    .slice(0, 32);
  return {
    token: `${payloadB64}.${sig}`,
    signature: sig
  };
}

export function verifyDpdpToken(prefix, token) {
  if (!token || typeof token !== 'string' || token.length > 4096) {
    return { valid: false, data: null };
  }
  const parts = token.split('.');
  if (parts.length !== 2) return { valid: false, data: null };
  const [payloadB64, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(`${prefix}:${payloadB64}`)
    .digest('base64url')
    .slice(0, 32);
  if (!safeEqualStrings(sig, expectedSig)) {
    return { valid: false, data: null };
  }
  try {
    const parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed !== 'object') return { valid: false, data: null };
    return { valid: true, data: parsed, signature: sig };
  } catch {
    return { valid: false, data: null };
  }
}

export async function insertSupabaseRow(table, row) {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const supabaseKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return { persisted: false, reason: 'missing_supabase_env' };
  }

  try {
    const res = await fetch(`${supabaseUrl.replace(/\/+$/, '')}/rest/v1/${encodeURIComponent(table)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(row)
    });
    return { persisted: res.ok, status: res.status };
  } catch {
    return { persisted: false, reason: 'network_error' };
  }
}
