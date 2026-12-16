import QRCode from 'qrcode';
import { jsPDF } from 'jspdf';

export const CERT_WIDTH = 1400;
export const CERT_HEIGHT = 990;

export const CERTIFICATE_THEMES = [
  {
    id: 'emerald-prestige',
    name: 'Emerald Prestige',
    badge: 'Growtopper Signature',
    paperBgStart: '#FFFEFA',
    paperBgEnd: '#F4FBF7',
    outerBorder: '#C79F3D',
    innerBorder: '#0F3D2E',
    accent: '#1CC84C',
    accentDark: '#0F5132',
    inkPrimary: '#0F172A',
    inkSecondary: '#475569',
    pillBg: '#ECFDF5',
    pillBorder: '#A7F3D0',
    pillText: '#065F46',
    goldLight: '#F4D88A',
    goldMid: '#C89B3C',
    goldDark: '#8F6A1A',
    sealBg: '#064E3B'
  },
  {
    id: 'royal-gold',
    name: 'Royal Navy & Gold',
    badge: 'Classic Honors',
    paperBgStart: '#FFFDF8',
    paperBgEnd: '#F8F5EC',
    outerBorder: '#B98C2B',
    innerBorder: '#1E293B',
    accent: '#D4AF37',
    accentDark: '#1E293B',
    inkPrimary: '#0F172A',
    inkSecondary: '#475569',
    pillBg: '#FEF9C3',
    pillBorder: '#FDE047',
    pillText: '#854D0E',
    goldLight: '#FDE68A',
    goldMid: '#CA8A04',
    goldDark: '#78350F',
    sealBg: '#1E293B'
  },
  {
    id: 'bento-mint',
    name: 'Modern Bento Mint',
    badge: 'Contemporary',
    paperBgStart: '#FFFFFF',
    paperBgEnd: '#EEFBF7',
    outerBorder: '#10B981',
    innerBorder: '#111827',
    accent: '#1CC84C',
    accentDark: '#047857',
    inkPrimary: '#111827',
    inkSecondary: '#4B5563',
    pillBg: '#E6FAF6',
    pillBorder: '#99F6E4',
    pillText: '#0F766E',
    goldLight: '#6EE7B7',
    goldMid: '#10B981',
    goldDark: '#047857',
    sealBg: '#111827'
  },
  {
    id: 'obsidian-gold',
    name: 'Obsidian & Gold',
    badge: 'Executive Prestige',
    paperBgStart: '#FFFEFB',
    paperBgEnd: '#F5F3EE',
    outerBorder: '#D4AF37',
    innerBorder: '#0B1320',
    accent: '#1CC84C',
    accentDark: '#065F46',
    inkPrimary: '#0B1320',
    inkSecondary: '#475569',
    pillBg: '#111827',
    pillBorder: '#D4AF37',
    pillText: '#FEF3C7',
    goldLight: '#FDE68A',
    goldMid: '#C89B3C',
    goldDark: '#7C580C',
    sealBg: '#0B1320'
  }
];

