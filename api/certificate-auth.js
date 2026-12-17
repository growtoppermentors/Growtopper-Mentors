import {
  LOCKOUT_SECONDS,
  MAX_LOGIN_ATTEMPTS,
  RATE_LIMIT_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  SESSION_TTL_SECONDS,
  buildCookieHeader,
  createRateLimitToken,
  createSessionToken,
  getClientIp,
  isAllowedOrigin,
  isHttpsRequest,
  parseCookies,
  parseRateLimitToken,
  readJsonBody,
  verifyAdminCredentials,
  verifySessionToken
} from './_certCrypto.js';

// Per-instance IP rate tracker (supplemented by signed HttpOnly rate-limit cookie)
const ipFailureMap = new Map();

function setSecurityHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, private, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
}

export default async function handler(req, res) {
  setSecurityHeaders(res);

  const secure = isHttpsRequest(req);
  const method = (req.method || 'GET').toUpperCase();
  const cookies = parseCookies(req.headers?.cookie || '');

  if (method === 'GET') {
    const session = verifySessionToken(cookies[SESSION_COOKIE_NAME], req);
    return res.status(200).json({
      authenticated: Boolean(session),
      expiresAt: session?.exp ? session.exp * 1000 : null
    });
  }

  if (method === 'POST') {
    if (!isAllowedOrigin(req)) {
      return res.status(403).json({ authenticated: false, error: 'Cross-site request blocked.' });
    }
    const nowSec = Math.floor(Date.now() / 1000);
    const clientIp = getClientIp(req);

    const cookieRl = parseRateLimitToken(cookies[RATE_LIMIT_COOKIE_NAME]);
    const memRl = ipFailureMap.get(clientIp) || { c: 0, l: 0 };

    const activeLockUntil = Math.max(cookieRl.l, memRl.l);
    if (activeLockUntil > nowSec) {
      const minsLeft = Math.max(1, Math.ceil((activeLockUntil - nowSec) / 60));
      return res.status(429).json({
        authenticated: false,
        error: `Too many failed attempts. Portal locked for ${minsLeft} min.`
      });
    }

    const body = await readJsonBody(req);
    const ok = verifyAdminCredentials(body?.userId, body?.password);

    if (!ok) {
      const priorFailures = activeLockUntil > 0 && activeLockUntil <= nowSec
        ? 0
        : Math.max(cookieRl.c, memRl.c);
      const nextCount = priorFailures + 1;
      const lockedUntil = nextCount >= MAX_LOGIN_ATTEMPTS ? nowSec + LOCKOUT_SECONDS : 0;

      ipFailureMap.set(clientIp, { c: nextCount, l: lockedUntil });
      if (ipFailureMap.size > 500) {
        const oldestKey = ipFailureMap.keys().next().value;
        ipFailureMap.delete(oldestKey);
      }

      // Progressive timing guard against automated probes
      await new Promise((r) => setTimeout(r, Math.min(900, 180 + nextCount * 110)));

      const rlToken = createRateLimitToken(nextCount, lockedUntil);
      res.setHeader('Set-Cookie', [
        buildCookieHeader(SESSION_COOKIE_NAME, '', secure, 0),
        buildCookieHeader(RATE_LIMIT_COOKIE_NAME, rlToken, secure, LOCKOUT_SECONDS)
      ]);

      if (lockedUntil > 0) {
        return res.status(429).json({
          authenticated: false,
          error: 'Too many failed attempts. Portal locked for 15 min.'
        });
      }

      const remaining = MAX_LOGIN_ATTEMPTS - nextCount;
      return res.status(401).json({
        authenticated: false,
        error:
          remaining <= 2
            ? `Invalid credentials. ${remaining} attempt${remaining === 1 ? '' : 's'} left before cooldown.`
            : 'Invalid User ID or Password.'
      });
    }

    // Clear failure counters and issue User-Agent-bound HttpOnly session cookie
    ipFailureMap.delete(clientIp);
    const token = createSessionToken(body.userId, req);
    res.setHeader('Set-Cookie', [
      buildCookieHeader(SESSION_COOKIE_NAME, token, secure, SESSION_TTL_SECONDS),
      buildCookieHeader(RATE_LIMIT_COOKIE_NAME, '', secure, 0)
    ]);
    return res.status(200).json({ authenticated: true });
  }

  if (method === 'DELETE') {
    if (!isAllowedOrigin(req)) {
      return res.status(403).json({ authenticated: false, error: 'Cross-site request blocked.' });
    }
    res.setHeader('Set-Cookie', buildCookieHeader(SESSION_COOKIE_NAME, '', secure, 0));
    return res.status(200).json({ authenticated: false });
  }

  res.setHeader('Allow', 'GET, POST, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
