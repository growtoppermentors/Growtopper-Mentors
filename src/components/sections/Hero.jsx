import React, { useMemo } from 'react';
import { ArrowRight, Zap } from 'lucide-react';

// Base: 500 students as of Sep 8 2026. Compounds at 0.2% per day exactly at 4:15 AM.
function getDynamicStudentCount() {
  const BASE_COUNT = 500;
  const BASE_DATE = new Date('2026-09-08T04:15:00+05:30');
  const now = new Date();
  let daysPassed = Math.floor((now - BASE_DATE) / (1000 * 60 * 60 * 24));
  if (daysPassed < 0) daysPassed = 0;
  return Math.floor(BASE_COUNT * Math.pow(1.002, daysPassed));
}

const STUDENT_AVATARS = [
  'https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Aanya&backgroundColor=b6e3f4',
  'https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Rohan&backgroundColor=c0aede',
  'https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Priya&backgroundColor=d1f0c4',
  'https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Kabir&backgroundColor=ffd5dc',
  'https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Sneha&backgroundColor=ffe4b5',
  'https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Arjun&backgroundColor=dce8f5',
  'https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Meera&backgroundColor=e8d5f5',
];

export default function Hero({ onRequestInvite }) {
  const studentCount = useMemo(() => getDynamicStudentCount(), []);
  return (
    <section className="pt-28 lg:pt-32 pb-12 lg:pb-16 bg-transparent relative overflow-hidden flex flex-col justify-center items-center">
      
      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-8 flex flex-col items-center relative z-10">
        
        {/* Top Speech-Bubble Pill Badge */}
        <div className="inline-flex items-center gap-2.5 mb-6 mt-2 lg:mt-0 select-none">
          <div className="w-8 h-8 rounded-xl bg-[#1CC84C] flex items-center justify-center text-white shadow-[0_6px_16px_rgba(28,200,76,0.35)] rotate-[-4deg]">
            <Zap className="w-4 h-4 fill-current" />
          </div>
          <div className="hero-pill-badge px-4 py-1.5 flex items-center gap-2">
            <div className="hero-pill-dot w-2 h-2 rounded-full animate-pulse"></div>
            <span className="hero-pill-text text-[11px] font-black tracking-[0.18em] uppercase">
              Grades 6–12 • Invite Only
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="font-display text-center font-black text-[38px] md:text-[48px] lg:text-[56px] leading-[1.1] tracking-[-0.02em] text-[#1D1E1C] mb-5 max-w-[850px]">
          30 Days. One Mentor.<br/>
          A Structured System for <span className="brand-shimmer-hero font-black">Student Growth.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-center text-[16px] md:text-[18px] text-[#4B504C] font-medium max-w-[750px] mb-8 leading-relaxed text-balance">
          We help students turn learning into consistent action through structured planning, daily accountability, and practical growth.
        </p>

        {/* CTA Button — Matte Charcoal Ink Pill */}
        <div className="flex justify-center mb-12 lg:mb-14">
          <button 
            onClick={onRequestInvite}
            className="px-10 py-4 lg:px-12 lg:py-4.5 rounded-full pill-btn-ink font-bold text-[16px] lg:text-[17px] flex items-center justify-center gap-2 active:scale-95"
          >
            Request Invite Only Access
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Frame — Framed in Crisp Seafoam Mint & White */}
        <div className="w-full max-w-[780px] mx-auto px-2 sm:px-0">
          <div className="relative p-2 sm:p-3 rounded-[28px] sm:rounded-[36px] bg-white border border-[#B4E0D8] shadow-[0_20px_55px_rgba(29,30,28,0.08)]">
            <div className="relative w-full aspect-video rounded-[20px] sm:rounded-[26px] overflow-hidden bg-black">
              <iframe 
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/uTZyyhW5zk4?rel=0&modestbranding=1" 
                title="Growtopper Mentors Explainer Video"
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                referrerPolicy="strict-origin-when-cross-origin"
                loading="eager"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        {/* Bottom Trust & Squared Pastel Stats Bar */}
        <div className="w-full max-w-[1000px] mx-auto mt-12 lg:mt-16">
          <div className="bg-white/95 backdrop-blur-md border border-[#1D1E1C]/10 shadow-[0_12px_36px_rgba(29,30,28,0.05)] rounded-[28px] sm:rounded-[32px] px-5 py-5 lg:px-7 lg:py-6 flex flex-col lg:flex-row items-center justify-between gap-5 lg:gap-4">

            {/* 5 Squared Pastel Stat Tiles */}
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3 flex-1 w-full">
              {[
                { val: '30',  label: 'Days', box: 'bento-mint' },
                { val: '25',  label: 'Active', box: 'bento-lavender' },
                { val: '6',   label: 'Skills', box: 'bento-sand' },
                { val: '1:1', label: 'Mentor', box: 'bento-rose' },
                { val: '1',   label: 'Parent Meet', box: 'bento-lemon' },
              ].map((s, i) => (
                <div key={i} className={`${s.box} border rounded-2xl px-3 py-3 flex flex-col items-center justify-center text-center shadow-sm`}>
                  <div className="font-display text-[20px] sm:text-[24px] font-black text-[#1D1E1C] leading-none">{s.val}</div>
                  <div className="text-[9.5px] sm:text-[10.5px] font-extrabold text-[#4B504C] uppercase tracking-wider mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-[#1D1E1C]/10 lg:hidden" />
            <div className="hidden lg:block w-px h-12 bg-[#1D1E1C]/10 mx-4 shrink-0" />

            {/* Avatars + count */}
            <div className="flex flex-row items-center gap-3 shrink-0 bg-[#F6FBFA] border border-[#B4E0D8] rounded-2xl px-4 py-2.5">
              <div className="flex -space-x-3">
                {STUDENT_AVATARS.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    className="w-8 sm:w-9 h-8 sm:h-9 rounded-full border-2 border-white shadow-sm bg-gray-100"
                    style={{ zIndex: 20 - i }}
                    alt="Student"
                  />
                ))}
              </div>
              <p className="text-[12.5px] sm:text-[13.5px] font-medium text-[#4B504C] text-left leading-tight whitespace-nowrap">
                <strong className="font-display text-[#1D1E1C] font-black block">{studentCount}+ students</strong>
                growing
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
