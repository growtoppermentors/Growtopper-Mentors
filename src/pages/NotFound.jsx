import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Compass, Home } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';

export default function NotFound({ onRequestInvite }) {
  usePageMeta({
    title: 'Page Not Found | Growtopper Mentors',
    description: 'The requested page could not be found on Growtopper Mentors.',
    canonicalPath: '/',
    robots: 'noindex, nofollow'
  });

  return (
    <div className="min-h-[100dvh] flex flex-col bg-transparent text-[#111827]">
      <Navbar onRequestInvite={onRequestInvite} />
      <main className="flex-1 flex items-center justify-center px-4 py-28">
        <div className="max-w-lg w-full rounded-[32px] bg-white border border-slate-200/80 shadow-sm p-8 sm:p-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold tracking-widest uppercase mb-5">
            404 • Page Not Found
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 mb-3">
            Let&apos;s get you back on track.
          </h1>
          <p className="text-sm text-slate-600 mb-7 leading-relaxed">
            The page link may have moved or contains a typo. Explore Growtopper&apos;s mentorship tracks or curated K–12 guides below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-[#111827] hover:bg-black text-white text-sm font-bold transition-colors"
            >
              <Home className="w-4 h-4 text-[#1CC84C]" /> Home Page
            </Link>
            <Link
              to="/exams-scholarships"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-sm font-bold transition-colors"
            >
              <Compass className="w-4 h-4 text-[#1CC84C]" /> Exams &amp; Scholarships
            </Link>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
          >
            <BookOpen className="w-3.5 h-3.5" /> Browse K–12 Blog Guides <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
          </Link>
        </div>
      </main>
      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
