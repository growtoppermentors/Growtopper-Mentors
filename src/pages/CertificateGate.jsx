import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, Lock, ArrowRight } from 'lucide-react';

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
    document.title = authState === 'authenticated' ? 'Growtopper Certificate Studio' : 'Restricted Access';

    let robotsMeta = document.querySelector('meta[name="robots"]');
    const prevRobots = robotsMeta?.getAttribute('content') || '';
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, nofollow');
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
      <div className="min-h-screen bg-[#0B0F17] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-white/15 border-t-[#1CC84C] animate-spin" />
      </div>
    );
  }

  if (authState === 'authenticated') {
    return (
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-[#F5FBF9] flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-200 border-t-[#1CC84C] animate-spin" />
          </div>
        }
      >
        <CertificateStudio onLogout={() => setAuthState('locked')} />
      </React.Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F17] text-white flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[380px] rounded-3xl bg-[#111827] border border-white/10 p-7 shadow-2xl">
        <div className="w-11 h-11 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
          <Lock className="w-5 h-5 text-[#1CC84C]" />
        </div>

        <h1 className="text-xl font-extrabold tracking-tight text-white mb-1">
          Authorized Access
        </h1>
        <p className="text-xs text-slate-400 mb-6">
          Sign in with administrator credentials to continue.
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
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 focus:border-[#1CC84C] outline-none text-sm text-white placeholder:text-slate-600 transition-colors"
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
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl bg-[#0B0F17] border border-white/15 focus:border-[#1CC84C] outline-none text-sm text-white placeholder:text-slate-600 transition-colors"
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
            <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 px-3 py-2 text-xs font-semibold text-rose-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl bg-[#1CC84C] hover:bg-[#17b242] text-[#052E16] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            {submitting ? 'Verifying...' : 'Continue'}
            {!submitting && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
}