export const CERTIFICATE_PRESETS = [
  {
    id: 'completion',
    label: '30-Day Challenge',
    eyebrow: 'OFFICIAL PROGRAM COMPLETION',
    heading: 'CERTIFICATE OF COMPLETION',
    subtitle: 'THIS CERTIFICATE IS PROUDLY PRESENTED TO',
    programTitle: '30 Days Student Growth Challenge',
    honor: 'COHORT HONORS',
    citation:
      'for successfully completing the 30-day structured mentorship curriculum with exemplary consistency across Mathematics, Scientific Thinking, AI Literacy, Communication, and Personal Growth.'
  },
  {
    id: 'excellence',
    label: '1-on-1 Mentorship',
    eyebrow: 'HONORARY RECOGNITION',
    heading: 'CERTIFICATE OF EXCELLENCE',
    subtitle: 'THIS CREDENTIAL IS PROUDLY AWARDED TO',
    programTitle: '1-on-1 Personalized Student Growth Program',
    honor: 'WITH DISTINCTION',
    citation:
      'in recognition of outstanding academic discipline, proactive habit transformation, and measurable progress achieved under dedicated 1-on-1 mentorship and structured weekly evaluations.'
  },
  {
    id: 'achievement',
    label: 'Exam & Olympiad',
    eyebrow: 'MERIT & RANK ACHIEVEMENT',
    heading: 'CERTIFICATE OF ACHIEVEMENT',
    subtitle: 'THIS CERTIFICATE IS PROUDLY PRESENTED TO',
    programTitle: 'Competitive Exam & Olympiad Readiness Track',
    honor: 'TOP PERFORMER',
    citation:
      'for demonstrating exceptional problem-solving mastery, analytical accuracy, and exam temperament during intensive scholarship and entrance preparation sprints at Growtopper Mentors.'
  },
  {
    id: 'skills',
    label: 'Future Skills',
    eyebrow: 'SKILL CERTIFICATION',
    heading: 'CERTIFICATE OF MERIT',
    subtitle: 'THIS CERTIFICATE IS PROUDLY PRESENTED TO',
    programTitle: 'AI, Financial Literacy & Leadership Bootcamp',
    honor: 'VERIFIED SKILL',
    citation:
      'for completing practical assessments, capstone challenges, and mentor-reviewed exercises demonstrating real-world fluency in modern problem solving, communication, and financial decision-making.'
  },
  {
    id: 'appreciation',
    label: 'Appreciation',
    eyebrow: 'SPECIAL RECOGNITION',
    heading: 'CERTIFICATE OF APPRECIATION',
    subtitle: 'THIS CERTIFICATE IS GRATEFULLY PRESENTED TO',
    programTitle: 'Student Leadership & Peer Community Initiative',
    honor: 'SPECIAL MENTION',
    citation:
      'in appreciation of exemplary leadership, curiosity, and positive peer collaboration that elevated cohort learning standards throughout the Growtopper Mentors community.'
  }
];

export function generateCertificateRefNo(dateStr) {
  let ym = '';
  if (dateStr && /^\d{4}-\d{2}/.test(dateStr)) {
    ym = dateStr.slice(0, 7).replace('-', '');
  } else {
    const now = new Date();
    ym = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  const alphabet = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const randBytes = new Uint8Array(6);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(randBytes);
  } else {
    for (let i = 0; i < 6; i++) randBytes[i] = Math.floor(Math.random() * 256);
  }

  let code = '';
  let checksum = 0;
  for (let i = 0; i < 4; i++) {
    const ch = alphabet[randBytes[i] % alphabet.length];
    code += ch;
    checksum = (checksum * 31 + ch.charCodeAt(0)) % 1024;
  }
  const c1 = alphabet[checksum % alphabet.length];
  const c2 = alphabet[Math.floor(checksum / alphabet.length) % alphabet.length];
  return `GT-${ym}-${code}-${c1}${c2}`;
}

export function formatReadableDate(isoDate) {
  if (!isoDate) return '';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

let fontsInjected = false;
export async function ensureCertificateFonts() {
  if (typeof document === 'undefined') return;
  if (!fontsInjected) {
    fontsInjected = true;
    if (!document.getElementById('gt-cert-fonts-link')) {
      const link = document.createElement('link');
      link.id = 'gt-cert-fonts-link';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Great+Vibes&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,700&display=swap';
      document.head.appendChild(link);
    }
  }

  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('700 48px "Playfair Display"'),
        document.fonts.load('italic 700 64px "Playfair Display"'),
        document.fonts.load('700 28px "Outfit"'),
        document.fonts.load('500 20px "Satoshi"'),
        document.fonts.load('400 44px "Great Vibes"')
      ]),
      new Promise((r) => setTimeout(r, 2500))
    ]);
    await document.fonts.ready;
  } catch {
    // Non-fatal fallback
  }
}

function roundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapLines(ctx, text, maxWidth) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const words = clean.split(' ');
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawGrowtopperMark(ctx, x, y, size) {
  ctx.save();
  roundRectPath(ctx, x, y, size, size, size * 0.28);
  const grad = ctx.createLinearGradient(x, y, x + size, y + size);
  grad.addColorStop(0, '#22D955');
  grad.addColorStop(1, '#12B03E');
  ctx.fillStyle = grad;
  ctx.fill();

  // Crisp lightning bolt polygon scaled to badge size
  const s = size / 40;
  ctx.beginPath();
  ctx.moveTo(x + 22.5 * s, y + 7.5 * s);
  ctx.lineTo(x + 11.5 * s, y + 22 * s);
  ctx.lineTo(x + 19.5 * s, y + 22 * s);
  ctx.lineTo(x + 17.5 * s, y + 32.5 * s);
  ctx.lineTo(x + 28.5 * s, y + 18 * s);
  ctx.lineTo(x + 20.5 * s, y + 18 * s);
  ctx.closePath();
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.restore();
}

