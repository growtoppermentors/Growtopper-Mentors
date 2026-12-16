import React, { useState, useEffect } from 'react';
import { CalendarDays, Users, Crown } from 'lucide-react';

function getCohortTimeLeft() {
  const now = new Date();
  let target = new Date(2027, 1, 1, 0, 0, 0); // February 1st, 2027
  if (now > target) {
    target = new Date(now.getFullYear() + 1, 1, 1, 0, 0, 0);
  }
  const diff = Math.max(0, target - now);
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CohortSection({ onRequestInvite }) {
  const [timeLeft, setTimeLeft] = useState(() => getCohortTimeLeft());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getCohortTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="cohort" className="pt-14 md:pt-18 pb-16 md:pb-24 bg-transparent relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bubble-prompt text-[11px] font-black uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#1CC84C] animate-pulse"></span>
            Admissions Open
          </div>
          <h2 className="font-display text-[34px] md:text-[46px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-4">
            The February <span className="brand-shimmer-hero font-black">Cohort.</span>
          </h2>
          <p className="text-[#5A5E5B] text-[16px] md:text-[18px] font-medium max-w-2xl mx-auto text-balance">
            We intentionally keep our cohorts small to ensure high-quality personalized mentorship. Secure your spot before it fills up.
          </p>
        </div>

        {/* White + Periwinkle/Mint Bento Container */}
        <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F2F5FC] to-[#E8ECFA] border border-[#CCD4F3] shadow-[0_20px_50px_rgba(29,30,28,0.06)]">
          <div className="relative p-8 sm:p-12 md:p-14 flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Left: Info */}
            <div className="w-full lg:w-1/2 relative z-10 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-7">
                <div className="flex items-center gap-2 text-[#1D1E1C] font-bold bg-white px-4 py-2 rounded-xl border border-[#CCD4F3] shadow-sm text-[13px]">
                  <CalendarDays className="w-4 h-4 text-[#3B5BDB]" />
                  Starts Feb 1st, 2027
                </div>
                <div className="flex items-center gap-2 text-[#1D1E1C] font-bold bento-mint px-4 py-2 rounded-xl border shadow-sm text-[13px]">
                  <Users className="w-4 h-4 text-[#138F36]" />
                  Only 20 Seats
                </div>
              </div>

              <h3 className="font-display text-[#1D1E1C] font-black text-[28px] sm:text-[34px] mb-5 leading-tight">
                Next Cohort begins in:
              </h3>

              {/* Countdown Timer — 4 Pastel Squared Tiles */}
              <div className="flex items-center justify-center lg:justify-start gap-3 sm:gap-4 mb-8">
                {[
                  { label: 'Days', value: timeLeft.days, box: 'bento-mint' },
                  { label: 'Hours', value: timeLeft.hours, box: 'bg-white border-[#CCD4F3]' },
                  { label: 'Mins', value: timeLeft.minutes, box: 'bento-sand' },
                  { label: 'Secs', value: timeLeft.seconds, box: 'bento-rose' }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl ${item.box} border flex items-center justify-center mb-2 shadow-sm`}>
                      <span className="font-display text-[24px] sm:text-[32px] font-black text-[#1D1E1C] tabular-nums tracking-tight">
                        {item.value.toString().padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#5A5E5B] uppercase tracking-widest">{item.label}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={onRequestInvite}
                className="w-full sm:w-auto px-9 py-4 rounded-full pill-btn-ink font-bold text-[15px] active:scale-95"
              >
                Request Invite Only Access
              </button>
            </div>

            {/* Right: Why Apply Early Card */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative z-10">
              <div className="bg-white border border-[#CCD4F3] rounded-[26px] p-6 sm:p-8 w-full max-w-md shadow-lg relative">
                <div className="absolute -top-3.5 -right-3.5 w-12 h-12 rounded-2xl bg-[#1CC84C] text-white flex items-center justify-center shadow-lg transform rotate-12 border-2 border-white">
                  <Crown className="w-6 h-6 fill-current" />
                </div>
                <h4 className="font-display text-[#1D1E1C] font-black text-[19px] mb-5">Why apply early?</h4>
                <ul className="space-y-4">
                  {[
                    "Early applicants get priority seating.",
                    "Exclusive pre-cohort orientation session.",
                    "Personalized roadmap planning before Day 1.",
                    "First access to mentor selection & pairing.",
                    "Early bird pricing locked before public reveal.",
                  ].map((text, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bento-mint border flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                        <span className="text-[10px] text-[#138F36] font-black">{i + 1}</span>
                      </div>
                      <span className="text-[#4B504C] font-semibold text-[14px] leading-snug">{text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
