import React from 'react';
import { Lock, Award, Check, ArrowRight } from 'lucide-react';

export default function PricingSection({ onRequestInvite }) {
  return (
    <section id="pricing" className="pt-10 md:pt-14 pb-16 md:pb-24 bg-transparent relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12 md:mb-14">
          <h2 className="font-display text-[34px] md:text-[46px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-4">
            Simple, Transparent <span className="brand-shimmer-hero font-black">Pricing.</span>
          </h2>
          <p className="text-[#5A5E5B] text-[16px] md:text-[18px] font-medium max-w-2xl mx-auto text-balance">
            We believe in quality education without the exorbitant fees. But to maintain the standard, admission is strictly by invite.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Pricing Card */}
          <div className="relative rounded-[32px] bg-white border border-[#1D1E1C]/10 shadow-[0_18px_50px_rgba(29,30,28,0.07)] overflow-hidden group">
            
            {/* Header Area */}
            <div className="p-8 sm:p-10 text-center relative border-b border-[#1D1E1C]/8">
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#1CC84C] via-[#A7F3E7] to-[#4E14F9]"></div>
              
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bento-mint border text-[#138F36] mb-6 shadow-sm">
                <Award className="w-7 h-7" />
              </div>
              <h3 className="font-display text-[24px] font-black text-[#1D1E1C] mb-2">30-Day Growth Program</h3>
              <p className="text-[#5A5E5B] font-medium text-[15px]">Everything included. No hidden fees.</p>
              
              {/* Blurred Pricing Reveal */}
              <div className="mt-8 mb-4 relative flex flex-col items-center justify-center py-6 px-4 border border-[#B4E0D8] bg-[#DBF4F1]/50 rounded-2xl overflow-hidden">
                <div
                  className="absolute inset-0 backdrop-blur-[6px] bg-white/45 flex flex-col items-center justify-center z-10 cursor-pointer transition-all hover:bg-white/30"
                  onClick={onRequestInvite}
                >
                  <Lock className="w-8 h-8 text-[#138F36] mb-2" />
                  <span className="font-display font-black text-[#1D1E1C] text-[15px]">Invite Only</span>
                  <span className="text-[13px] font-medium text-[#4B504C] mt-1">Apply to reveal pricing</span>
                </div>
                
                {/* Blurred price behind */}
                <div className="flex items-start justify-center gap-1 opacity-35 select-none blur-[4px]">
                  <span className="text-[24px] font-bold text-[#1D1E1C] mt-2">₹</span>
                  <span className="font-display text-[64px] font-black text-[#1D1E1C] leading-none tracking-tight">XX,XXX</span>
                </div>
              </div>
            </div>

            {/* Features Area — Seafoam Mint Backdrop */}
            <div className="p-8 sm:p-10 bg-[#DBF4F1]/60 flex flex-col sm:flex-row gap-8 border-b border-[#B4E0D8]">
              
              <div className="flex-1 flex justify-center sm:justify-start">
                <div className="flex flex-col space-y-4 w-fit">
                  {[
                    "30 days of structured curriculum",
                    "8 sessions per skill (6 skills)",
                    "1:1 Weekly Mentor check-ins",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#1CC84C] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-white stroke-[3px]" />
                      </div>
                      <span className="font-semibold text-[#1D1E1C] text-[15px] text-left">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 flex justify-center sm:justify-start">
                <div className="flex flex-col space-y-4 w-fit">
                  {[
                    "Final Day 30 evaluation & rank",
                    "Assured goodies & certificates",
                    "Priority access to next cohort",
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-[#1CC84C] flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-white stroke-[3px]" />
                      </div>
                      <span className="font-semibold text-[#1D1E1C] text-[15px] text-left">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* CTA Footer */}
            <div className="p-6 sm:p-8 bg-white text-center">
              <button
                onClick={onRequestInvite}
                className="inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-full pill-btn-ink font-bold text-[14.5px] active:scale-95"
              >
                Request Invite Only Access
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
