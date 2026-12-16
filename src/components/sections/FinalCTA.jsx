import React from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function FinalCTA({ onRequestInvite }) {
  const benefits = [
    'Live interactive mentor sessions',
    'Practical activities & challenges',
    'Personalized 1:1 mentorship',
    'Progress tracking & reports',
    'Certificate & 90-day roadmap',
  ];

  return (
    <section className="pt-10 md:pt-14 pb-16 md:pb-24 bg-transparent" id="cta">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Screen 1 Seafoam Mint & White Bento Card */}
        <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F2FAF8] to-[#D5EFEA] border border-[#B4E0D8] shadow-[0_20px_50px_rgba(29,30,28,0.06)]">
          <div className="relative z-10 p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-6">

            {/* Left Column (55%) */}
            <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left">
              <div className="w-11 h-11 bg-[#1CC84C] rounded-2xl flex items-center justify-center mb-4 text-white mx-auto lg:mx-0 shadow-[0_6px_16px_rgba(28,200,76,0.3)]">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>

              <h2 className="font-display text-[26px] sm:text-[32px] md:text-[38px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3 text-balance w-full">
                Start Your 30-Day<br/>Growth Challenge
              </h2>

              <p className="text-[#4B504C] font-medium text-[14.5px] md:text-[15.5px] mb-6 max-w-[420px] leading-relaxed mx-auto lg:mx-0">
                Give your child the skills, habits and confidence to build a brighter future — starting today.
              </p>

              {/* Checklist */}
              <div className="w-full flex justify-center lg:justify-start mb-7 mx-auto lg:mx-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-5 w-fit text-left">
                  {benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center gap-2.5 group">
                      <div className="w-5 h-5 rounded-full bg-[#1CC84C] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-white stroke-[3px]" />
                      </div>
                      <span className="font-semibold text-[#1D1E1C] text-[13px] sm:text-[14px]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Button Area */}
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mx-auto lg:mx-0">
                <button
                  onClick={onRequestInvite}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full pill-btn-ink font-bold text-[14.5px] flex items-center justify-center gap-2 active:scale-[0.97]"
                >
                  Request Invite Only Access
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-[#5A5E5B] font-bold text-[12px] uppercase tracking-widest shrink-0">For Grades 6–12</span>
              </div>
            </div>

            {/* Right Column (40%) - Large Quote Proof Card */}
            <div className="w-full lg:w-[40%] flex justify-center lg:justify-end">
              <div className="bg-white border border-[#B4E0D8] rounded-[26px] p-6 sm:p-8 shadow-xl flex flex-col justify-center items-center text-center w-full max-w-[290px] relative overflow-hidden">
                <div className="text-[40px] leading-none text-[#1CC84C]/30 font-serif mb-1 relative z-10">"</div>
                
                <span className="font-['Caveat',cursive] text-[26px] sm:text-[30px] text-[#138F36] font-bold leading-tight z-10 text-balance mb-5">
                  Invest in Growth,<br/>Not Just Grades.
                </span>
                
                <div className="flex flex-col items-center gap-2 pt-4 border-t border-[#1D1E1C]/10 w-full relative z-10">
                  <div className="flex -space-x-2">
                    <img src="https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Aanya" alt="Student" className="w-6 h-6 rounded-full border-2 border-white bg-[#D5EFEA] shadow-sm" />
                    <img src="https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Rohan" alt="Student" className="w-6 h-6 rounded-full border-2 border-white bg-[#E8ECFA] shadow-sm" />
                    <img src="https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Priya" alt="Student" className="w-6 h-6 rounded-full border-2 border-white bg-[#F2EAD0] shadow-sm" />
                  </div>
                  <div className="text-[10.5px] font-bold text-[#5A5E5B] tracking-wider uppercase">Join 500+ Parents</div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