function drawCornerFiligree(ctx, x, y, flipX, flipY, colorPrimary, colorGold) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

  ctx.strokeStyle = colorPrimary;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(0, 0);
  ctx.lineTo(56, 0);
  ctx.stroke();

  ctx.strokeStyle = colorGold;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(10, 42);
  ctx.lineTo(10, 10);
  ctx.lineTo(42, 10);
  ctx.stroke();

  // Ornamental diamond node
  ctx.fillStyle = colorGold;
  ctx.beginPath();
  ctx.moveTo(10, 3);
  ctx.lineTo(17, 10);
  ctx.lineTo(10, 17);
  ctx.lineTo(3, 10);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawGoldSeal(ctx, cx, cy, theme) {
  ctx.save();

  // Outer scalloped / notched starburst ring (36 foil teeth)
  const points = 36;
  const outerR = 67;
  const innerR = 59;
  const goldGrad = ctx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
  goldGrad.addColorStop(0, theme.goldLight);
  goldGrad.addColorStop(0.45, theme.goldMid);
  goldGrad.addColorStop(1, theme.goldDark);

  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points;
    const r = i % 2 === 0 ? outerR : innerR;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = goldGrad;
  ctx.fill();

  ctx.shadowColor = 'transparent';

  // Inner dark medallion ring
  ctx.beginPath();
  ctx.arc(cx, cy, 50, 0, Math.PI * 2);
  ctx.fillStyle = theme.sealBg;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 45, 0, Math.PI * 2);
  ctx.strokeStyle = theme.goldLight;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Laurel wreath arc accents left & right
  ctx.strokeStyle = theme.goldMid;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(cx, cy, 38, Math.PI * 0.68, Math.PI * 1.32);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, 38, -Math.PI * 0.32, Math.PI * 0.32);
  ctx.stroke();

  // Small bolt icon inside center of seal
  drawGrowtopperMark(ctx, cx - 12, cy - 22, 24);

  // Seal text
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '800 8.5px "Outfit", sans-serif';
  ctx.fillText('VERIFIED', cx, cy + 13);
  ctx.fillStyle = theme.goldLight;
  ctx.font = '700 7px "Outfit", sans-serif';
  ctx.fillText('GROWTOPPER', cx, cy + 24);

  ctx.restore();
}

function drawHonorRibbon(ctx, x, y, text, theme) {
  if (!text || !text.trim()) return;
  ctx.save();

  const label = text.trim().toUpperCase();
  ctx.font = '800 11px "Outfit", sans-serif';
  const textW = ctx.measureText(label).width;
  const badgeW = Math.max(150, textW + 44);
  const badgeH = 38;
  const bx = x - badgeW;
  const by = y;

  // Dual tail triangles underneath left/right or bottom edge
  const grad = ctx.createLinearGradient(bx, by, bx + badgeW, by + badgeH);
  grad.addColorStop(0, theme.goldMid);
  grad.addColorStop(0.5, theme.goldLight);
  grad.addColorStop(1, theme.goldMid);

  roundRectPath(ctx, bx, by, badgeW, badgeH, 19);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.lineWidth = 1.5;
  ctx.strokeStyle = theme.goldDark;
  ctx.stroke();

  ctx.fillStyle = '#1E1B18';
  ctx.font = '800 11.5px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`★  ${label}  ★`, bx + badgeW / 2, by + badgeH / 2 + 0.5);

  ctx.restore();
}

