import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  FileSpreadsheet,
  Image as ImageIcon,
  LogOut,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Upload,
  UserCheck
} from 'lucide-react';
import {
  CERT_HEIGHT,
  CERT_WIDTH,
  CERTIFICATE_PRESETS,
  CERTIFICATE_THEMES,
  drawCertificateToCanvas,
  ensureCertificateFonts,
  exportCertificatePdf,
  exportCertificatePng,
  generateCertificateRefNo
} from '../../utils/certificateRenderer';
import CertificateRegistryTable from './CertificateRegistryTable';

const HISTORY_STORAGE_KEY = 'gt_admin_cert_history_v1';

function getTodayIsoDate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createInitialFormState() {
  const today = getTodayIsoDate();
  const defaultPreset = CERTIFICATE_PRESETS[0];
  return {
    presetId: defaultPreset.id,
    themeId: 'emerald-prestige',
    studentName: '',
    grade: 'Class 9',
    board: 'CBSE',
    school: '',
    eyebrow: defaultPreset.eyebrow,
    heading: defaultPreset.heading,
    subtitle: defaultPreset.subtitle,
    programTitle: defaultPreset.programTitle,
    honor: defaultPreset.honor,
    citation: defaultPreset.citation,
    cohort: '2026 Cohort • Growtopper Mentors',
    refNo: generateCertificateRefNo(today),
    issueDate: today,
    signatoryName: 'Growtopper Academic Board',
    signatoryTitle: 'Program Director & Chief Mentor',
    signatureStyle: 'cursive',
    enableSecondSignatory: false,
    signatory2Name: '',
    signatory2Title: 'Head of Student Mentorship',
    verifyUrl: ''
  };
}

