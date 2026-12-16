import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, ArrowRight, ShieldCheck } from 'lucide-react';

const CertificateStudio = React.lazy(() => import('../components/certificate/CertificateStudio'));

export default function CertificateGate() {
  const [authState, setAuthState] = useState('checking'); // 'checking' | 'locked' | 'authenticated'
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const prevTitle = document.title;
    document.title = authState === 'authenticated' ? 'Growtopper Credential Studio' : 'Authorized Access';

    const robotsMeta = document.querySelector('meta[name="robots"]');
    const prevRobots = robotsMeta?.getAttribute('content') || '';
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, nofollow, noarchive');
    }

    return () => {
      document.title = prevTitle;
      if (robotsMeta && prevRobots) {
        robotsMeta.setAttribute('content', prevRobots);
      }
    };
  }, [authState]);

  useEffect(() => {
    let active = true;
    fetch('/api/certificate-auth', { method: 'GET', credentials: 'same-origin', cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data) => {
        if (!active) return;
        setAuthState(data?.authenticated ? 'authenticated' : 'locked');
      })
      .catch(() => {
        if (active) setAuthState('locked');
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!userId.trim() || !password) {
      setError('Enter both User ID and Password.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/certificate-auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ userId: userId.trim(), password })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.authenticated) {
        setPassword('');
        setAuthState('authenticated');
      } else {
        setError(data?.error || 'Invalid credentials.');
      }
    } catch {
      setError('Verification service unavailable. Please retry.');
    } finally {
      setSubmitting(false);
    }
  };

  if (authState === 'checking') {
    return (
      <div className="min-h-screen bg-[#070B12] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-white/15 border-t-[#1CC84C] animate-spin" />
      </div>
    );
  }

  if (authState === 'authenticated') {
    return (
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-[#F4FBF8] flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-200 border-t-[#1CC84C] animate-spin" />
          </div>
        }
      >
        <CertificateStudio onLogout={() => setAuthState('locked')} />
      </React.Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#070B12] text-white flex items-center justify-center px-4 py-8 sm:py-12 relative overflow-x-hidden overflow-y-auto">
      {/* Subtle Ambient Emerald Vault Glow */}
      <div
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #1CC84C 0%, transparent 70%)' }}
      />

      <div className="relative w-full max-w-[400px] rounded-[24px] sm:rounded-[28px] bg-[#0F1623]/95 border border-white/10 p-5 sm:p-8 shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
        <div className="flex items-center justify-between mb-6">
          <div className="w-11 h-11 rounded-2xl bg-[#1CC84C]/12 border border-[#1CC84C]/30 flex items-center justify-center">
            <Lock className="w-5 h-5 text-[#1CC84C]" />
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-semibold text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1CC84C]" /> Protected Vault
          </span>
        </div>

        <h1 className="text-xl font-extrabold tracking-tight text-white mb-1">
          Authorized Access
        </h1>
        <p className="text-xs text-slate-400 mb-6 leading-relaxed">
          Enter administrator credentials to open the protected workspace.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4" autoComplete="off">
          <div>
            <label htmlFor="gt-admin-id" className="block text-xs font-semibold text-slate-300 mb-1.5">
              User ID
            </label>
            <input
              id="gt-admin-id"
              name="userId"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              required
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              placeholder="Enter User ID"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#070B12] border border-white/15 focus:border-[#1CC84C] focus:ring-2 focus:ring-[#1CC84C]/20 outline-none text-sm text-white placeholder:text-slate-600 transition-all"
            />
          </div>

          <div>
            <label htmlFor="gt-admin-pw" className="block text-xs font-semibold text-slate-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="gt-admin-pw"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter Password"
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-[#070B12] border border-white/15 focus:border-[#1CC84C] focus:ring-2 focus:ring-[#1CC84C]/20 outline-none text-sm text-white placeholder:text-slate-600 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-rose-500/10 border border-rose-500/30 px-3.5 py-2.5 text-xs font-semibold text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-[#1CC84C] hover:bg-[#17b242] text-[#052E16] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(28,200,76,0.28)] transition-all disabled:opacity-60"
          >
            {submitting ? 'Verifying...' : 'Unlock Workspace'}
            {!submitting && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
}