function drawVectorSignature(ctx, cx, baselineY, name, styleIdx, inkColor) {
  ctx.save();
  ctx.strokeStyle = inkColor;
  ctx.fillStyle = inkColor;

  if (styleIdx === 'cursive') {
    ctx.font = '400 42px "Great Vibes", "Caveat", cursive';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const shortSig = name ? name.split(' ').slice(0, 2).join(' ') : 'Growtopper Board';
    ctx.fillText(shortSig, cx, baselineY - 12);
  } else if (styleIdx === 'executive') {
    // Crisp algorithmic executive stroke flourish
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 72, baselineY - 16);
    ctx.bezierCurveTo(cx - 56, baselineY - 48, cx - 34, baselineY - 46, cx - 40, baselineY - 14);
    ctx.bezierCurveTo(cx - 24, baselineY - 38, cx - 10, baselineY - 26, cx - 8, baselineY - 14);
    ctx.bezierCurveTo(cx + 6, baselineY - 36, cx + 22, baselineY - 34, cx + 20, baselineY - 14);
    ctx.bezierCurveTo(cx + 38, baselineY - 30, cx + 62, baselineY - 22, cx + 78, baselineY - 18);
    ctx.stroke();

    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(cx - 58, baselineY - 8);
    ctx.quadraticCurveTo(cx + 8, baselineY - 14, cx + 66, baselineY - 7);
    ctx.stroke();
  } else {
    // Minimal monogram / clean handwritten
    ctx.font = '700 32px "Caveat", cursive';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    const shortSig = name ? name.split(' ').slice(0, 2).join(' ') : 'Academic Director';
    ctx.fillText(shortSig, cx, baselineY - 12);
  }

  ctx.restore();
}

function drawQrMatrix(ctx, payload, x, y, size, darkColor) {
  try {
    const qr = QRCode.create(payload || 'https://www.growtopper.app', {
      errorCorrectionLevel: 'M'
    });
    const count = qr.modules.size;
    const moduleSize = size / count;

    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, x - 6, y - 6, size + 12, size + 12, 8);
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = darkColor || '#0F172A';
    for (let row = 0; row < count; row++) {
      for (let col = 0; col < count; col++) {
        if (qr.modules.get(row, col)) {
          ctx.fillRect(
            x + col * moduleSize,
            y + row * moduleSize,
            Math.ceil(moduleSize * 1.02),
            Math.ceil(moduleSize * 1.02)
          );
        }
      }
    }
    ctx.restore();
  } catch {
    // Non-fatal
  }
}

