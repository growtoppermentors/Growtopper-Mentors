import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  FileCheck2,
  Lock,
  Mail,
  Send,
  ShieldAlert,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';
import {
  getStoredConsentHistory,
  getStoredDpdpTickets,
  submitDpdpRightsRequest
} from '../utils/parentConsent';

const REQUEST_OPTIONS = [
  {
    id: 'access',
    label: 'Access Data Summary',
    desc: 'Receive a complete readable copy of student/parent records & consent timestamps.'
  },
  {
    id: 'correction',
    label: 'Correct / Update Details',
    desc: 'Fix an inaccurate student name, school, class, mobile number, or email.'
  },
  {
    id: 'withdrawal_erasure',
    label: 'Withdraw Consent & Delete Data',
    desc: 'Revoke parental consent and permanently erase onboarding & AI study data (within 30 days).'
  },
  {
    id: 'nomination',
    label: 'Nominate Alternate Guardian',
    desc: 'Authorize a secondary parent or lawful guardian to manage consent & study logs.'
  },
  {
    id: 'grievance',
    label: 'Privacy / Consumer Grievance',
    desc: 'Escalate a billing, refund, consent, or safety concern directly to our Grievance Officer.'
  }
];

function formatDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });
}

function downloadReceiptText(receipt) {
  const lines = [
    '============================================================',
    'GROWTOPPER EDUCATION — DPDP ACT 2023 PARENTAL CONSENT RECEIPT',
    '============================================================',
    `Consent ID        : ${receipt.consentId || receipt.id || '—'}`,
    `Guardian Name     : ${receipt.guardianName || receipt.g || '—'}`,
    `Student Name      : ${receipt.studentName || receipt.sn || '—'}`,
    `Student Class     : ${receipt.studentClass || receipt.sc || 'Grades 6–12'}`,
    `Onboarding Flow   : ${receipt.flow || receipt.fl || '—'}`,
    `Policy Version    : ${receipt.consentVersion || receipt.ver || '2026-12-DPDP-v1'}`,
    `Consented At (UTC): ${receipt.consentedAt || receipt.at || '—'}`,
    `Network Digest    : ${receipt.ipHash || receipt.ip || 'Client Fallback'}`,
    `Device Digest     : ${receipt.uaHash || receipt.ua || '—'}`,
    `Statement Digest  : ${receipt.statementHash || receipt.sh || '—'}`,
    `HMAC Signature    : ${receipt.signature || 'Local Record'}`,
    `Verify URL        : ${receipt.verifyUrl || 'https://www.growtopper.app/privacy-rights'}`,
    '============================================================',
    'Grievance Officer : Support@growtopper.app | +91 78539 88799',
    'Jurisdiction      : India (DPDP Act 2023 & Consumer Protection Act 2019)'
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Growtopper-Consent-Receipt-${receipt.consentId || receipt.id || 'DPDP'}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadReceiptJson(payload) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Growtopper-DPDP-Audit-${payload.consentId || payload.id || 'Proof'}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function DpdpRightsPage({ onRequestInvite }) {
  usePageMeta({
    title: 'DPDP Parent Rights & Consent Portal | Growtopper Mentors',
    description:
      'Verify signed DPDP Act 2023 parental consent receipts, request a student data summary, update details, withdraw consent, or file a grievance hassle-free.',
    canonicalPath: '/privacy-rights',
    ogImage: '/og-home.png?v=3'
  });

  const [searchParams] = useSearchParams();
  const urlToken = searchParams.get('token') || '';

  const [consentHistory, setConsentHistory] = useState([]);
  const [ticketHistory, setTicketHistory] = useState([]);
  const [verifyTokenInput, setVerifyTokenInput] = useState(urlToken);
  const [verifyState, setVerifyState] = useState({ status: urlToken ? 'loading' : 'idle', data: null });

  const [requestType, setRequestType] = useState('access');
  const [parentName, setParentName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [studentName, setStudentName] = useState('');
  const [consentId, setConsentId] = useState('');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [latestTicket, setLatestTicket] = useState(null);

  useEffect(() => {
    const consents = getStoredConsentHistory();
    const tickets = getStoredDpdpTickets();
    setConsentHistory(consents);
    setTicketHistory(tickets);
    if (consents[0]) {
      setParentName((v) => v || consents[0].guardianName || '');
      setConsentId((v) => v || consents[0].consentId || '');
      setStudentName((v) => v || consents[0].studentName || '');
      setContactEmail((v) => v || consents[0].contactEmail || '');
      setContactPhone((v) => v || consents[0].contactPhone || '');
    }
  }, []);

  const verifyReceiptToken = async (tok) => {
    const clean = String(tok || '').trim();
    if (!clean) return;
    setVerifyState({ status: 'loading', data: null });
    try {
      const res = await fetch(`/api/dpdp-consent?token=${encodeURIComponent(clean)}`, {
        cache: 'no-store'
      });
      const json = await res.json();
      if (json?.valid && json?.data) {
        setVerifyState({
          status: 'valid',
          data: {
            ...json.data,
            signature: json.signature,
            receiptDigest: json.receiptDigest,
            legalStatement: json.legalStatement,
            regulatoryBasis: json.regulatoryBasis
          }
        });
      } else {
        setVerifyState({ status: 'invalid', data: null });
      }
    } catch {
      setVerifyState({ status: 'invalid', data: null });
    }
  };

  useEffect(() => {
    if (urlToken) {
      verifyReceiptToken(urlToken);
    }
  }, [urlToken]);

  const handleRequestSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!parentName.trim()) {
      setSubmitError('Please enter Parent or Legal Guardian name.');
      return;
    }
    if (!contactEmail.trim() && !contactPhone.trim()) {
      setSubmitError('Please enter your registered email address or 10-digit mobile number.');
      return;
    }
    setSubmitting(true);
    try {
      const ticket = await submitDpdpRightsRequest({
        requestType,
        parentName: parentName.trim(),
        contactEmail: contactEmail.trim(),
        contactPhone: contactPhone.trim(),
        studentName: studentName.trim(),
        consentId: consentId.trim(),
        details: details.trim()
      });
      setLatestTicket(ticket);
      setTicketHistory(getStoredDpdpTickets());
      setDetails('');
    } catch (err) {
      setSubmitError(err?.message || 'Unable to submit request. You may also email Support@growtopper.app.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="min-h-[100dvh] bg-transparent overflow-x-hidden">
        {/* Top Bar */}
        <header className="bg-white/95 border-b border-[#1D1E1C]/8 sticky top-0 z-50 shadow-sm">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <Link to="/" className="flex items-center gap-2 text-[#1D1E1C] font-display font-black text-[18px]">
              <div className="w-8 h-8 rounded-xl bg-[#1CC84C] flex items-center justify-center text-white">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              growtopper
            </Link>
            <div className="flex items-center gap-4 text-[13px] font-bold">
              <Link to="/privacy-policy" className="hidden sm:inline text-[#4B504C] hover:text-[#138F36]">
                Privacy Policy
              </Link>
              <Link to="/" className="flex items-center gap-1.5 text-[#4B504C] hover:text-[#138F36]">
                <ArrowLeft className="w-4 h-4" /> Home
              </Link>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8 sm:space-y-10">
          {/* Hero */}
          <div className="rounded-[28px] bg-gradient-to-br from-[#ECFDF5] via-white to-[#EEF2FF] border border-[#B4E0D8] p-6 sm:p-9 shadow-sm">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-emerald-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-4 h-4 text-[#1CC84C]" />
              DPDP Act 2023 • Self-Service Parent Trust Portal
            </div>
            <h1 className="font-display text-[28px] sm:text-[40px] font-black text-[#111827] leading-tight tracking-tight mb-3">
              Manage Parental Consent &amp; Data Rights
            </h1>
            <p className="text-[14.5px] sm:text-[16px] text-[#4B504C] font-medium max-w-3xl leading-relaxed">
              Every parent consent given on Growtopper is cryptographically timestamped with an HMAC-SHA256 receipt for mutual accountability, and every parent request—to access, update, or erase data—is tracked with guaranteed SLAs.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* LEFT 7 COLS: Hassle-Free Parent Rights Request Form */}
            <section className="lg:col-span-7 bg-white rounded-[26px] border border-slate-200/90 p-5 sm:p-8 shadow-sm space-y-5">
              <div>
                <h2 className="font-display text-[20px] sm:text-[22px] font-black text-[#111827] mb-1">
                  Submit a DPDP Parent Request
                </h2>
                <p className="text-xs sm:text-[13px] text-slate-500 font-medium">
                  No lengthy email threads. File your request directly below—acknowledged within 48 hours and executed within 15 days.
                </p>
              </div>

              {latestTicket && (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-emerald-950 font-extrabold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#1CC84C] shrink-0" />
                    Request Logged: <span className="font-mono">{latestTicket.ticketId}</span>
                  </div>
                  <p className="text-xs text-emerald-800 font-medium">
                    Acknowledgement SLA: {formatDateTime(latestTicket.ackDueAt)}. Resolution SLA: {formatDateTime(latestTicket.resolveDueAt)}.
                  </p>
                </div>
              )}

              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <div>
                  <label htmlFor="dpdp-request-type" className="block text-xs font-extrabold text-slate-700 mb-1.5">
                    Select Request Type <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="dpdp-request-type"
                      required
                      value={requestType}
                      onChange={(e) => setRequestType(e.target.value)}
                      className="w-full appearance-none pl-4 pr-10 py-3 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#1CC84C] focus:ring-2 focus:ring-emerald-100 outline-none text-sm font-bold text-[#111827] transition-all cursor-pointer"
                    >
                      {REQUEST_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <p className="mt-2 text-[11.5px] font-medium text-[#0F5132] bg-emerald-50/75 border border-emerald-200/70 rounded-xl px-3 py-2 leading-snug">
                    {REQUEST_OPTIONS.find((o) => o.id === requestType)?.desc}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="dpdp-parent-name" className="block text-xs font-bold text-slate-700 mb-1">
                      Parent / Guardian Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="dpdp-parent-name"
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#1CC84C] outline-none text-sm font-semibold"
                    />
                  </div>
                  <div>
                    <label htmlFor="dpdp-student-name" className="block text-xs font-bold text-slate-700 mb-1">
                      Student Name (Optional)
                    </label>
                    <input
                      id="dpdp-student-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Child's name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#1CC84C] outline-none text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="dpdp-email" className="block text-xs font-bold text-slate-700 mb-1">
                      Registered Email
                    </label>
                    <input
                      id="dpdp-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="parent@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#1CC84C] outline-none text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label htmlFor="dpdp-phone" className="block text-xs font-bold text-slate-700 mb-1">
                      Registered Mobile (+91)
                    </label>
                    <input
                      id="dpdp-phone"
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value.replace(/[^\d+\-\s]/g, '').slice(0, 15))}
                      placeholder="10-digit mobile"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#1CC84C] outline-none text-sm font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="dpdp-consent-id" className="block text-xs font-bold text-slate-700 mb-1">
                    Consent ID (Optional — auto-filled if present)
                  </label>
                  <input
                    id="dpdp-consent-id"
                    type="text"
                    value={consentId}
                    onChange={(e) => setConsentId(e.target.value.toUpperCase())}
                    placeholder="e.g., GTC-..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#1CC84C] outline-none text-xs font-mono font-bold"
                  />
                </div>

                <div>
                  <label htmlFor="dpdp-details" className="block text-xs font-bold text-slate-700 mb-1">
                    Additional Details / Instructions
                  </label>
                  <textarea
                    id="dpdp-details"
                    rows={3}
                    maxLength={950}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Specify what data you'd like corrected, exported, or erased..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-[#1CC84C] outline-none text-xs leading-relaxed resize-y"
                  />
                </div>

                {submitError && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-bold text-rose-700">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 px-6 rounded-full bg-[#111827] hover:bg-black text-white font-['Outfit',sans-serif] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-md transition-all disabled:opacity-60"
                >
                  <Send className="w-4 h-4 text-[#4ADE80]" />
                  {submitting ? 'Logging Signed Request...' : 'Submit Verifiable Parent Request'}
                </button>
              </form>
            </section>

            {/* RIGHT 5 COLS: Signed Parental Consent Proof & Receipt Verifier */}
            <aside className="lg:col-span-5 space-y-6">
              {/* Cryptographic Consent Verifier Card */}
              <div className="bg-white rounded-[26px] border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                    <FileCheck2 className="w-4.5 h-4.5 text-[#0F5132]" />
                  </div>
                  <div>
                    <h2 className="font-display text-[17px] font-black text-[#111827]">
                      Verify Signed Consent Receipt
                    </h2>
                    <p className="text-[11.5px] text-slate-500 font-medium">
                      Tamper-proof HMAC-SHA256 non-repudiation check
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <textarea
                    rows={2}
                    value={verifyTokenInput}
                    onChange={(e) => setVerifyTokenInput(e.target.value)}
                    placeholder="Paste Consent Receipt Token to verify signature..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-[11px] font-mono outline-none focus:border-[#1CC84C]"
                  />
                  <button
                    type="button"
                    onClick={() => verifyReceiptToken(verifyTokenInput)}
                    className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-[#0F5132] font-extrabold text-xs transition-colors"
                  >
                    Verify Cryptographic Signature
                  </button>
                </div>

                {verifyState.status === 'valid' && verifyState.data && (
                  <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs space-y-1.5">
                    <div className="font-extrabold text-emerald-950 flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#1CC84C]" /> Authentic Signed Consent Verified
                    </div>
                    <div className="text-emerald-900">
                      <strong>Consent ID:</strong> <span className="font-mono">{verifyState.data.id}</span>
                    </div>
                    <div className="text-emerald-900">
                      <strong>Guardian:</strong> {verifyState.data.g}
                    </div>
                    <div className="text-emerald-900">
                      <strong>Timestamp:</strong> {formatDateTime(verifyState.data.at)}
                    </div>
                    <div className="text-emerald-900">
                      <strong>Policy Version / Notice Hash:</strong>{' '}
                      <span className="font-mono">{verifyState.data.ver || '2026-12-DPDP-v1'} / {verifyState.data.sh || '—'}</span>
                    </div>
                    <div className="text-emerald-900">
                      <strong>Network / Device Digest:</strong>{' '}
                      <span className="font-mono">{verifyState.data.ip || '—'} / {verifyState.data.ua || '—'}</span>
                    </div>
                    {verifyState.data.legalStatement && (
                      <div className="mt-1.5 p-2.5 rounded-xl bg-white/85 border border-emerald-200/80 text-[11px] text-slate-700 leading-snug">
                        <strong className="text-emerald-950 block mb-0.5">Verified Consent Statement:</strong>
                        {verifyState.data.legalStatement}
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      <button
                        type="button"
                        onClick={() => downloadReceiptText(verifyState.data)}
                        className="py-2 px-2 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-bold inline-flex items-center justify-center gap-1 text-[11px]"
                      >
                        <Download className="w-3.5 h-3.5" /> Receipt (.txt)
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadReceiptJson(verifyState.data)}
                        className="py-2 px-2 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-bold inline-flex items-center justify-center gap-1 text-[11px]"
                      >
                        <Download className="w-3.5 h-3.5" /> Audit JSON
                      </button>
                    </div>
                  </div>
                )}

                {verifyState.status === 'invalid' && (
                  <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3.5 text-xs text-rose-800 flex items-start gap-2 font-semibold">
                    <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>Signature invalid or tampered receipt token.</span>
                  </div>
                )}
              </div>

              {/* Stored Consents on This Device */}
              <div className="bg-white rounded-[26px] border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-3.5">
                <h3 className="font-display text-[16px] font-black text-[#111827] flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#1CC84C]" /> Signed Consents From This Device
                </h3>

                {consentHistory.length === 0 ? (
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">
                    No parental consents recorded in this browser yet. Whenever a parent approves data collection, checkout, or AI Classroom access, a signed receipt appears here automatically.
                  </p>
                ) : (
                  <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                    {consentHistory.map((item) => (
                      <div
                        key={item.consentId}
                        className="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 text-xs space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-extrabold text-slate-900 flex items-center gap-1">
                            <UserCheck className="w-3.5 h-3.5 text-[#1CC84C]" /> {item.guardianName}
                          </span>
                          <span className="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                            {item.consentId}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-600 font-medium">
                          {formatDateTime(item.consentedAt)} • {item.consentVersion}
                        </div>
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => downloadReceiptText(item)}
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-[11px] font-bold text-slate-700 inline-flex items-center gap-1"
                          >
                            <Download className="w-3 h-3" /> Receipt (.txt)
                          </button>
                          {item.receiptToken && (
                            <button
                              type="button"
                              onClick={() => {
                                setVerifyTokenInput(item.receiptToken);
                                verifyReceiptToken(item.receiptToken);
                              }}
                              className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-bold text-[#0F5132]"
                            >
                              Verify Signature
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Previously Filed Requests + Direct Grievance Officer */}
              {ticketHistory.length > 0 && (
                <div className="bg-white rounded-[26px] border border-slate-200/90 p-5 sm:p-6 shadow-sm space-y-2.5">
                  <h3 className="font-display text-[15px] font-black text-[#111827] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#3B5BDB]" /> Recent DPDP Tickets
                  </h3>
                  {ticketHistory.slice(0, 5).map((t) => (
                    <div key={t.ticketId} className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs">
                      <div className="flex items-center justify-between gap-2 font-bold text-slate-900">
                        <span className="font-mono">{t.ticketId}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0F5132] text-[10px] uppercase">
                          {t.status}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        {t.requestType} • {formatDateTime(t.submittedAt)}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="rounded-2xl bg-[#F3FBF7] border border-emerald-200 p-4 text-xs text-slate-700 space-y-1">
                <div className="font-extrabold text-[#0F5132] flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-[#1CC84C]" /> Direct Grievance Officer Desk
                </div>
                <p>
                  Prefer email? Reach us directly at{' '}
                  <a href="mailto:Support@growtopper.app" className="font-bold text-[#0F5132] underline">
                    Support@growtopper.app
                  </a>{' '}
                  or call <strong>+91 78539 88799</strong>.
                </p>
              </div>
            </aside>
          </div>
        </main>
      </div>
      <Footer onRequestInvite={onRequestInvite} />
    </>
  );
}
