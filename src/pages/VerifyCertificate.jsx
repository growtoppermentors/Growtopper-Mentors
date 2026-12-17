import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ShieldAlert, ShieldCheck, Calendar, Award, Hash, UserCheck, ArrowLeft } from 'lucide-react';
import { formatReadableDate } from '../utils/certificateRenderer';

export default function VerifyCertificate() {
  const [searchParams] = useSearchParams();
  const [state, setState] = useState({ status: 'loading', data: null });

  const c = searchParams.get('c') || '';
  const s = searchParams.get('s') || '';
  const fallbackRef = searchParams.get('ref') || '';

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Credential Verification | Growtopper Mentors';
    const robotsMeta = document.querySelector('meta[name="robots"]');
    const prevRobots = robotsMeta?.getAttribute('content') || '';
    if (robotsMeta) robotsMeta.setAttribute('content', 'noindex, nofollow');

    return () => {
      document.title = prevTitle;
      if (robotsMeta && prevRobots) robotsMeta.setAttribute('content', prevRobots);
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!c || !s) {
      setState({
        status: fallbackRef ? 'reference-only' : 'invalid',
        data: fallbackRef ? { refNo: fallbackRef } : null
      });
      return;
    }

    fetch(`/api/certificate-verify?c=${encodeURIComponent(c)}&s=${encodeURIComponent(s)}`, {
      cache: 'no-store'
    })
      .then((res) => res.json())
      .then((res) => {
        if (!active) return;
        if (res?.valid && res?.data) {
          setState({ status: 'valid', data: res.data });
        } else {
          setState({ status: 'invalid', data: null });
        }
      })
      .catch(() => {
        if (active) setState({ status: 'invalid', data: null });
      });

    return () => {
      active = false;
    };
  }, [c, s, fallbackRef]);

  return (
    <div className="min-h-screen bg-[#F5FBF9] flex flex-col items-center justify-center px-4 py-8 sm:py-12 text-[#111827] overflow-x-hidden">
      <div className="w-full max-w-lg rounded-[24px] sm:rounded-[28px] bg-white border border-slate-200/90 shadow-lg p-5 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#1CC84C] flex items-center justify-center shadow-sm">
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-white" aria-hidden="true">
                <path d="M13 2L4.5 13.5H11.5L10 22L19.5 10.5H12.5L13 2Z" />
              </svg>
            </div>
            <span className="font-extrabold text-lg tracking-tight">Growtopper</span>
          </div>
          <Link
            to="/"
            className="text-xs font-bold text-slate-500 hover:text-slate-900 inline-flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Website
          </Link>
        </div>

        {state.status === 'loading' && (
          <div className="py-12 flex flex-col items-center gap-3 text-slate-500 text-sm">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-200 border-t-[#1CC84C] animate-spin" />
            <span>Verifying credential signature...</span>
          </div>
        )}

        {state.status === 'valid' && state.data && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#1CC84C] shrink-0 mt-0.5" />
              <div>
                <h1 className="text-base font-extrabold text-emerald-950">
                  Verified Authentic Certificate
                </h1>
                <p className="text-xs text-emerald-800 mt-0.5">
                  Cryptographic signature confirmed by Growtopper Mentors issuing authority.
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-sm">
              <div className="flex items-start gap-3">
                <UserCheck className="w-4 h-4 text-slate-400 mt-1 shrink-0" />
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Recipient
                  </div>
                  <div className="font-extrabold text-base text-slate-900">
                    {state.data.studentName}
                  </div>
                  {state.data.grade && (
                    <div className="text-xs text-slate-600 mt-0.5">{state.data.grade}</div>
                  )}
                </div>
              </div>

              {state.data.programTitle && (
                <div className="flex items-start gap-3 pt-2 border-t border-slate-200/70">
                  <Award className="w-4 h-4 text-slate-400 mt-1 shrink-0" />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Program / Credential
                    </div>
                    <div className="font-bold text-slate-900">{state.data.programTitle}</div>
                    {state.data.honor && (
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold">
                        {state.data.honor}
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200/70">
                <div className="flex items-start gap-2.5 min-w-0">
                  <Hash className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Reference ID
                    </div>
                    <div className="font-mono font-extrabold text-xs text-slate-900 break-all">
                      {state.data.refNo}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Issue Date
                    </div>
                    <div className="font-bold text-xs text-slate-900">
                      {formatReadableDate(state.data.issueDate)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {state.data.signatoryName && (
              <p className="text-xs text-center text-slate-500">
                Authorized &amp; signed by <strong className="text-slate-700">{state.data.signatoryName}</strong>
              </p>
            )}
          </div>
        )}

        {state.status === 'reference-only' && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h1 className="text-sm font-extrabold text-amber-950">Incomplete Verification Link</h1>
              <p className="text-xs text-amber-800 mt-1">
                Reference ID <strong>{state.data?.refNo}</strong> was opened without its cryptographic QR signature token. Please scan the full QR code printed on the official PDF certificate.
              </p>
            </div>
          </div>
        )}

        {state.status === 'invalid' && (
          <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3">
            <ShieldAlert className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <h1 className="text-sm font-extrabold text-rose-950">
                Verification Failed or Tampered Record
              </h1>
              <p className="text-xs text-rose-800 mt-1">
                This QR link does not carry a valid Growtopper signature. Please verify the original PDF document issued by Growtopper Mentors.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
