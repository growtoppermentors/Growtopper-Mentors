import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock, ShieldCheck, UserCheck, X } from 'lucide-react';
import { CONSENT_VERSION, recordParentalConsent } from '../../utils/parentConsent';

export default function ParentConsentModal({ isOpen, onClose, request }) {
  const [guardianName, setGuardianName] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setError('');
      setAgreed(false);
      setSubmitting(false);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !request) return null;

  const isAiMentor = request.flow === 'ai-mentor-classroom';

  const handleConfirm = async (e) => {
    e.preventDefault();
    if (!guardianName.trim() || guardianName.trim().length < 2) {
      setError('Please enter Parent or Legal Guardian full name.');
      return;
    }
    if (!agreed) {
      setError('Please check the Parental Consent confirmation box to proceed.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await recordParentalConsent({
        flow: request.flow || 'student-intake',
        guardianName: guardianName.trim(),
        studentClass: studentClass.trim()
      });

      const { targetUrl, newTab } = request;
      onClose();
      if (targetUrl) {
        if (newTab) {
          window.open(targetUrl, '_blank', 'noopener,noreferrer');
        } else {
          window.location.assign(targetUrl);
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gt-parent-consent-title"
        className="relative w-full max-w-[460px] rounded-[26px] sm:rounded-[30px] bg-gradient-to-b from-[#F3FBF7] to-white border border-[#B4E0D8] shadow-2xl z-10 overflow-hidden"
      >
        {/* Top Bar */}
        <div className="px-5 sm:px-6 pt-5 pb-3 flex items-center justify-between border-b border-emerald-100/80 bg-white/80">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#0F5132] text-[10.5px] font-extrabold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1CC84C]" />
            DPDP Act 2023 • Child Safety
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close consent dialog"
            className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleConfirm} className="p-5 sm:p-6 space-y-4">
          <div>
            <h2
              id="gt-parent-consent-title"
              className="font-['Outfit',sans-serif] text-[20px] sm:text-[22px] font-black text-[#111827] leading-tight"
            >
              Verifiable Parent / Guardian Consent
            </h2>
            <p className="text-[12.5px] sm:text-[13px] text-[#4B504C] font-medium mt-1.5 leading-relaxed">
              {isAiMentor
                ? 'Before opening the Grades 6–12 AI Classroom & saving study logs, Indian law (DPDP Act 2023) requires explicit parent/guardian consent.'
                : 'Before collecting student details & proceeding to checkout, Indian law (DPDP Act 2023) requires verifiable parent/guardian consent.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_135px] gap-3">
            <div>
              <label
                htmlFor="gt-consent-guardian"
                className="block text-[11px] font-bold text-slate-700 mb-1"
              >
                Parent / Guardian Full Name <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <UserCheck className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="gt-consent-guardian"
                  type="text"
                  required
                  maxLength={80}
                  value={guardianName}
                  onChange={(e) => {
                    setGuardianName(e.target.value);
                    setError('');
                  }}
                  placeholder="Enter your full name"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-[#1CC84C] focus:ring-2 focus:ring-emerald-100 outline-none text-sm font-semibold text-slate-900"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="gt-consent-class"
                className="block text-[11px] font-bold text-slate-700 mb-1"
              >
                Student Class
              </label>
              <select
                id="gt-consent-class"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:border-[#1CC84C] outline-none text-sm font-semibold text-slate-900"
              >
                <option value="">Class 6–12</option>
                {[6, 7, 8, 9, 10, 11, 12].map((g) => (
                  <option key={g} value={`Class ${g}`}>
                    Class {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Key Commitments Box */}
          <div className="rounded-2xl bg-white border border-emerald-200/80 p-3.5 space-y-2 text-[11.5px] text-slate-600 font-medium">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#1CC84C] shrink-0 mt-0.5" />
              <span>Zero ads, zero student data resale, and no behavioral tracking of minors.</span>
            </div>
            <div className="flex items-start gap-2">
              <Lock className="w-3.5 h-3.5 text-[#1CC84C] shrink-0 mt-0.5" />
              <span>
                You may review, correct, or request deletion of all student records anytime via{' '}
                <strong className="text-slate-800">Support@growtopper.app</strong>.
              </span>
            </div>
          </div>

          {/* Mandatory Consent Checkbox */}
          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                setError('');
              }}
              className="mt-0.5 w-4 h-4 rounded border-emerald-400 text-[#1CC84C] focus:ring-[#1CC84C] shrink-0"
            />
            <span className="text-[11.5px] sm:text-[12px] text-[#111827] font-semibold leading-snug">
              I confirm I am the parent/legal guardian of the student (under 18), and I give explicit verifiable consent under{' '}
              <span className="font-bold text-[#0F5132]">{CONSENT_VERSION}</span> as described in the{' '}
              <Link
                to="/privacy-policy"
                onClick={onClose}
                className="text-[#0F5132] underline font-bold"
              >
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link
                to="/terms-of-service"
                onClick={onClose}
                className="text-[#0F5132] underline font-bold"
              >
                Terms of Service
              </Link>
              .
            </span>
          </label>

          {error && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 px-5 rounded-full bg-[#111827] hover:bg-black text-white font-['Outfit',sans-serif] font-extrabold text-[13.5px] sm:text-[14px] inline-flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-60"
          >
            {submitting
              ? 'Recording Parental Consent...'
              : request.label || 'Give Parental Consent & Continue'}
            {!submitting && <ArrowRight className="w-4 h-4 text-[#4ADE80]" />}
          </button>
        </form>
      </div>
    </div>
  );
}
