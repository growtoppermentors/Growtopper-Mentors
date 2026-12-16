import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, Zap, Lock } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FAQ from '../components/sections/FAQ';
import usePageMeta from '../utils/usePageMeta';
import { requestParentConsent } from '../utils/parentConsent';

export default function PricingPage({ onRequestInvite }) {
  usePageMeta({
    title: 'Pricing & Plans | Growtopper Mentors',
    description: 'View pricing for our Clarity Session, 30-Day Growth Challenge, and Elite/Pro Long-Term Mentorship plans.',
    canonicalPath: '/pricing',
    ogImage: '/og-pricing.png'
  });

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const daysPassed = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  const bookedSeats = Math.min(99, 40 + (daysPassed % 6) * 10);
  const seatsLeft = 100 - bookedSeats;

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#1D1E1C] font-sans">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bubble-prompt text-[11px] font-black tracking-widest uppercase mb-4">
              🎉 50% OFF TODAY • 100% MONEY-BACK GUARANTEE
            </div>
            <h1 className="font-display text-[34px] md:text-[46px] font-black text-[#1D1E1C] tracking-tight leading-tight mb-3">
              Transparent <span className="brand-shimmer-hero font-black">Pricing</span>
            </h1>
            <p className="text-[15px] font-medium text-[#5A5E5B] max-w-lg mx-auto">
              Compare our guaranteed mentorship plans. No hidden fees or surprises.
            </p>
          </div>

          {/* Step 1: Setup Call — Screen 1 White + Seafoam Mint Bento */}
          <div className="rounded-[30px] bg-gradient-to-br from-[#FFFFFF] via-[#F2FAF8] to-[#D5EFEA] border border-[#B4E0D8] mb-8 relative shadow-[0_14px_40px_rgba(29,30,28,0.06)] overflow-hidden transition-all hover:shadow-[0_18px_48px_rgba(28,200,76,0.12)]">
            <div className="absolute top-0 left-0 bg-[#F7FAD4] text-[#1D1E1C] px-4 py-1.5 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 rounded-br-2xl z-10 border-b border-r border-[#C7EA56] shadow-sm">
              <Zap className="w-3 h-3 fill-[#1CC84C] text-[#1CC84C]" /> EARLY BIRD: FIRST 100 ONLY
            </div>
            
            <div className="p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 md:gap-10">
              
              <div className="flex-1 text-center md:text-left mt-6 md:mt-2">
                <div className="text-[10px] font-black text-[#138F36] uppercase tracking-widest mb-1.5">STEP 1 • ONE-TIME SETUP</div>
                <h2 className="font-display text-[24px] md:text-[28px] font-black text-[#1D1E1C] mb-2 tracking-tight">The Setup Call</h2>
                <p className="text-[13.5px] md:text-[14px] font-medium text-[#4B504C] max-w-sm mx-auto md:mx-0 leading-relaxed mb-4">
                  Includes the 30-min AI Test, 60-min Parent & Student goal-setting meeting, and custom study roadmap creation.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 text-[11px] font-bold text-[#1D1E1C]">
                  <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-[#B4E0D8] shadow-sm">
                    <Check className="w-3.5 h-3.5 text-[#1CC84C]" strokeWidth={3} /> 30-Min AI SWOT Test
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-[#B4E0D8] shadow-sm">
                    <Check className="w-3.5 h-3.5 text-[#1CC84C]" strokeWidth={3} /> 60-Min Mentor Call
                  </span>
                </div>
              </div>
              
              <div className="w-full md:w-[45%] flex flex-col items-center bg-white border border-[#B4E0D8] rounded-2xl p-6 shadow-sm">
                
                {/* Progress Bar */}
                <div className="w-full mb-4 border-b border-[#1D1E1C]/10 pb-4">
                  <div className="flex justify-between items-end mb-1.5">
                    <span className="text-[10px] font-black text-[#1D1E1C] uppercase tracking-widest">Early Bird Seats</span>
                    <span className="text-[10px] font-black text-[#138F36]">{seatsLeft} left today</span>
                  </div>
                  <div className="h-2 w-full bg-[#E8ECFA] rounded-full overflow-hidden mb-1.5">
                    <div className="h-full bg-[#1CC84C] rounded-full transition-all duration-1000" style={{ width: `${bookedSeats}%` }}></div>
                  </div>
                  <div className="text-[9.5px] font-medium text-[#5A5E5B] text-center">{bookedSeats}/100 booked. Refreshes daily.</div>
                </div>

                {/* Price & CTA */}
                <div className="w-full flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[12px] font-bold text-[#6C726E] line-through">₹999</span>
                      <span className="text-[10px] font-black text-[#138F36] bg-[#D5EFEA] px-2 py-0.5 rounded-md border border-[#B4E0D8]">SAVE 99%</span>
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-[36px] md:text-[42px] font-black text-[#1D1E1C] leading-none tracking-tighter">₹1</span>
                    </div>
                    <span className="text-[9.5px] font-medium text-[#5A5E5B] mt-1">One-time payment</span>
                  </div>
                  <button 
                    onClick={() => requestParentConsent({ flow: 'clarity-session-razorpay', targetUrl: 'https://pages.razorpay.com/setupcall', newTab: true, label: 'Give Consent & Book for ₹1' })} 
                    className="pill-btn-ink px-5 sm:px-6 py-3.5 rounded-full font-bold text-[13px] whitespace-nowrap shrink-0 flex items-center justify-center gap-1.5 active:scale-95"
                  >
                    Book for ₹1 <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-3.5 text-[10px] font-bold text-[#5A5E5B] flex items-center gap-1">
                  <span>🔒 256-bit Secure Razorpay Checkout</span>
                </div>
              </div>

            </div>
          </div>

          {/* Step 2: 30-Day Growth Challenge — Warm Sand Bento */}
          <div className="rounded-[30px] bento-sand border mb-8 shadow-[0_14px_40px_rgba(29,30,28,0.05)] p-6 md:p-8 transition-shadow hover:shadow-[0_18px_48px_rgba(29,30,28,0.08)]">
            <div className="text-center mb-6">
              <div className="text-[10px] font-black text-[#B45309] uppercase tracking-widest mb-1.5">STEP 2 • BUILD THE FOUNDATION</div>
              <h2 className="font-display text-[24px] md:text-[28px] font-black text-[#1D1E1C] mb-2 tracking-tight">30-Day Growth Challenge</h2>
              <p className="text-[13.5px] md:text-[14px] font-medium text-[#4B504C] max-w-lg mx-auto leading-relaxed">
                An intensive 30-day program where your child learns 6 core life skills under the direct guidance of a dedicated mentor.
              </p>
            </div>
            
            <div className="flex flex-col md:flex-row items-stretch justify-between gap-6">
              <div className="w-full md:w-3/5 text-left bg-white/85 rounded-2xl p-6 border border-[#E3D6AD] flex flex-col justify-center shadow-sm">
                <div className="text-[10px] font-black uppercase tracking-widest text-[#B45309] mb-3.5">CORE CURRICULUM HIGHLIGHTS</div>
                <ul className="space-y-3.5">
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 mt-0.5 rounded-full bg-[#1CC84C] flex items-center justify-center shrink-0"><Check className="w-3 h-3 text-white" strokeWidth={3} /></div>
                    <span className="text-[13px] font-bold text-[#1D1E1C] leading-tight">Master 6 Essential Skills (Finance, Communication, AI & Strategy)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 mt-0.5 rounded-full bg-[#1CC84C] flex items-center justify-center shrink-0"><Check className="w-3 h-3 text-white" strokeWidth={3} /></div>
                    <span className="text-[13px] font-bold text-[#1D1E1C] leading-tight">Daily structured assignments with personalized tracking</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <div className="w-5 h-5 mt-0.5 rounded-full bg-[#1CC84C] flex items-center justify-center shrink-0"><Check className="w-3 h-3 text-white" strokeWidth={3} /></div>
                    <span className="text-[13px] font-bold text-[#1D1E1C] leading-tight">Weekly 1-on-1 mentor performance review calls</span>
                  </li>
                </ul>
              </div>
              
              <div className="w-full md:w-2/5 flex flex-col items-center justify-center bg-white rounded-2xl p-6 border border-[#E3D6AD] shadow-sm relative overflow-hidden">
                <div className="relative flex flex-col items-center z-10 text-center">
                  <div className="w-12 h-12 rounded-2xl bento-sand border flex items-center justify-center mb-3 shadow-sm">
                    <Lock className="w-5 h-5 text-[#B45309]" />
                  </div>
                  <div className="text-[12px] font-black text-[#B45309] uppercase tracking-widest mb-1">
                    Invite Only
                  </div>
                  <div className="text-[11.5px] font-medium text-[#5A5E5B] mb-4 max-w-[190px]">
                    Pricing unlocked directly after your Setup Call
                  </div>
                  <button
                    onClick={onRequestInvite}
                    onMouseEnter={() => import('../components/ui/ApplicationModal')}
                    onTouchStart={() => import('../components/ui/ApplicationModal')}
                    className="pill-btn-ink px-6 py-2.5 rounded-full font-bold text-[13px] w-full max-w-[180px] active:scale-95"
                  >
                    Request Invite
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3: Choose Monthly Plan — White Squared Table with Periwinkle & Seafoam Mint Columns */}
          <div className="rounded-[30px] md:rounded-[34px] bg-white border border-[#1D1E1C]/10 shadow-[0_18px_50px_rgba(29,30,28,0.06)] overflow-hidden">
            <div className="text-center pt-8 md:pt-10 pb-6 border-b border-[#1D1E1C]/8 px-4">
              <div className="text-[10px] font-black text-[#138F36] uppercase tracking-widest mb-2">STEP 3 • CHOOSE MONTHLY PLAN</div>
              <h2 className="font-display text-[22px] md:text-[28px] font-black text-[#1D1E1C] mb-1">Long-Term Mentorship</h2>
              <p className="text-[13.5px] font-medium text-[#5A5E5B] max-w-lg mx-auto">
                Continue your trajectory with monthly 1-on-1 mentorship after completing the 30-Day Growth Challenge.
              </p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="w-[40%] sm:w-[38%] p-3 sm:p-5 md:p-6 font-black text-[9.5px] sm:text-[11px] md:text-[12px] text-[#6C726E] uppercase tracking-wider sm:tracking-widest border-b border-r border-[#1D1E1C]/8 align-bottom">
                      Features
                    </th>
                    
                    {/* Elite Column Header (Soft Periwinkle) */}
                    <th className="w-[30%] sm:w-[31%] p-3 sm:p-5 md:p-6 text-center border-b border-r border-[#1D1E1C]/8 bg-[#E8ECFA]/60 align-bottom">
                      <div className="flex flex-col items-center">
                        <span className="text-[7.5px] sm:text-[9px] font-black uppercase tracking-wider sm:tracking-widest text-[#3B5BDB] mb-1">
                          FOUNDATION
                        </span>
                        <div className="font-display text-[16px] sm:text-[19px] md:text-[21px] font-black text-[#1D1E1C] mb-2">
                          Elite
                        </div>
                        <div className="inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white border border-[#CCD4F3] text-[#4B504C] shadow-sm">
                          <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                          <span className="text-[8.5px] sm:text-[10px] font-bold uppercase tracking-wider">Locked</span>
                        </div>
                      </div>
                    </th>

                    {/* Pro Column Header (Seafoam Mint + Solid Vivid Yellow Differentiation Banner) */}
                    <th className="w-[30%] sm:w-[31%] p-0 text-center border-b border-[#B4E0D8] pro-column-highlight relative align-bottom">
                      {/* Top Radiant Solid Amber Banner */}
                      <div className="absolute top-0 left-0 right-0 bg-[#FBBF24] text-[7.5px] sm:text-[9.5px] font-black text-[#1D1E1C] uppercase tracking-wider sm:tracking-widest py-1 sm:py-1.5 shadow-sm whitespace-nowrap px-1">
                        PRO • ALL-INCLUSIVE
                      </div>
                      <div className="pt-8 sm:pt-9 pb-3 sm:pb-6 px-2 sm:px-5 md:px-6 flex flex-col items-center">
                        <span className="text-[7.5px] sm:text-[9px] font-black uppercase tracking-wider sm:tracking-widest text-[#138F36] mb-1">
                          BEST VALUE
                        </span>
                        <div className="font-display text-[16px] sm:text-[19px] md:text-[21px] font-black text-[#1D1E1C] mb-2">
                          Pro
                        </div>
                        <div className="inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#F7FAD4] border border-[#C7EA56] text-[#1D1E1C] shadow-sm">
                          <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#138F36]" />
                          <span className="text-[8.5px] sm:text-[10px] font-bold uppercase tracking-wider">Locked</span>
                        </div>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="text-[11.5px] sm:text-[13px] font-semibold text-[#4B504C] divide-y divide-[#1D1E1C]/8">
                  
                  {/* Category Divider 1 */}
                  <tr className="bg-[#F6FBFA]">
                    <td colSpan={3} className="px-3.5 sm:px-6 py-2.5 text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider text-[#5A5E5B]">
                      Core Mentorship Features
                    </td>
                  </tr>

                  {[
                    { name: 'Custom daily study plan', elite: true, pro: true },
                    { name: 'Weekly 1-on-1 mentor calls', elite: true, pro: true },
                    { name: 'Mental wellness tracking', elite: true, pro: true },
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td className="p-3 sm:p-4 md:px-6 border-r border-[#1D1E1C]/8 text-[#1D1E1C] font-bold">{row.name}</td>
                      <td className="p-3 sm:p-4 border-r border-[#1D1E1C]/8 text-center">
                        <div className="w-5 h-5 rounded-full bg-[#E8ECFA] border border-[#CCD4F3] flex items-center justify-center mx-auto text-[#3B5BDB]">
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </div>
                      </td>
                      <td className="p-3 sm:p-4 text-center pro-column-highlight border-l border-[#B4E0D8]">
                        <div className="w-5 h-5 rounded-full bg-[#1CC84C] flex items-center justify-center mx-auto text-white shadow-sm">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </div>
                      </td>
                    </tr>
                  ))}

                  <tr>
                    <td className="p-3 sm:p-4 md:px-6 border-r border-[#1D1E1C]/8 text-[#1D1E1C] font-bold">Parent progress reports</td>
                    <td className="p-3 sm:p-4 border-r border-[#1D1E1C]/8 text-center text-[#4B504C] font-bold">Monthly</td>
                    <td className="p-3 sm:p-4 text-center text-[#138F36] font-black pro-column-highlight border-l border-[#B4E0D8]">Bi-weekly</td>
                  </tr>

                  {[
                    'Priority counselor access',
                    "VIP 'Explore' Discounts",
                  ].map((name, idx) => (
                    <tr key={idx}>
                      <td className="p-3 sm:p-4 md:px-6 border-r border-[#1D1E1C]/8 text-[#1D1E1C] font-bold">{name}</td>
                      <td className="p-3 sm:p-4 border-r border-[#1D1E1C]/8 text-center text-gray-300 font-semibold">—</td>
                      <td className="p-3 sm:p-4 text-center pro-column-highlight border-l border-[#B4E0D8]">
                        <div className="w-5 h-5 rounded-full bg-[#1CC84C] flex items-center justify-center mx-auto text-white shadow-sm">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </div>
                      </td>
                    </tr>
                  ))}
                  
                  {/* Category Divider 2 */}
                  <tr className="bg-[#F7FAD4]/70">
                    <td colSpan={3} className="px-3.5 sm:px-6 py-2.5 text-[9.5px] sm:text-[10px] font-black uppercase tracking-wider text-[#138F36]">
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 fill-[#1CC84C] text-[#1CC84C] shrink-0" />
                        <span>The 6 Real-World Life Skills (Pro Exclusive)</span>
                      </div>
                    </td>
                  </tr>

                  {[
                    'Communication & Public Speaking',
                    'Financial Literacy',
                    'Critical Thinking',
                    'Digital Literacy',
                    'Emotional Intelligence',
                    'Entrepreneurship & Leadership',
                  ].map((skillName, idx) => (
                    <tr key={idx}>
                      <td className="p-3 sm:p-4 md:px-6 border-r border-[#1D1E1C]/8 text-[#1D1E1C] font-bold">{skillName}</td>
                      <td className="p-3 sm:p-4 border-r border-[#1D1E1C]/8 text-center text-gray-300 font-semibold">—</td>
                      <td className="p-3 sm:p-4 text-center pro-column-highlight border-l border-[#B4E0D8]">
                        <div className="w-5 h-5 rounded-full bg-[#1CC84C] flex items-center justify-center mx-auto text-white shadow-sm">
                          <Check className="w-3 h-3" strokeWidth={3} />
                        </div>
                      </td>
                    </tr>
                  ))}
                  
                </tbody>
                <tfoot>
                  <tr className="border-t border-[#1D1E1C]/8">
                    <td className="p-3 sm:p-4 md:px-6 border-r border-[#1D1E1C]/8 text-[10px] sm:text-[11px] font-bold text-[#6C726E]">Enrollment</td>
                    <td className="p-2.5 sm:p-5 border-r border-[#1D1E1C]/8 text-center">
                      <button disabled className="bg-[#E8ECFA]/60 text-[#5A5E5B] px-2 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-[10px] sm:text-[12px] border border-[#CCD4F3] cursor-not-allowed w-full flex justify-center items-center gap-1.5 shadow-sm">
                        <Lock className="w-3 h-3 shrink-0" /> <span className="hidden sm:inline">Unlocks Post-Challenge</span><span className="sm:hidden">Unlocks Soon</span>
                      </button>
                    </td>
                    <td className="p-2.5 sm:p-5 text-center pro-column-highlight border-l border-[#B4E0D8]">
                      <button disabled className="bg-[#F7FAD4] text-[#1D1E1C] px-2 sm:px-5 py-2 sm:py-2.5 rounded-full font-bold text-[10px] sm:text-[12px] border border-[#C7EA56] cursor-not-allowed w-full flex justify-center items-center gap-1.5 shadow-sm">
                        <Lock className="w-3 h-3 text-[#138F36] shrink-0" /> <span className="hidden sm:inline">Unlocks Post-Challenge</span><span className="sm:hidden">Unlocks Soon</span>
                      </button>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            
            {/* Trust Reassurance Strip */}
            <div className="p-4 md:p-5 bg-[#F6FBFA] border-t border-[#1D1E1C]/8 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-[11.5px] md:text-[12.5px] font-bold text-[#4B504C]">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#1CC84C]" strokeWidth={3} />
                <span>No Lock-ins • Cancel Anytime</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#1CC84C]" strokeWidth={3} />
                <span>1-on-1 Dedicated Mentors Only</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#1CC84C]" strokeWidth={3} />
                <span>Weekly Parent Reports Included</span>
              </div>
            </div>

          </div>

        </div>
        <FAQ />
      </main>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
