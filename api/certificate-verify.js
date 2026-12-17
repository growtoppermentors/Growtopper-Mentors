import {
  SESSION_COOKIE_NAME,
  isAllowedOrigin,
  parseCookies,
  readJsonBody,
  signCertificatePayload,
  verifyCertificateToken,
  verifySessionToken
} from './_certCrypto.js';

function setSecurityHeaders(res) {
  res.setHeader('Cache-Control', 'no-store, private, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
}

export default async function handler(req, res) {
  setSecurityHeaders(res);

  const method = (req.method || 'GET').toUpperCase();

  if (method === 'POST') {
    if (!isAllowedOrigin(req)) {
      return res.status(403).json({ error: 'Cross-site request blocked.' });
    }
    const cookies = parseCookies(req.headers?.cookie || '');
    const session = verifySessionToken(cookies[SESSION_COOKIE_NAME], req);
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const body = await readJsonBody(req);
    const refNo = String(body?.refNo || '').trim();
    const studentName = String(body?.studentName || '').trim();

    if (!refNo || !studentName) {
      return res.status(400).json({ error: 'Reference number and student name are required.' });
    }

    const { c, s } = signCertificatePayload({
      r: refNo,
      n: studentName,
      g: body?.grade || '',
      p: body?.programTitle || '',
      h: body?.honor || '',
      d: body?.issueDate || '',
      s: body?.signatoryName || ''
    });

    const verifyUrl = `https://www.growtopper.app/verify?c=${encodeURIComponent(c)}&s=${encodeURIComponent(s)}`;
    return res.status(200).json({ verifyUrl, c, s });
  }

  if (method === 'GET') {
    const urlObj = new URL(req.url || '/', 'https://www.growtopper.app');
    const c = req.query?.c ?? urlObj.searchParams.get('c') ?? '';
    const s = req.query?.s ?? urlObj.searchParams.get('s') ?? '';

    const result = verifyCertificateToken(c, s);
    return res.status(200).json(result);
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