export default function CertificateStudio({ onLogout }) {
  const [form, setForm] = useState(createInitialFormState);
  const [signatureImg, setSignatureImg] = useState(null);
  const [signaturePreviewName, setSignaturePreviewName] = useState('');
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingPng, setIsExportingPng] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [statusBanner, setStatusBanner] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedRef, setCopiedRef] = useState(false);
  const [history, setHistory] = useState(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-lock portal after 30 minutes of inactivity for admin safety
  useEffect(() => {
    const IDLE_MS = 30 * 60 * 1000;
    let idleTimer;
    const resetIdle = () => {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        fetch('/api/certificate-auth', { method: 'DELETE', credentials: 'same-origin' }).catch(() => {});
        onLogout?.();
      }, IDLE_MS);
    };

    const events = ['mousemove', 'keydown', 'click', 'scroll'];
    events.forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }));
    resetIdle();
    return () => {
      if (idleTimer) clearTimeout(idleTimer);
      events.forEach((ev) => window.removeEventListener(ev, resetIdle));
    };
  }, [onLogout]);

  useEffect(() => {
    let active = true;
    ensureCertificateFonts().then(() => {
      if (active) setFontsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const previewData = useMemo(() => {
    return {
      ...form,
      studentName: form.studentName.trim() || 'Aarav Sharma',
      school: form.school.trim() || ''
    };
  }, [form]);

  useEffect(() => {
    let cancelled = false;
    const renderTimer = setTimeout(() => {
      if (!cancelled && canvasRef.current) {
        drawCertificateToCanvas(canvasRef.current, previewData, {
          scale: 1.5,
          signatureImg,
          qrValue:
            form.verifyUrl ||
            `https://www.growtopper.app/verify?ref=${encodeURIComponent(form.refNo || 'GT-PREVIEW')}`
        });
      }
    }, 35);
    return () => {
      cancelled = true;
      clearTimeout(renderTimer);
    };
  }, [previewData, signatureImg, fontsLoaded, form.verifyUrl, form.refNo]);

  const updateField = (key, value) => {
    setErrorMsg('');
    setForm((prev) => ({
      ...prev,
      [key]: value,
      verifyUrl: '' // clear stale signed URL when content changes
    }));
  };

  const applyPreset = (preset) => {
    setErrorMsg('');
    setForm((prev) => ({
      ...prev,
      presetId: preset.id,
      eyebrow: preset.eyebrow,
      heading: preset.heading,
      subtitle: preset.subtitle,
      programTitle: preset.programTitle,
      honor: preset.honor,
      citation: preset.citation,
      verifyUrl: ''
    }));
  };

  const handleRegenerateRef = () => {
    const nextRef = generateCertificateRefNo(form.issueDate);
    setForm((prev) => ({ ...prev, refNo: nextRef, verifyUrl: '' }));
  };

  const handleCopyRef = async () => {
    if (!form.refNo) return;
    try {
      await navigator.clipboard.writeText(form.refNo);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const handleSignatureUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        setSignatureImg(img);
        setSignaturePreviewName(file.name);
      };
      img.src = ev.target?.result;
    };
    reader.readAsDataURL(file);
  };

  const clearSignatureUpload = () => {
    setSignatureImg(null);
    setSignaturePreviewName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getSignedQrVerificationUrl = async () => {
    try {
      const res = await fetch('/api/certificate-verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          refNo: form.refNo.trim(),
          studentName: form.studentName.trim(),
          grade: [form.grade, form.board, form.school].filter(Boolean).join(' • '),
          programTitle: form.programTitle.trim(),
          honor: form.honor.trim(),
          issueDate: form.issueDate,
          signatoryName: form.signatoryName.trim()
        })
      });

      if (res.status === 401) {
        onLogout?.();
        return null;
      }
      if (!res.ok) return null;
      const data = await res.json();
      return data?.verifyUrl || null;
    } catch {
      return null;
    }
  };

  const saveToHistory = (signedUrl, format = 'PDF', overrideForm = null) => {
    const src = overrideForm || form;
    const nowIso = new Date().toISOString();
    const entry = {
      id: `${Date.now()}`,
      createdAt: nowIso,
      downloadedAt: nowIso,
      format,
      refNo: String(src.refNo || '').trim(),
      studentName: String(src.studentName || '').trim(),
      grade: src.grade || '',
      board: src.board || '',
      school: src.school || '',
      heading: src.heading || '',
      programTitle: String(src.programTitle || '').trim(),
      honor: src.honor || '',
      cohort: src.cohort || '',
      themeId: src.themeId || 'emerald-prestige',
      signatoryName: src.signatoryName || '',
      issueDate: src.issueDate || '',
      verifyUrl: signedUrl || src.verifyUrl || '',
      snapshot: { ...src, verifyUrl: signedUrl || src.verifyUrl || '' }
    };

    const next = [entry, ...history.filter((h) => h.refNo !== entry.refNo)].slice(0, 250);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleDownloadPdf = async (e) => {
    if (e) e.preventDefault();
    setErrorMsg('');

    if (!form.studentName.trim()) {
      setErrorMsg('Please enter the Student Full Name before generating the HD PDF.');
      return;
    }
    if (!form.programTitle.trim()) {
      setErrorMsg('Please enter the Program / Course Title.');
      return;
    }

    setIsExportingPdf(true);
    try {
      const signedUrl = await getSignedQrVerificationUrl();
      const qrToUse =
        signedUrl ||
        `https://www.growtopper.app/verify?ref=${encodeURIComponent(form.refNo.trim())}`;

      if (signedUrl) {
        setForm((prev) => ({ ...prev, verifyUrl: signedUrl }));
      }

      const fileName = await exportCertificatePdf(
        {
          ...form,
          studentName: form.studentName.trim(),
          verifyUrl: qrToUse
        },
        {
          qrValue: qrToUse,
          signatureImg
        }
      );

      saveToHistory(signedUrl, 'PDF');
      setStatusBanner({
        text: `Downloaded ${fileName}`,
        verifyUrl: signedUrl
      });
      setTimeout(() => setStatusBanner(null), 7000);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to generate PDF certificate. Please retry.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDownloadPng = async () => {
    setErrorMsg('');
    if (!form.studentName.trim()) {
      setErrorMsg('Please enter the Student Full Name first.');
      return;
    }
    setIsExportingPng(true);
    try {
      const signedUrl = form.verifyUrl || (await getSignedQrVerificationUrl());
      const qrToUse =
        signedUrl ||
        `https://www.growtopper.app/verify?ref=${encodeURIComponent(form.refNo.trim())}`;
      if (signedUrl && !form.verifyUrl) {
        setForm((prev) => ({ ...prev, verifyUrl: signedUrl }));
      }

      const fileName = await exportCertificatePng(
        {
          ...form,
          studentName: form.studentName.trim(),
          verifyUrl: qrToUse
        },
        {
          qrValue: qrToUse,
          signatureImg
        }
      );

      saveToHistory(signedUrl, 'PNG');
      setStatusBanner({
        text: `Downloaded ${fileName}`,
        verifyUrl: signedUrl
      });
      setTimeout(() => setStatusBanner(null), 6000);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to generate 4K PNG.');
    } finally {
      setIsExportingPng(false);
    }
  };

  const handleNextStudent = () => {
    setErrorMsg('');
    setStatusBanner(null);
    setForm((prev) => ({
      ...prev,
      studentName: '',
      school: '',
      refNo: generateCertificateRefNo(prev.issueDate),
      verifyUrl: ''
    }));
  };

  const handleSignOut = async () => {
    try {
      await fetch('/api/certificate-auth', { method: 'DELETE', credentials: 'same-origin' });
    } catch {
      // ignore network error on logout
    }
    onLogout?.();
  };

  const handleLoadHistoryItem = (item) => {
    if (item?.snapshot) {
      setForm({ ...item.snapshot });
      setErrorMsg('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRedownloadFromTable = async (row) => {
    const snap = row?.snapshot || row;
    if (!snap?.studentName) return;
    setIsExportingPdf(true);
    try {
      const qrToUse =
        row.verifyUrl ||
        `https://www.growtopper.app/verify?ref=${encodeURIComponent(row.refNo || 'GT-CERT')}`;
      const fileName = await exportCertificatePdf(
        { ...snap, verifyUrl: qrToUse },
        { qrValue: qrToUse, signatureImg }
      );
      saveToHistory(row.verifyUrl, 'PDF', snap);
      setStatusBanner({ text: `Re-downloaded ${fileName}`, verifyUrl: row.verifyUrl || '' });
      setTimeout(() => setStatusBanner(null), 6000);
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to re-download PDF.');
    } finally {
      setIsExportingPdf(false);
    }
  };

  const handleDeleteHistoryItem = (refNo) => {
    const next = history.filter((h) => h.refNo !== refNo);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToLedger = () => scrollToSection('certificate-registry-table');

  return (
    <div className="min-h-screen bg-[#F4FBF8] text-[#111827] pb-20 overflow-x-hidden">
      {/* Slim Admin Bar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-emerald-100/90 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-3.5 sm:px-6 min-h-14 sm:min-h-16 py-2 flex items-center justify-between gap-2.5 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#1CC84C] flex items-center justify-center shadow-sm shrink-0">
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 sm:w-5 sm:h-5 fill-white" aria-hidden="true">
                <path d="M13 2L4.5 13.5H11.5L10 22L19.5 10.5H12.5L13 2Z" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-extrabold text-[14.5px] sm:text-[17px] tracking-tight text-[#111827] truncate">
                  Growtopper Studio
                  <span className="hidden sm:inline"> • Credentials</span>
                </span>
                <span className="hidden md:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5" /> Protected Session
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block truncate">
                300 DPI A4 Landscape HD PDF • Tamper-Proof Reference &amp; Excel History Ledger
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={scrollToLedger}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl border border-emerald-200 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-900 text-xs font-bold transition-colors whitespace-nowrap"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#0F5132] shrink-0" />
              <span className="hidden sm:inline">Excel Ledger</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white border border-emerald-200 text-[11px] font-extrabold text-emerald-800">
                {history.length}
              </span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-bold transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5 shrink-0" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Quick-Jump Bar */}
        <div className="lg:hidden border-t border-slate-100 bg-[#F8FCFA] px-3.5 py-2 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => scrollToSection('cert-form')}
            className="py-1.5 px-2 rounded-lg bg-white border border-slate-200 text-[11.5px] font-extrabold text-slate-800 hover:border-emerald-300 transition-colors"
          >
            1. Details Form
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('cert-preview')}
            className="py-1.5 px-2 rounded-lg bg-white border border-slate-200 text-[11.5px] font-extrabold text-slate-800 hover:border-emerald-300 transition-colors"
          >
            2. Live Preview
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('certificate-registry-table')}
            className="py-1.5 px-2 rounded-lg bg-emerald-50 border border-emerald-200 text-[11.5px] font-extrabold text-emerald-900 transition-colors"
          >
            3. Ledger ({history.length})
          </button>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-3.5 sm:px-6 pt-5 sm:pt-6">
        {/* Status Toast / Feedback */}
        {statusBanner && (
          <div className="mb-5 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-2.5 text-emerald-900 text-sm font-semibold">
              <FileCheck2 className="w-5 h-5 text-[#1CC84C] shrink-0" />
              <span>{statusBanner.text}</span>
            </div>
            {statusBanner.verifyUrl && (
              <a
                href={statusBanner.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-900 underline"
              >
                Open Verification Record <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}

        {errorMsg && (
          <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-rose-800 text-sm font-semibold">
            {errorMsg}
          </div>
        )}

        {/* Two-Column Builder + Live Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-[440px_1fr] xl:grid-cols-[470px_1fr] gap-5 sm:gap-6 items-start">
          {/* LEFT: Dynamic Certificate Form */}
          <form
            id="cert-form"
            onSubmit={handleDownloadPdf}
            className="min-w-0 scroll-mt-32 bg-white rounded-[24px] sm:rounded-[26px] border border-slate-200/80 shadow-sm p-4 sm:p-6 space-y-5 sm:space-y-6"
          >
            {/* Presets */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#1CC84C]" /> Quick Certificate Presets
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CERTIFICATE_PRESETS.map((preset) => {
                  const active = form.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                        active
                          ? 'bg-[#111827] text-white border-[#111827] shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/50'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 1: Student Details */}
            <div className="space-y-3.5 pt-4 border-t border-slate-100">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[#1CC84C]" /> Student Details
              </h2>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Student Full Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.studentName}
                  onChange={(e) => updateField('studentName', e.target.value)}
                  placeholder="e.g., Arshi Patnaik"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] focus:ring-2 focus:ring-emerald-100 outline-none text-sm font-semibold text-slate-900 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Class / Grade
                  </label>
                  <input
                    type="text"
                    list="gt-grade-options"
                    value={form.grade}
                    onChange={(e) => updateField('grade', e.target.value)}
                    placeholder="Class 9"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] outline-none text-sm font-medium text-slate-900"
                  />
                  <datalist id="gt-grade-options">
                    {['Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'].map(
                      (g) => (
                        <option key={g} value={g} />
                      )
                    )}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Board / Exam Track
                  </label>
                  <input
                    type="text"
                    list="gt-board-options"
                    value={form.board}
                    onChange={(e) => updateField('board', e.target.value)}
                    placeholder="CBSE"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] outline-none text-sm font-medium text-slate-900"
                  />
                  <datalist id="gt-board-options">
                    {['CBSE', 'ICSE', 'State Board', 'IB / IGCSE', 'JNVST / AISSEE'].map((b) => (
                      <option key={b} value={b} />
                    ))}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  School &amp; City <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={form.school}
                  onChange={(e) => updateField('school', e.target.value)}
                  placeholder="e.g., ODM Public School, Bhubaneswar"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] outline-none text-sm font-medium text-slate-900"
                />
              </div>
            </div>

            {/* Section 2: Award & Citation */}
            <div className="space-y-3.5 pt-4 border-t border-slate-100">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-[#1CC84C]" /> Program &amp; Citation
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Certificate Heading
                  </label>
                  <input
                    type="text"
                    value={form.heading}
                    onChange={(e) => updateField('heading', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] outline-none text-xs font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Honor Ribbon Badge
                  </label>
                  <input
                    type="text"
                    list="gt-honor-options"
                    value={form.honor}
                    onChange={(e) => updateField('honor', e.target.value)}
                    placeholder="Leave empty to hide"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] outline-none text-xs font-bold text-slate-900"
                  />
                  <datalist id="gt-honor-options">
                    {['COHORT HONORS', 'WITH DISTINCTION', 'TOP 5% SCHOLAR', 'TOP PERFORMER', 'VERIFIED SKILL'].map(
                      (h) => (
                        <option key={h} value={h} />
                      )
                    )}
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Program / Track Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.programTitle}
                  onChange={(e) => updateField('programTitle', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] outline-none text-sm font-semibold text-slate-900"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700">
                    Achievement Description
                  </label>
                  <span className="text-[11px] text-slate-400">
                    {form.citation.length} chars
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={form.citation}
                  onChange={(e) => updateField('citation', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] outline-none text-xs leading-relaxed text-slate-800 resize-y"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Cohort / Duration Sub-line <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={form.cohort}
                  onChange={(e) => updateField('cohort', e.target.value)}
                  placeholder="e.g., 30-Day Cohort • Dec 2026"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#1CC84C] outline-none text-xs font-medium text-slate-900"
                />
              </div>
            </div>

            {/* Section 3: Verification, Theme & Signatory */}
            <div className="space-y-3.5 pt-4 border-t border-slate-100">
              <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1CC84C]" /> Verification &amp; Design
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-[1fr_145px] gap-3">
                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Auto Reference Number
                  </label>
                  <div className="flex items-center gap-1.5 min-w-0">
                    <input
                      type="text"
                      value={form.refNo}
                      onChange={(e) => updateField('refNo', e.target.value.toUpperCase())}
                      className="min-w-0 flex-1 w-full px-3 py-2.5 sm:py-2 rounded-xl border border-slate-200 bg-slate-50 font-mono text-xs font-extrabold text-slate-900 outline-none focus:border-[#1CC84C]"
                    />
                    <button
                      type="button"
                      onClick={handleRegenerateRef}
                      title="Generate new unique reference number"
                      className="shrink-0 p-2.5 sm:p-2 rounded-xl border border-slate-200 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 transition-colors"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCopyRef}
                      title="Copy reference number"
                      className="shrink-0 p-2.5 sm:p-2 rounded-xl border border-slate-200 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 transition-colors"
                    >
                      {copiedRef ? <Check className="w-4 h-4 text-[#1CC84C]" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Issue Date
                  </label>
                  <input
                    type="date"
                    value={form.issueDate}
                    onChange={(e) => updateField('issueDate', e.target.value)}
                    className="w-full px-3 sm:px-2.5 py-2.5 sm:py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-semibold text-slate-900 outline-none focus:border-[#1CC84C]"
                  />
                </div>
              </div>

              {/* Color Edition Theme */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Certificate Edition Theme
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {CERTIFICATE_THEMES.map((theme) => {
                    const selected = form.themeId === theme.id;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => updateField('themeId', theme.id)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                          selected
                            ? 'border-[#1CC84C] bg-emerald-50/60 ring-2 ring-emerald-100'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-lg border border-black/10 shrink-0"
                          style={{
                            background: `linear-gradient(135deg, ${theme.innerBorder} 0%, ${theme.accent} 100%)`
                          }}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">{theme.name}</div>
                          <div className="text-[10px] text-slate-500 truncate">{theme.badge}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Signatory */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Signatory Name
                  </label>
                  <input
                    type="text"
                    value={form.signatoryName}
                    onChange={(e) => updateField('signatoryName', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-semibold text-slate-900 outline-none focus:border-[#1CC84C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Signatory Designation
                  </label>
                  <input
                    type="text"
                    value={form.signatoryTitle}
                    onChange={(e) => updateField('signatoryTitle', e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-medium text-slate-900 outline-none focus:border-[#1CC84C]"
                  />
                </div>
              </div>

              {/* Signature Style or Upload */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1.5">
                  {[
                    { id: 'cursive', label: 'Script' },
                    { id: 'executive', label: 'Executive Pen' },
                    { id: 'handwritten', label: 'Handwritten' }
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        clearSignatureUpload();
                        updateField('signatureStyle', st.id);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                        !signatureImg && form.signatureStyle === st.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleSignatureUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                  >
                    <Upload className="w-3 h-3" /> {signaturePreviewName ? 'Change PNG' : 'Upload Sign'}
                  </button>
                  {signatureImg && (
                    <button
                      type="button"
                      onClick={clearSignatureUpload}
                      className="text-[11px] font-bold text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              {/* Optional Second Signatory */}
              <div className="pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.enableSecondSignatory}
                    onChange={(e) => updateField('enableSecondSignatory', e.target.checked)}
                    className="rounded border-slate-300 text-[#1CC84C] focus:ring-[#1CC84C]"
                  />
                  Include Second Signatory (e.g. Cohort Mentor)
                </label>

                {form.enableSecondSignatory && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2.5">
                    <input
                      type="text"
                      value={form.signatory2Name}
                      onChange={(e) => updateField('signatory2Name', e.target.value)}
                      placeholder="Mentor Name"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-semibold text-slate-900 outline-none focus:border-[#1CC84C]"
                    />
                    <input
                      type="text"
                      value={form.signatory2Title}
                      onChange={(e) => updateField('signatory2Title', e.target.value)}
                      placeholder="Mentor Role / Title"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50/60 text-xs font-medium text-slate-900 outline-none focus:border-[#1CC84C]"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Primary Download CTA inside Form for Mobile Ergonomics */}
            <div className="pt-3 border-t border-slate-100 lg:hidden">
              <button
                type="submit"
                disabled={isExportingPdf}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#111827] hover:bg-black text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-60"
              >
                <Download className="w-4 h-4 text-[#1CC84C]" />
                {isExportingPdf ? 'Rendering 300 DPI HD PDF...' : 'Download HD PDF Certificate'}
              </button>
            </div>
          </form>

          {/* RIGHT: Live HD Certificate Preview & Actions */}
          <div id="cert-preview" className="min-w-0 scroll-mt-32 lg:sticky lg:top-24 space-y-4">
            <div className="bg-white rounded-[24px] sm:rounded-[26px] border border-slate-200/80 shadow-sm p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1CC84C] shrink-0" />
                  <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-slate-600 truncate">
                    Live A4 Preview{' '}
                    <span className="hidden sm:inline">({CERT_WIDTH}×{CERT_HEIGHT} • 300 DPI)</span>
                  </span>
                </div>
                <span className="text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 shrink-0">
                  REF: {form.refNo}
                </span>
              </div>

              {/* Exact WYSIWYG Canvas Preview */}
              <div className="rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-inner">
                <canvas
                  ref={canvasRef}
                  className="w-full h-auto block"
                  aria-label="Live Certificate Preview"
                />
              </div>

              {/* Primary Action Toolbar */}
              <div className="mt-4 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isExportingPdf}
                  className="col-span-2 sm:flex-1 sm:max-w-[260px] px-5 py-3.5 rounded-2xl bg-[#111827] hover:bg-black text-white font-extrabold text-sm inline-flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all disabled:opacity-60"
                >
                  <Download className="w-4 h-4 text-[#1CC84C] shrink-0" />
                  {isExportingPdf ? 'Generating HD PDF...' : 'Download HD PDF'}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPng}
                  disabled={isExportingPng}
                  className="col-span-1 px-4 py-3 sm:py-3.5 rounded-2xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all disabled:opacity-60"
                >
                  <ImageIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  {isExportingPng ? 'Exporting...' : '4K PNG'}
                </button>

                <button
                  type="button"
                  onClick={handleNextStudent}
                  className="col-span-1 sm:ml-auto px-4 py-3 sm:py-3.5 rounded-2xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all"
                >
                  <PlusCircle className="w-4 h-4 shrink-0" />
                  Next Student
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Excel-Style History Table */}
        <CertificateRegistryTable
          records={history}
          onEditRecord={handleLoadHistoryItem}
          onRedownloadPdf={handleRedownloadFromTable}
          onDeleteRecord={handleDeleteHistoryItem}
          onClearAll={handleClearHistory}
        />
      </main>
    </div>
  );
}