export async function drawCertificateToCanvas(canvas, data, options = {}) {
  const scale = options.scale || 1.5;
  const theme =
    CERTIFICATE_THEMES.find((t) => t.id === data.themeId) || CERTIFICATE_THEMES[0];

  canvas.width = Math.round(CERT_WIDTH * scale);
  canvas.height = Math.round(CERT_HEIGHT * scale);

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.save();
  ctx.scale(scale, scale);

  // 1. Background Surface Gradient
  const bgGrad = ctx.createRadialGradient(
    CERT_WIDTH / 2,
    CERT_HEIGHT * 0.44,
    80,
    CERT_WIDTH / 2,
    CERT_HEIGHT / 2,
    CERT_WIDTH * 0.65
  );
  bgGrad.addColorStop(0, theme.paperBgStart);
  bgGrad.addColorStop(1, theme.paperBgEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  // 2. Subtle Micro-Dot Security Lattice Watermark
  ctx.save();
  ctx.fillStyle = theme.innerBorder;
  ctx.globalAlpha = 0.035;
  for (let gx = 72; gx < CERT_WIDTH - 64; gx += 28) {
    for (let gy = 72; gy < CERT_HEIGHT - 64; gy += 28) {
      ctx.beginPath();
      ctx.arc(gx, gy, 1.05, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Subtle center bolt emblem watermark behind recipient name
  ctx.save();
  ctx.globalAlpha = 0.032;
  drawGrowtopperMark(ctx, CERT_WIDTH / 2 - 150, 310, 300);
  ctx.restore();

  // 3. Outer & Inner Frames
  const goldFrameGrad = ctx.createLinearGradient(0, 0, CERT_WIDTH, CERT_HEIGHT);
  goldFrameGrad.addColorStop(0, theme.goldMid);
  goldFrameGrad.addColorStop(0.35, theme.goldLight);
  goldFrameGrad.addColorStop(0.65, theme.goldMid);
  goldFrameGrad.addColorStop(1, theme.goldDark);

  // Outer fine gold frame
  ctx.strokeStyle = goldFrameGrad;
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, CERT_WIDTH - 52, CERT_HEIGHT - 52);

  // Main structural ink frame
  ctx.strokeStyle = theme.innerBorder;
  ctx.lineWidth = 3.2;
  ctx.strokeRect(38, 38, CERT_WIDTH - 76, CERT_HEIGHT - 76);

  // Inner fine border
  ctx.strokeStyle = goldFrameGrad;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(48, 48, CERT_WIDTH - 96, CERT_HEIGHT - 96);

  // Corner Ornamental Filigree Brackets
  drawCornerFiligree(ctx, 58, 58, false, false, theme.innerBorder, theme.goldMid);
  drawCornerFiligree(ctx, CERT_WIDTH - 58, 58, true, false, theme.innerBorder, theme.goldMid);
  drawCornerFiligree(ctx, 58, CERT_HEIGHT - 58, false, true, theme.innerBorder, theme.goldMid);
  drawCornerFiligree(ctx, CERT_WIDTH - 58, CERT_HEIGHT - 58, true, true, theme.innerBorder, theme.goldMid);

  // Top Center Decorative Emerald/Accent Bar
  roundRectPath(ctx, CERT_WIDTH / 2 - 120, 36, 240, 6, 3);
  ctx.fillStyle = theme.accent;
  ctx.fill();

  // 4. Header: Brand Identity + Honor Ribbon
  ctx.save();
  const markSize = 42;
  const wordmark = 'growtopper';
  ctx.font = '800 30px "Outfit", sans-serif';
  const wordW = ctx.measureText(wordmark).width;
  const lockupW = markSize + 12 + wordW;
  const startX = CERT_WIDTH / 2 - lockupW / 2;

  drawGrowtopperMark(ctx, startX, 82, markSize);

  ctx.fillStyle = theme.inkPrimary;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = '800 30px "Outfit", sans-serif';
  ctx.fillText(wordmark, startX + markSize + 12, 103);

  ctx.textAlign = 'center';
  ctx.fillStyle = theme.inkSecondary;
  ctx.font = '700 11px "Outfit", sans-serif';
  ctx.fillText("INDIA'S MENTOR-LED STUDENT GROWTH PLATFORM  •  WWW.GROWTOPPER.APP", CERT_WIDTH / 2, 142);
  ctx.restore();

  if (data.honor && data.honor.trim()) {
    drawHonorRibbon(ctx, CERT_WIDTH - 86, 86, data.honor, theme);
  }

  // 5. Title & Eyebrow
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const eyebrow = (data.eyebrow || 'OFFICIAL CREDENTIAL').toUpperCase();
  ctx.fillStyle = theme.accentDark;
  ctx.font = '800 13px "Outfit", sans-serif';
  ctx.fillText(eyebrow.split('').join(' '), CERT_WIDTH / 2, 198);

  const heading = (data.heading || 'CERTIFICATE OF ACHIEVEMENT').toUpperCase();
  let headingSize = 48;
  ctx.font = `700 ${headingSize}px "Playfair Display", Georgia, serif`;
  while (ctx.measureText(heading).width > 1120 && headingSize > 30) {
    headingSize -= 2;
    ctx.font = `700 ${headingSize}px "Playfair Display", Georgia, serif`;
  }
  ctx.fillStyle = theme.inkPrimary;
  ctx.fillText(heading, CERT_WIDTH / 2, 250);

  // Ornamental gold line divider under main heading
  const divGrad = ctx.createLinearGradient(CERT_WIDTH / 2 - 220, 0, CERT_WIDTH / 2 + 220, 0);
  divGrad.addColorStop(0, 'rgba(200,155,60,0)');
  divGrad.addColorStop(0.5, theme.goldMid);
  divGrad.addColorStop(1, 'rgba(200,155,60,0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CERT_WIDTH / 2 - 220, 290);
  ctx.lineTo(CERT_WIDTH / 2 + 220, 290);
  ctx.stroke();

  // Diamond center pip
  ctx.fillStyle = theme.accent;
  ctx.beginPath();
  ctx.moveTo(CERT_WIDTH / 2, 284);
  ctx.lineTo(CERT_WIDTH / 2 + 6, 290);
  ctx.lineTo(CERT_WIDTH / 2, 296);
  ctx.lineTo(CERT_WIDTH / 2 - 6, 290);
  ctx.closePath();
  ctx.fill();

  // Subtitle
  ctx.fillStyle = theme.inkSecondary;
  ctx.font = '700 13.5px "Outfit", sans-serif';
  ctx.fillText(
    (data.subtitle || 'THIS CERTIFICATE IS PROUDLY PRESENTED TO').toUpperCase(),
    CERT_WIDTH / 2,
    330
  );
  ctx.restore();

  // 6. Recipient Name & School / Grade Metadata
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const studentName = (data.studentName || 'Student Full Name').trim();
  let nameSize = 66;
  ctx.font = `italic 700 ${nameSize}px "Playfair Display", Georgia, serif`;
  while (ctx.measureText(studentName).width > 1080 && nameSize > 34) {
    nameSize -= 2;
    ctx.font = `italic 700 ${nameSize}px "Playfair Display", Georgia, serif`;
  }
  ctx.fillStyle = theme.inkPrimary;
  ctx.fillText(studentName, CERT_WIDTH / 2, 405);

  // Delicate underline under student name
  const nameLineW = Math.min(820, Math.max(420, ctx.measureText(studentName).width + 80));
  ctx.strokeStyle = theme.goldMid;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(CERT_WIDTH / 2 - nameLineW / 2, 452);
  ctx.lineTo(CERT_WIDTH / 2 + nameLineW / 2, 452);
  ctx.stroke();

  // Class, Board & School Row
  const metaParts = [];
  if (data.grade && data.grade.trim()) metaParts.push(data.grade.trim());
  if (data.board && data.board.trim()) metaParts.push(data.board.trim());
  if (data.school && data.school.trim()) metaParts.push(data.school.trim());

  if (metaParts.length > 0) {
    ctx.fillStyle = theme.inkSecondary;
    ctx.font = '600 16.5px "Outfit", sans-serif';
    ctx.fillText(metaParts.join('   •   '), CERT_WIDTH / 2, 482);
  }
  ctx.restore();

  // 7. Program / Track Pill + Citation Description
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const programTitle = (data.programTitle || '30 Days Student Growth Challenge').trim();
  let progSize = 21;
  ctx.font = `800 ${progSize}px "Outfit", sans-serif`;
  while (ctx.measureText(programTitle).width > 980 && progSize > 15) {
    progSize -= 1;
    ctx.font = `800 ${progSize}px "Outfit", sans-serif`;
  }
  const progW = Math.min(1060, ctx.measureText(programTitle).width + 64);
  const pillY = metaParts.length > 0 ? 514 : 492;

  roundRectPath(ctx, CERT_WIDTH / 2 - progW / 2, pillY, progW, 44, 22);
  ctx.fillStyle = theme.pillBg;
  ctx.fill();
  ctx.strokeStyle = theme.pillBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = theme.pillText;
  ctx.fillText(programTitle, CERT_WIDTH / 2, pillY + 22.5);

  // Citation Paragraph (wrapped nicely)
  const citationStartY = pillY + 76;
  ctx.fillStyle = theme.inkSecondary;
  ctx.font = '500 19px "Satoshi", "Outfit", sans-serif';
  const lines = wrapLines(ctx, data.citation || '', 960).slice(0, 4);
  lines.forEach((line, idx) => {
    ctx.fillText(line, CERT_WIDTH / 2, citationStartY + idx * 29);
  });

  if (data.cohort && data.cohort.trim()) {
    const cohortY = citationStartY + Math.max(1, lines.length) * 29 + 12;
    ctx.fillStyle = theme.accentDark;
    ctx.font = '700 13.5px "Outfit", sans-serif';
    ctx.fillText(data.cohort.trim().toUpperCase(), CERT_WIDTH / 2, cohortY);
  }
  ctx.restore();

  // 8. Footer: Left Verification QR + Center Seal + Right Signatories
  const footerTop = 740;

  // Left Verification Box + Scannable QR
  ctx.save();
  roundRectPath(ctx, 96, footerTop, 378, 134, 16);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.fill();
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  const qrValue =
    options.qrValue ||
    data.verifyUrl ||
    `https://www.growtopper.app/verify?ref=${encodeURIComponent(data.refNo || 'GT-VERIFIED')}`;
  drawQrMatrix(ctx, qrValue, 114, footerTop + 21, 92, theme.inkPrimary);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = theme.accentDark;
  ctx.font = '800 10.5px "Outfit", sans-serif';
  ctx.fillText('VERIFIED CREDENTIAL', 226, footerTop + 29);

  ctx.fillStyle = theme.inkPrimary;
  ctx.font = '800 15.5px "Outfit", sans-serif';
  ctx.fillText(data.refNo || 'GT-202612-0001-XX', 226, footerTop + 53);

  const formattedDate = formatReadableDate(data.issueDate) || '16 December 2026';
  ctx.fillStyle = theme.inkSecondary;
  ctx.font = '600 13px "Satoshi", "Outfit", sans-serif';
  ctx.fillText(`Issued: ${formattedDate}`, 226, footerTop + 79);

  ctx.fillStyle = '#64748B';
  ctx.font = '600 11px "Outfit", sans-serif';
  ctx.fillText('Scan QR • growtopper.app/verify', 226, footerTop + 104);
  ctx.restore();

  // Center Gold & Emerald Seal
  drawGoldSeal(ctx, CERT_WIDTH / 2, footerTop + 67, theme);

  // Right Signatory Section (1 or 2 signatories)
  const hasSecondSig = Boolean(data.enableSecondSignatory && data.signatory2Name?.trim());
  const sigBaselineY = footerTop + 78;

  const drawSingleSignatory = (cx, width, name, title, sigImgElement) => {
    ctx.save();
    if (sigImgElement) {
      const maxH = 54;
      const maxW = width - 20;
      const ratio = Math.min(maxW / sigImgElement.width, maxH / sigImgElement.height);
      const dw = sigImgElement.width * ratio;
      const dh = sigImgElement.height * ratio;
      ctx.drawImage(sigImgElement, cx - dw / 2, sigBaselineY - dh - 6, dw, dh);
    } else {
      drawVectorSignature(ctx, cx, sigBaselineY, name, data.signatureStyle || 'cursive', theme.inkPrimary);
    }

    ctx.strokeStyle = theme.innerBorder;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - width / 2, sigBaselineY);
    ctx.lineTo(cx + width / 2, sigBaselineY);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = theme.inkPrimary;
    ctx.font = '800 15.5px "Outfit", sans-serif';
    ctx.fillText(name || 'Growtopper Academic Board', cx, sigBaselineY + 20);

    ctx.fillStyle = theme.inkSecondary;
    ctx.font = '600 12px "Satoshi", "Outfit", sans-serif';
    ctx.fillText(title || 'Program Director', cx, sigBaselineY + 39);
    ctx.restore();
  };

  if (hasSecondSig) {
    drawSingleSignatory(
      960,
      176,
      data.signatoryName,
      data.signatoryTitle,
      options.signatureImg || null
    );
    drawSingleSignatory(
      1196,
      176,
      data.signatory2Name,
      data.signatory2Title,
      null
    );
  } else {
    drawSingleSignatory(
      1100,
      290,
      data.signatoryName,
      data.signatoryTitle,
      options.signatureImg || null
    );
  }

  // Bottom Inner Security Micro-Strip
  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = theme.inkSecondary;
  ctx.globalAlpha = 0.72;
  ctx.font = '700 9.5px "Outfit", sans-serif';
  ctx.fillText(
    'GROWTOPPER MENTORS  •  MENTOR FOR EVERYTHING  •  VERIFIABLE ACADEMIC CREDENTIAL  •  WWW.GROWTOPPER.APP',
    CERT_WIDTH / 2,
    CERT_HEIGHT - 64
  );
  ctx.restore();

  ctx.restore();
}

export async function exportCertificatePdf(data, options = {}) {
  await ensureCertificateFonts();

  const offscreen = document.createElement('canvas');
  // 3508 x 2480 px = True 300 DPI A4 Landscape
  await drawCertificateToCanvas(offscreen, data, {
    scale: 3508 / CERT_WIDTH,
    qrValue: options.qrValue,
    signatureImg: options.signatureImg
  });

  const dataUrl = offscreen.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  pdf.setProperties({
    title: `Growtopper Certificate - ${data.studentName || 'Student'}`,
    subject: `Verified Reference ID: ${data.refNo || ''}`,
    author: 'Growtopper Mentors',
    creator: 'Growtopper Credential Engine'
  });

  pdf.addImage(dataUrl, 'PNG', 0, 0, 297, 210, undefined, 'FAST');

  const safeSlug = (data.studentName || 'Student')
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'Student';
  const refPart = (data.refNo || 'GT-CERT').replace(/[^a-zA-Z0-9-]+/g, '');
  const fileName = `Growtopper-Certificate-${safeSlug}-${refPart}.pdf`;

  pdf.save(fileName);
  return fileName;
}

export async function exportCertificatePng(data, options = {}) {
  await ensureCertificateFonts();

  const offscreen = document.createElement('canvas');
  await drawCertificateToCanvas(offscreen, data, {
    scale: 3508 / CERT_WIDTH,
    qrValue: options.qrValue,
    signatureImg: options.signatureImg
  });

  const dataUrl = offscreen.toDataURL('image/png');
  const safeSlug = (data.studentName || 'Student')
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'Student';
  const refPart = (data.refNo || 'GT-CERT').replace(/[^a-zA-Z0-9-]+/g, '');
  const fileName = `Growtopper-Certificate-${safeSlug}-${refPart}.png`;

  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  return fileName;
}

function escapeCsvCell(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function escapeXml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDownloadParts(isoTs) {
  if (!isoTs) return { date: '', time: '' };
  const d = new Date(isoTs);
  if (Number.isNaN(d.getTime())) return { date: isoTs, time: '' };
  return {
    date: d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    time: d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  };
}

const REGISTRY_HEADERS = [
  'S.No',
  'Reference ID',
  'Student Name',
  'Class / Grade',
  'Board',
  'School & City',
  'Certificate Heading',
  'Program / Track',
  'Honor Badge',
  'Cohort / Duration',
  'Theme Edition',
  'Signatory',
  'Issued Date',
  'Downloaded Date',
  'Downloaded Time',
  'Format',
  'Verification URL'
];

function mapRowValues(row, idx) {
  const dl = formatDownloadParts(row.downloadedAt || row.createdAt);
  const themeObj = CERTIFICATE_THEMES.find((t) => t.id === (row.themeId || row.snapshot?.themeId));
  return [
    String(idx + 1),
    row.refNo || '',
    row.studentName || '',
    row.grade || '',
    row.board || '',
    row.school || '',
    row.heading || row.snapshot?.heading || '',
    row.programTitle || '',
    row.honor || row.snapshot?.honor || '',
    row.cohort || row.snapshot?.cohort || '',
    themeObj?.name || 'Emerald Prestige',
    row.signatoryName || row.snapshot?.signatoryName || '',
    formatReadableDate(row.issueDate) || row.issueDate || '',
    dl.date,
    dl.time,
    row.format || 'PDF (300 DPI)',
    row.verifyUrl || ''
  ];
}

export function exportRegistryToCsv(rows) {
  const csvLines = [
    REGISTRY_HEADERS.map(escapeCsvCell).join(','),
    ...rows.map((row, idx) => mapRowValues(row, idx).map(escapeCsvCell).join(','))
  ];
  const bom = '\uFEFF';
  const blob = new Blob([bom + csvLines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  const fileName = `Growtopper-Certificate-History-${stamp}.csv`;

  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return fileName;
}

export function exportRegistryToExcelXml(rows) {
  const headerXml = REGISTRY_HEADERS.map(
    (h) => `<Cell ss:StyleID="Header"><Data ss:Type="String">${escapeXml(h)}</Data></Cell>`
  ).join('');

  const bodyXml = rows
    .map((row, idx) => {
      const style = idx % 2 === 1 ? 'RowAlt' : 'Row';
      const cells = mapRowValues(row, idx)
        .map((val, colIdx) => {
          const type = colIdx === 0 ? 'Number' : 'String';
          return `<Cell ss:StyleID="${style}"><Data ss:Type="${type}">${escapeXml(val)}</Data></Cell>`;
        })
        .join('');
      return `<Row ss:Height="22">${cells}</Row>`;
    })
    .join('');

  const xml = `<?xml version="1.0"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Header">
   <Font ss:FontName="Calibri" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/>
   <Interior ss:Color="#0F5132" ss:Pattern="Solid"/>
   <Alignment ss:Vertical="Center"/>
   <Borders><Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#064E3B"/></Borders>
  </Style>
  <Style ss:ID="Row">
   <Font ss:FontName="Calibri" ss:Size="10" ss:Color="#111827"/>
   <Alignment ss:Vertical="Center"/>
  </Style>
  <Style ss:ID="RowAlt">
   <Font ss:FontName="Calibri" ss:Size="10" ss:Color="#111827"/>
   <Interior ss:Color="#F4FBF7" ss:Pattern="Solid"/>
   <Alignment ss:Vertical="Center"/>
  </Style>
 </Styles>
 <Worksheet ss:Name="Certificates Issued">
  <Table>
   <Row ss:Height="26">${headerXml}</Row>
   ${bodyXml}
  </Table>
 </Worksheet>
</Workbook>`;

  const blob = new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  const fileName = `Growtopper-Certificate-Registry-${stamp}.xls`;

  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return fileName;
}
