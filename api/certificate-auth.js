import {
  SESSION_COOKIE_NAME,
  buildSessionCookieHeader,
  createSessionToken,
  isHttpsRequest,
  parseCookies,
  readJsonBody,
  verifyAdminCredentials,
  verifySessionToken
} from './_certCrypto.js';

function setNoStoreHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, private, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
}

export default async function handler(req, res) {
  setNoStoreHeaders(res);

  const secure = isHttpsRequest(req);
  const method = (req.method || 'GET').toUpperCase();

  if (method === 'GET') {
    const cookies = parseCookies(req.headers?.cookie || '');
    const session = verifySessionToken(cookies[SESSION_COOKIE_NAME]);
    return res.status(200).json({ authenticated: Boolean(session) });
  }

  if (method === 'POST') {
    const body = await readJsonBody(req);
    const ok = verifyAdminCredentials(body?.userId, body?.password);

    if (!ok) {
      await new Promise((r) => setTimeout(r, 180));
      res.setHeader('Set-Cookie', buildSessionCookieHeader('', secure, 0));
      return res.status(401).json({ authenticated: false, error: 'Invalid User ID or Password.' });
    }

    const token = createSessionToken(body.userId);
    res.setHeader('Set-Cookie', buildSessionCookieHeader(token, secure));
    return res.status(200).json({ authenticated: true });
  }

  if (method === 'DELETE') {
    res.setHeader('Set-Cookie', buildSessionCookieHeader('', secure, 0));
    return res.status(200).json({ authenticated: false });
  }

  res.setHeader('Allow', 'GET, POST, DELETE');
  return res.status(405).json({ error: 'Method not allowed' });
}
