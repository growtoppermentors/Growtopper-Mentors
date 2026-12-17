import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, FileText, Maximize2, Mail } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';

const DRIVE_FILE_ID = '1fgVKlL931lBwCwdbpczpwU8fVfR2PFza';
const DRIVE_PREVIEW_URL = `https://drive.google.com/file/d/${DRIVE_FILE_ID}/preview`;
const DRIVE_VIEW_URL = `https://drive.google.com/file/d/${DRIVE_FILE_ID}/view?usp=sharing`;

export default function PitchDeckPage({ onRequestInvite }) {
  const viewerRef = useRef(null);

  usePageMeta({
    title: 'Pitch Deck | Growtopper Mentors',
    description:
      "Official open pitch deck for Growtopper Mentors — India's 1-on-1 mentorship & live AI Classroom platform for Grades 6–12.",
    canonicalPath: '/pitchdeck',
    ogImage: '/og-home.png?v=3'
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFullscreen = () => {
    const el = viewerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#1D1E1C] font-sans flex flex-col overflow-x-hidden allow-select">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="relative z-0 flex-1 pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        {/* Centered Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#B4E0D8] shadow-sm mb-4">
            <span className="w-2 h-2 rounded-full bg-[#1CC84C] animate-pulse" />
            <span className="font-display text-[10.5px] sm:text-[11px] font-black tracking-[0.16em] uppercase text-[#0F5132]">
              Open Investor &amp; Partner Deck
            </span>
          </div>

          <h1 className="font-display text-[30px] sm:text-[44px] lg:text-[48px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3">
            Growtopper{' '}
            <span className="brand-shimmer-hero font-black">Pitch Deck</span>
          </h1>

          <p className="text-[14px] sm:text-[16px] text-[#4B504C] font-medium leading-relaxed max-w-2xl mx-auto mb-5">
            Building India’s personal 1-on-1 mentorship &amp; live AI Classroom platform for school students in Grades 6–12.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleFullscreen}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full pill-btn-ink font-bold text-[13px] active:scale-95"
            >
              <Maximize2 className="w-4 h-4 text-[#4ADE80]" />
              Fullscreen Slides
            </button>
            <a
              href={DRIVE_VIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-[#1D1E1C]/15 text-[#1D1E1C] hover:border-[#1CC84C] hover:text-[#138F36] font-bold text-[13px] transition-all shadow-sm"
            >
              Open Backup PDF
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Embedded Slide Viewer — Strictly aligned inside growtopper.app/pitchdeck */}
        <div
          ref={viewerRef}
          className="relative z-0 isolate max-w-5xl mx-auto rounded-[24px] sm:rounded-[30px] bg-white border border-[#B4E0D8] shadow-[0_22px_65px_rgba(29,30,28,0.09)] overflow-hidden"
        >
          <div className="px-4 sm:px-6 py-3 bg-[#F6FBFA] border-b border-[#1D1E1C]/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#138F36] shrink-0">
                <FileText className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-extrabold text-[13px] sm:text-[14px] text-[#1D1E1C] truncate">
                  Growtopper AI Mentors Pitch Deck.pdf
                </div>
                <div className="text-[11px] font-semibold text-[#5A5E5B]">
                  Open Embedded Presentation • growtopper.app/pitchdeck
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#1D1E1C]/12 text-[11.5px] font-bold text-[#1D1E1C] hover:border-[#1CC84C] hover:text-[#138F36] transition-colors shrink-0"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Expand
            </button>
          </div>

          <div className="relative w-full h-[60dvh] min-h-[420px] max-h-[760px] md:h-[70dvh] md:min-h-[540px] bg-[#F8FAFC]">
            <iframe
              src={DRIVE_PREVIEW_URL}
              title="Growtopper Open Pitch Deck"
              className="w-full h-full border-0 block"
              allow="autoplay; fullscreen"
              allowFullScreen
              loading="eager"
            />
          </div>
        </div>

        {/* Clean Aligned Snapshot & Product Links Below */}
        <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div className="rounded-2xl bg-[#EEFBF7] border border-[#BDE8D9] p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="text-[10.5px] font-black uppercase tracking-widest text-[#0F5132] mb-1.5">
                Live Product
              </div>
              <h2 className="font-display font-extrabold text-[17px] text-[#1D1E1C] mb-1">
                1-1 AI Classroom
              </h2>
              <p className="text-[13px] text-[#374151] font-medium leading-relaxed mb-3">
                Voice explanations, notebook camera scan, and step-by-step whiteboards for Grades 6–12.
              </p>
            </div>
            <Link
              to="/aimentor"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#138F36] hover:underline"
            >
              Explore /aimentor <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#FAF5E8] border border-[#E6D7B2] p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="text-[10.5px] font-black uppercase tracking-widest text-[#7C4A03] mb-1.5">
                Cohort Program
              </div>
              <h2 className="font-display font-extrabold text-[17px] text-[#1D1E1C] mb-1">
                30-Day Growth Challenge
              </h2>
              <p className="text-[13px] text-[#374151] font-medium leading-relaxed mb-3">
                Structured mentorship covering Math, Science, AI, Finance, Communication &amp; Business.
              </p>
            </div>
            <Link
              to="/30-days-growth-challenge"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#7C4A03] hover:underline"
            >
              Explore Program <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#EFF2FC] border border-[#CBD3F2] p-5 flex flex-col justify-between shadow-xs">
            <div>
              <div className="text-[10.5px] font-black uppercase tracking-widest text-[#1E3A8A] mb-1.5">
                Founder &amp; Partnerships
              </div>
              <h2 className="font-display font-extrabold text-[17px] text-[#1D1E1C] mb-1">
                Connect With Growtopper
              </h2>
              <p className="text-[13px] text-[#374151] font-medium leading-relaxed mb-3">
                Founded by Subhasis Swain · Bhubaneswar, Odisha, India · +91 78539 88799
              </p>
            </div>
            <a
              href="mailto:Support@growtopper.app"
              className="inline-flex items-center gap-1.5 text-[12.5px] font-extrabold text-[#1E3A8A] hover:underline"
            >
              <Mail className="w-3.5 h-3.5" /> Support@growtopper.app
            </a>
          </div>
        </div>
      </main>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
