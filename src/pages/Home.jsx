import React, { useRef, useEffect } from 'react';
import { ChevronRight, Check, Building2, MonitorPlay, Zap, Cpu, MessageSquare, TrendingUp, Lightbulb, BookOpen, Target, Calendar, FileText, Video, Star, Heart, Shield, Users, GraduationCap, ArrowRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import usePageMeta from '../utils/usePageMeta';
import { requestParentConsent } from '../utils/parentConsent';
const Footer = React.lazy(() => import('../components/layout/Footer'));

export default function Home({ openModal }) {
  usePageMeta({
    title: 'Growtopper Mentors | 1-on-1 Mentorship & Student Growth Platform',
    description: "India's most structured mentor-led platform for school students (Grades 6–12). Master 6 real-world skills with 1-on-1 mentorship and habit accountability.",
    canonicalPath: '/',
    ogImage: '/og-home.png?v=3'
  });

  const navigate = useNavigate();
  const tableContainerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && window.innerWidth < 768) {
        
        setTimeout(() => {
          const container = tableContainerRef.current;
          if (!container) return;

          const start = container.scrollLeft;
          const target = 200; // scroll amount
          const duration = 2500; 
          const startTime = performance.now();

          const easeOutQuad = (t) => t * (2 - t);

          function animateScroll(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeProgress = easeOutQuad(progress);
            container.scrollLeft = start + (target - start) * easeProgress;

            if (progress < 1) {
              requestAnimationFrame(animateScroll);
            }
          }

          requestAnimationFrame(animateScroll);
        }, 500); 

        observer.disconnect(); 
      }
    }, { threshold: 0.5 }); 

    if (tableContainerRef.current) {
      observer.observe(tableContainerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    { name: "Personalized Study Plans", offline: false, online: false, growtopper: true },
    { name: "1-on-1 Dedicated Mentor", offline: false, online: false, growtopper: true },
    { name: "Daily Accountability", offline: false, online: false, growtopper: true },
    { name: "Mental Wellness Support", offline: false, online: false, growtopper: true },
    { name: "Parent Weekly Reports", offline: false, online: true, growtopper: true },
    { name: "Doubt Clearing", offline: true, online: true, growtopper: true },
  ];

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#1D1E1C] font-sans flex flex-col">
      <Navbar onRequestInvite={openModal} />
      <main className="flex-1 w-full flex flex-col">
      {/* Hero Section (Full Viewport Mobile Presence + Balanced Desktop Layout) */}
      <section className="px-4 sm:px-6 w-full flex flex-col items-center justify-evenly md:justify-center min-h-[100dvh] pt-[80px] md:pt-24 pb-6 md:pb-8 max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-3 md:mb-6 w-full md:mt-auto">
          
          {/* Top Pill Callout */}
          <div className="hero-pill-badge px-4 py-1.5 inline-flex items-center gap-2 mb-3.5 md:mb-5 mx-auto select-none">
            <span className="hero-pill-dot w-2 h-2 rounded-full animate-pulse"></span>
            <span className="hero-pill-text text-[10.5px] sm:text-[11px] font-black tracking-[0.18em] uppercase">
              Grades 6–12 • Invite Only
            </span>
          </div>

          <h1 className="font-display text-[27px] min-[390px]:text-[30px] sm:text-[35px] md:text-[42px] lg:text-[46px] font-black text-[#1D1E1C] leading-[1.15] tracking-tight mb-2.5 md:mb-3 text-balance pb-1">
            Mentor for Everything.<br/>
            Get a mentor for <span className="whitespace-nowrap brand-shimmer-hero font-black">10X growth.</span>
          </h1>
          <p className="text-[13.5px] sm:text-[15px] text-[#4B504C] font-medium leading-relaxed mt-1.5 md:mt-2">
            Not a Coaching Class. Not an App.<br/>
            India's First Mentor-Led Student Growth Platform.
          </p>
        </div>

        {/* Hero Action Box — Full Mobile Width & Clean Proportion */}
        <div className="relative w-full max-w-[420px] md:max-w-[330px] mx-auto mt-2 md:mt-0 md:mb-auto flex flex-col">
          {/* Top Floating Pill */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F7FAD4] text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full z-20 shadow-sm border-[1.5px] border-[#C7EA56] flex items-center gap-2 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1CC84C] animate-pulse"></span>
            <span>START HERE</span>
          </div>

          {/* Crisp Squared Bento Shell */}
          <div className="flex flex-col rounded-[30px] bg-white border border-[#1D1E1C]/10 shadow-[0_20px_55px_-12px_rgba(29,30,28,0.12),0_0_40px_rgba(167,243,231,0.35)] overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_25px_60px_-12px_rgba(29,30,28,0.15)]">
            
            {/* Upper Snow Canvas with Playful Floating Mini Bento Tiles */}
            <div className="bg-gradient-to-b from-[#F4FCFA] to-white px-6 pt-9 pb-6 sm:pt-10 sm:pb-6 relative flex flex-col items-center justify-center overflow-hidden">
              {/* Floating Pastel Educational Chips (subtle left & right framing) */}
              <div className="absolute left-4 top-6 px-2.5 py-1 rounded-lg bg-[#E8ECFA] border border-[#CCD4F3] text-[#1D1E1C] text-[9.5px] font-black shadow-sm -rotate-6 flex items-center gap-1 pointer-events-none">
                <Cpu className="w-2.5 h-2.5 text-[#4E14F9]" /> AI SWOT
              </div>
              <div className="absolute right-4 top-7 px-2.5 py-1 rounded-lg bg-[#F2EAD0] border border-[#E3D6AD] text-[#1D1E1C] text-[9.5px] font-black shadow-sm rotate-6 flex items-center gap-1 pointer-events-none">
                <TrendingUp className="w-2.5 h-2.5 text-[#D97706]" /> Roadmap
              </div>
              <div className="absolute left-5 bottom-3 px-2.5 py-0.5 rounded-md bg-[#F3DCE7] border border-[#E4C0D1] text-[#1D1E1C] text-[9px] font-bold shadow-sm rotate-3 pointer-events-none">
                6 Skills
              </div>
              <div className="absolute right-5 bottom-3 px-2.5 py-0.5 rounded-md bg-[#D6F8F3] border border-[#ACECE2] text-[#138F36] text-[9px] font-bold shadow-sm -rotate-3 pointer-events-none">
                30 min
              </div>

              {/* 1on1 Hero Typography */}
              <div className="brand-hero-1on1 font-black text-[62px] md:text-[56px] leading-none tracking-tighter my-2 md:my-3 flex items-center justify-center relative z-10 select-none">
                1<span className="text-[40px] md:text-[36px] mx-0.5 font-extrabold opacity-85">on</span>1
              </div>
            </div>

            {/* Lower Seafoam Mint Panel + Matte Charcoal Ink Pill CTA */}
            <div className="bg-[#DBF4F1] border-t border-[#B4E0D8] px-6 py-5 sm:py-6 flex flex-col items-center text-center shrink-0">
              <div className="font-display uppercase text-[11px] font-black text-[#1D1E1C] tracking-widest mb-1.5">
                PARENT & STUDENT CALL
              </div>
              <p className="text-[12.5px] text-[#4B504C] font-medium mb-4">
                Includes our 30-min student diagnostic test.
              </p>

              <button 
                onClick={() => requestParentConsent({ flow: 'clarity-session-razorpay', targetUrl: 'https://pages.razorpay.com/setupcall', newTab: true, label: 'Give Consent & Book for ₹1' })}
                className="w-full pill-btn-ink font-bold text-[15px] md:text-[14px] py-3.5 md:py-3.5 rounded-full flex items-center justify-center gap-2 active:scale-95"
              >
                Book for ₹1 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20 pt-10 max-w-4xl mx-auto w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bento-lavender border text-[#1D1E1C] text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm">
            THE GROWTOPPER ADVANTAGE
          </div>
          <h2 className="font-display text-[28px] md:text-[38px] font-black text-[#1D1E1C] leading-[1.15] tracking-tight mb-3 text-balance">
            Not a Coaching Class.<br/>Not just an App.
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#5A5E5B] font-medium">
            See why parents are making the switch.
          </p>
        </div>

        {/* Comparison Table — Crisp Squared Bento Card */}
        <div className="rounded-[28px] md:rounded-[34px] bg-white border border-[#1D1E1C]/10 shadow-[0_18px_50px_rgba(29,30,28,0.06)] overflow-hidden">
          <div className="overflow-x-auto" ref={tableContainerRef}>
            <table className="w-full text-left border-collapse table-fixed sm:table-auto">
              <thead>
                <tr>
                  <th className="p-2.5 sm:p-5 md:p-6 w-[40%] sm:w-[37%] align-bottom">
                    <span className="text-[9.5px] sm:text-[10.5px] md:text-[11px] font-black text-[#6C726E] uppercase tracking-wider sm:tracking-widest">
                      CORE FEATURE
                    </span>
                  </th>
                  <th className="p-2 sm:p-5 md:p-6 w-[19%] sm:w-[21%] text-center align-bottom border-l border-[#1D1E1C]/8">
                    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#F2EAD0]/60 border border-[#E3D6AD] flex items-center justify-center text-[#5A5E5B] shadow-sm">
                        <Building2 className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 text-[#5A5E5B]" strokeWidth={1.75} />
                      </div>
                      <span className="text-[10px] sm:text-[11.5px] md:text-[12px] font-bold text-[#4B504C] leading-tight">Offline<br/>Coaching</span>
                    </div>
                  </th>
                  <th className="p-2 sm:p-5 md:p-6 w-[19%] sm:w-[21%] text-center align-bottom border-l border-[#1D1E1C]/8">
                    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                      <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#E8ECFA]/80 border border-[#CCD4F3] flex items-center justify-center text-[#5A5E5B] shadow-sm">
                        <MonitorPlay className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 text-[#5A5E5B]" strokeWidth={1.75} />
                      </div>
                      <span className="text-[10px] sm:text-[11.5px] md:text-[12px] font-bold text-[#4B504C] leading-tight">Online<br/>Apps</span>
                    </div>
                  </th>
                  <th className="p-2 sm:p-5 md:p-6 w-[22%] sm:w-[21%] text-center align-bottom border-l border-[#B4E0D8] growtopper-column-highlight relative">
                    {/* Radiant Top Emerald Accent Bar */}
                    <div className="absolute top-0 inset-x-0 h-1.5 bg-[#1CC84C]"></div>
                    
                    <div className="flex flex-col items-center gap-1.5 sm:gap-2 pt-1">
                      <span className="badge-all-in-one inline-flex items-center whitespace-nowrap shrink-0 px-1.5 sm:px-2.5 py-0.5 rounded-full text-[7.5px] sm:text-[9.5px] font-black tracking-wider uppercase bg-[#F7FAD4] text-[#1D1E1C] border border-[#C7EA56] shadow-sm select-none">
                        ALL-IN-ONE
                      </span>
                      <div className="w-7 h-7 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-xl sm:rounded-2xl bg-[#1CC84C] flex items-center justify-center text-white shadow-[0_6px_16px_rgba(28,200,76,0.35)]">
                        <Zap className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 md:w-5 md:h-5 fill-current" />
                      </div>
                      <span className="font-display text-[11px] sm:text-[13px] md:text-[14px] font-black text-[#138F36] tracking-tight">Growtopper</span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1D1E1C]/8">
                {features.map((feature, i) => (
                  <tr key={i} className="hover:bg-[#F6FBFA] transition-colors group/row">
                    <td className="p-2.5 sm:p-4 md:px-6 md:py-4.5">
                      <span className="text-[11.5px] sm:text-[13px] md:text-[14.5px] font-bold text-[#1D1E1C] tracking-tight leading-snug block">{feature.name}</span>
                    </td>
                    <td className="p-2 sm:p-4 md:px-5 md:py-4.5 text-center border-l border-[#1D1E1C]/8">
                      {feature.offline ? (
                        <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto text-[#5A5E5B]">
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </div>
                      ) : (
                        <span className="text-gray-300 font-semibold text-[14px] sm:text-[15px]">—</span>
                      )}
                    </td>
                    <td className="p-2 sm:p-4 md:px-5 md:py-4.5 text-center border-l border-[#1D1E1C]/8">
                      {feature.online ? (
                        <div className="w-5 h-5 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto text-[#5A5E5B]">
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </div>
                      ) : (
                        <span className="text-gray-300 font-semibold text-[14px] sm:text-[15px]">—</span>
                      )}
                    </td>
                    <td className="p-2 sm:p-4 md:px-5 md:py-4.5 text-center border-l border-[#B4E0D8] growtopper-column-highlight transition-all">
                      <div className="w-6 h-6 rounded-full bg-[#1CC84C] flex items-center justify-center mx-auto shadow-[0_3px_10px_rgba(28,200,76,0.35)]">
                        <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How it Works / Roadmap Section */}
      <section className="px-4 sm:px-6 lg:px-8 pb-28 max-w-[1000px] mx-auto w-full">
        {/* Headings */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bento-lemon border text-[#1D1E1C] text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm">
            HOW IT WORKS
          </div>
          <h2 className="font-display text-[28px] md:text-[40px] font-black text-[#1D1E1C] leading-[1.2] tracking-tight mb-3 text-balance pb-1">
            A Simple 3-Step Journey<br/>to <span className="text-shimmer-premium font-black">10X Growth.</span>
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#5A5E5B] font-medium max-w-xl mx-auto leading-relaxed">
            From clarity to execution to long-term success — everything your child needs, guided by the right mentor.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative">
          <div className="absolute left-[19px] md:left-[49px] top-4 bottom-0 w-[2px] border-l-2 border-dashed border-[#1CC84C]/30"></div>

          <div className="space-y-12 md:space-y-16">

            {/* STEP 1 */}
            <div className="relative flex flex-col md:flex-row gap-5 md:gap-10">
              {/* Left Column (Timeline) */}
              <div className="flex flex-row md:flex-col items-center md:items-center gap-4 md:gap-0 w-full md:w-[100px] shrink-0 z-10 relative">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#1CC84C] text-white flex items-center justify-center font-display font-black text-[18px] md:text-[20px] shadow-[0_8px_18px_rgba(28,200,76,0.35)] border-2 border-white relative z-20">
                  1
                </div>
                <div className="md:mt-3 md:text-center bg-white/95 rounded-xl px-2.5 py-1.5 border border-[#1D1E1C]/8 relative z-20 shadow-sm">
                  <div className="text-[9px] font-black text-[#138F36] uppercase tracking-widest mb-0.5">STEP 1</div>
                  <div className="text-[14px] md:text-[15px] font-bold text-[#1D1E1C] leading-tight mb-0.5">Get Clarity</div>
                  <div className="text-[11px] font-medium text-[#5A5E5B] leading-snug">Know where{' '}<br className="hidden md:block"/>you stand</div>
                </div>
              </div>

              {/* Right Column (Card) */}
              <div className="flex-1 w-full">
                <div className="rounded-[28px] bg-white border border-[#1D1E1C]/10 shadow-[0_14px_40px_rgba(29,30,28,0.05)] p-6 md:p-8 relative overflow-hidden">
                  
                  <div className="inline-block px-3 py-1 rounded-full bento-lavender border text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest mb-4">
                    CLARITY SESSION
                  </div>
                  
                  <h3 className="font-display text-[22px] md:text-[26px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3 max-w-sm">
                    Understand your child holistically.
                  </h3>
                  <p className="text-[13px] md:text-[14px] text-[#4B504C] font-medium mb-6 max-w-sm leading-relaxed">
                    A deep-dive session to identify strengths, weaknesses and opportunities across academic and non-academic areas.
                  </p>

                  {/* 2 Squared Pastel Bento Tiles */}
                  <div className="flex flex-col sm:flex-row gap-3.5 max-w-[490px]">
                    <div className="flex-1 bento-mint rounded-2xl p-4 border shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-xl bg-white border border-[#B4E0D8] flex items-center justify-center shadow-sm">
                          <FileText className="w-4 h-4 text-[#138F36]" strokeWidth={2.25} />
                        </div>
                        <h4 className="font-bold text-[12.5px] text-[#1D1E1C]">30 min AI SWOT Test</h4>
                      </div>
                      <p className="text-[11.5px] text-[#4B504C] font-medium leading-relaxed">Data-driven insights on strengths, weaknesses, interests and personality.</p>
                    </div>

                    <div className="flex-1 bento-lavender rounded-2xl p-4 border shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-8 rounded-xl bg-white border border-[#CCD4F3] flex items-center justify-center shadow-sm">
                          <Video className="w-4 h-4 text-[#3B5BDB]" strokeWidth={2.25} />
                        </div>
                        <h4 className="font-bold text-[12.5px] text-[#1D1E1C]">30 min 1:1 Mentor Call</h4>
                      </div>
                      <p className="text-[11.5px] text-[#4B504C] font-medium leading-relaxed">Personalized discussion with a mentor to decode the results and set direction.</p>
                    </div>
                  </div>

                  {/* SWOT Mockup graphic */}
                  <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 w-[205px] bg-[#FAFDFC] rounded-2xl shadow-[0_14px_30px_rgba(29,30,28,0.07)] border border-[#B4E0D8] p-4 rotate-2">
                    <h4 className="font-bold text-[12px] text-[#1D1E1C] mb-3 border-b border-[#1D1E1C]/10 pb-2">SWOT Report</h4>
                    <ul className="space-y-3">
                      {[
                        { label: 'Strengths', color: 'bg-[#22C55E]' },
                        { label: 'Weaknesses', color: 'bg-[#F87171]' },
                        { label: 'Opportunities', color: 'bg-[#5B10FF]' },
                        { label: 'Growth Areas', color: 'bg-[#FBBF24]' }
                      ].map(s => (
                        <li key={s.label} className="flex items-center gap-2.5">
                          <div className={`w-2.5 h-2.5 rounded-full ${s.color}`}></div>
                          <span className="text-[11px] font-bold text-[#1D1E1C]">{s.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 2 */}
            <div className="relative flex flex-col md:flex-row gap-5 md:gap-10">
              <div className="flex flex-row md:flex-col items-center md:items-center gap-4 md:gap-0 w-full md:w-[100px] shrink-0 z-10 relative">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#242422] text-white flex items-center justify-center font-display font-black text-[18px] md:text-[20px] shadow-[0_8px_18px_rgba(29,30,28,0.25)] border-2 border-white relative z-20">
                  2
                </div>
                <div className="md:mt-3 md:text-center bg-white/95 rounded-xl px-2.5 py-1.5 border border-[#1D1E1C]/8 relative z-20 shadow-sm">
                  <div className="text-[9px] font-black text-[#138F36] uppercase tracking-widest mb-0.5">STEP 2</div>
                  <div className="text-[14px] md:text-[15px] font-bold text-[#1D1E1C] leading-tight mb-0.5">Take Action</div>
                  <div className="text-[11px] font-medium text-[#5A5E5B] leading-snug">Turn insights{' '}<br className="hidden md:block"/>into progress</div>
                </div>
              </div>

              <div className="flex-1 w-full">
                <div className="rounded-[28px] bg-white border border-[#1D1E1C]/10 shadow-[0_14px_40px_rgba(29,30,28,0.05)] p-6 md:p-8 relative overflow-hidden">
                  
                  <div className="inline-block px-3 py-1 rounded-full bento-sand border text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest mb-4">
                    30 DAYS GROWTH CHALLENGE
                  </div>
                  
                  <h3 className="font-display text-[22px] md:text-[26px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3 max-w-sm">
                    Build real skills.<br/>Create real progress.
                  </h3>
                  <p className="text-[13px] md:text-[14px] text-[#4B504C] font-medium mb-6 max-w-md leading-relaxed">
                    A structured 30-day program where one mentor trains your child on 6 essential skills to build confidence, discipline and future-ready abilities.
                  </p>

                  {/* 6 Squared Pastel Bento Tiles (Screen 2 tribute!) */}
                  <div>
                    <div className="text-[9.5px] font-black text-[#138F36] uppercase tracking-widest mb-3">6 SKILLS FOR A BRIGHTER YOU</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-w-[520px]">
                      {[
                        { title: 'Tech & AI', sub: 'Be future ready', icon: Cpu, box: 'bento-lavender', iconTint: 'text-[#4E14F9]' },
                        { title: 'Communication', sub: 'Speak. Express. Lead.', icon: MessageSquare, box: 'bento-mint', iconTint: 'text-[#138F36]' },
                        { title: 'Finance', sub: 'Build money smarts', icon: TrendingUp, box: 'bento-sand', iconTint: 'text-[#B45309]' },
                        { title: 'Business', sub: 'Think. Create. Solve.', icon: Lightbulb, box: 'bento-rose', iconTint: 'text-[#BE185D]' },
                        { title: 'Academic', sub: 'Stronger fundamentals', icon: BookOpen, box: 'bento-aqua', iconTint: 'text-[#0D9488]' },
                        { title: 'Personal Growth', sub: 'Discipline & Focus', icon: Target, box: 'bento-lemon', iconTint: 'text-[#15803D]' }
                      ].map((skill, i) => (
                        <div key={i} className={`${skill.box} border rounded-2xl p-3 flex flex-col items-start text-left shadow-sm transition-transform hover:-translate-y-0.5`}>
                          <div className={`w-8 h-8 rounded-xl bg-white border border-black/5 flex items-center justify-center mb-2 shadow-sm ${skill.iconTint}`}>
                            <skill.icon className="w-4 h-4" strokeWidth={2.5} />
                          </div>
                          <h4 className="font-bold text-[12px] text-[#1D1E1C] leading-tight mb-0.5">{skill.title}</h4>
                          <p className="text-[10px] text-[#4B504C] font-medium leading-tight">{skill.sub}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Calendar Mockup */}
                  <div className="hidden lg:block absolute right-6 top-1/2 -translate-y-1/2 w-[210px] bg-[#FAFDFC] rounded-2xl shadow-[0_14px_30px_rgba(29,30,28,0.07)] border border-[#E3D6AD] p-4 -rotate-2">
                    <div className="flex items-center gap-2 mb-3 border-b border-[#1D1E1C]/10 pb-2">
                      <Calendar className="w-3.5 h-3.5 text-[#138F36]" strokeWidth={2.5} />
                      <span className="font-bold text-[12px] text-[#1D1E1C]">30-Day Challenge</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {Array(15).fill(0).map((_, i) => (
                        <div key={i} className={`w-6 h-6 rounded-lg flex items-center justify-center ${[0,1,2,3,6].includes(i) ? 'bg-[#1CC84C] shadow-sm' : 'bg-[#E8ECFA]'}`}>
                          {[0,1,2,3,6].includes(i) && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* STEP 3 */}
            <div className="relative flex flex-col md:flex-row gap-5 md:gap-10">
              <div className="flex flex-row md:flex-col items-center md:items-center gap-4 md:gap-0 w-full md:w-[100px] shrink-0 z-10 relative">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#1CC84C] text-white flex items-center justify-center font-display font-black text-[18px] md:text-[20px] shadow-[0_8px_18px_rgba(28,200,76,0.35)] border-2 border-white relative z-20">
                  3
                </div>
                <div className="md:mt-3 md:text-center bg-white/95 rounded-xl px-2.5 py-1.5 border border-[#1D1E1C]/8 relative z-20 shadow-sm">
                  <div className="text-[9px] font-black text-[#138F36] uppercase tracking-widest mb-0.5">STEP 3</div>
                  <div className="text-[14px] md:text-[15px] font-bold text-[#1D1E1C] leading-tight mb-0.5">Stay Ahead</div>
                  <div className="text-[11px] font-medium text-[#5A5E5B] leading-snug">Continuous{' '}<br className="hidden md:block"/>growth</div>
                </div>
              </div>

              <div className="flex-1 w-full">
                <div className="rounded-[28px] bg-white border border-[#1D1E1C]/10 shadow-[0_14px_40px_rgba(29,30,28,0.05)] p-6 md:p-8">
                  
                  <div className="inline-block px-3 py-1 rounded-full bento-rose border text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest mb-4">
                    LONG TERM MENTORSHIP
                  </div>
                  
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="lg:w-[40%]">
                      <h3 className="font-display text-[22px] md:text-[26px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3">
                        Keep growing,<br/>for what's next.
                      </h3>
                      <p className="text-[13px] md:text-[14px] text-[#4B504C] font-medium mb-5 leading-relaxed">
                        Continue the journey with monthly mentorship. Choose a plan that fits your goals — and keep building life-ready skills with expert guidance.
                      </p>
                    </div>

                    <div className="lg:w-[60%] flex flex-col sm:flex-row gap-3.5">
                      {/* Elite Plan — Soft Periwinkle Tile */}
                      <div className="flex-1 bento-lavender rounded-2xl p-5 border shadow-sm flex flex-col">
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="w-8 h-8 rounded-xl bg-white border border-[#CCD4F3] flex items-center justify-center text-[14px] shadow-sm">👑</div>
                          <div>
                            <h4 className="font-bold text-[14px] text-[#1D1E1C]">Elite Plan</h4>
                            <p className="text-[10.5px] text-[#5A5E5B] font-medium">Only Mentorship</p>
                          </div>
                        </div>
                        <ul className="space-y-2 mt-auto">
                          {['Monthly 1:1 Mentor Sessions', 'Personalized Guidance', 'Progress Review & Support', 'Parent Updates'].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-[11.5px] font-semibold text-[#1D1E1C]">
                              <div className="w-4 h-4 rounded-full bg-white border border-[#CCD4F3] text-[#3B5BDB] flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
                              </div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Pro Plan — Luminous Seafoam Mint Tile */}
                      <div className="flex-1 bento-mint rounded-2xl p-5 border-2 border-[#1CC84C]/60 shadow-md flex flex-col relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-[#F7FAD4] border-b border-l border-[#C7EA56] text-[#1D1E1C] text-[8.5px] font-black uppercase px-2.5 py-1 rounded-bl-xl">Most Popular</div>
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="w-8 h-8 rounded-xl bg-[#1CC84C] text-white flex items-center justify-center shadow-sm">
                            <Zap className="w-4 h-4 fill-current" />
                          </div>
                          <div>
                            <h4 className="font-bold text-[14px] text-[#1D1E1C]">Pro Plan</h4>
                            <p className="text-[10px] text-[#4B504C] font-semibold leading-tight mt-0.5 max-w-[130px]">Mentorship + 6 Skills + Academic</p>
                          </div>
                        </div>
                        <ul className="space-y-2 mt-auto">
                          {['Monthly 1:1 Mentor Sessions', '6 Skills Training (Continued)', 'Academic Growth Guidance', 'Progress Tracking', 'Parent Updates'].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-[11.5px] font-bold text-[#1D1E1C]">
                              <div className="w-4 h-4 rounded-full bg-[#1CC84C] text-white flex items-center justify-center shrink-0 mt-0.5">
                                <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
                              </div>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="px-4 sm:px-6 lg:px-8 pb-28 max-w-6xl mx-auto w-full">
        {/* Headings */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bento-mint border text-[#1D1E1C] text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm">
            TESTIMONIALS
          </div>
          <h2 className="font-display text-[32px] md:text-[44px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-4 text-balance">
            Real People. Real Stories.<br/><span className="brand-shimmer-hero font-black">Real Growth.</span>
          </h2>
          <p className="text-[14px] md:text-[16px] text-[#5A5E5B] font-medium max-w-2xl mx-auto leading-relaxed">
            From better habits to bigger dreams — hear from students and parents who are building a brighter future with Growtopper.
          </p>
        </div>

        {/* Squared Pastel Bento Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mb-16 max-w-4xl mx-auto">
          <div className="bento-lavender rounded-2xl border p-4 sm:p-5 flex items-center gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#CCD4F3] flex items-center justify-center text-[#4E14F9] shrink-0 shadow-sm">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
            </div>
            <div>
              <div className="font-display font-black text-[20px] text-[#1D1E1C] leading-none mb-1">500+</div>
              <div className="text-[11px] font-bold text-[#4B504C] leading-tight">Students Mentored</div>
            </div>
          </div>
          <div className="bento-sand rounded-2xl border p-4 sm:p-5 flex items-center gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#E3D6AD] flex items-center justify-center text-[#D97706] shrink-0 shadow-sm">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
            </div>
            <div>
              <div className="font-display font-black text-[20px] text-[#1D1E1C] leading-none mb-1">4.8/5</div>
              <div className="text-[11px] font-bold text-[#4B504C] leading-tight">Trusted by Parents</div>
            </div>
          </div>
          <div className="bento-mint rounded-2xl border p-4 sm:p-5 flex items-center gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#B4E0D8] flex items-center justify-center text-[#138F36] shrink-0 shadow-sm">
              <TrendingUp className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display font-black text-[20px] text-[#1D1E1C] leading-none mb-1">90%</div>
              <div className="text-[11px] font-bold text-[#4B504C] leading-tight">Improved Discipline</div>
            </div>
          </div>
          <div className="bento-rose rounded-2xl border p-4 sm:p-5 flex items-center gap-3.5 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#E4C0D1] flex items-center justify-center text-[#BE185D] shrink-0 shadow-sm">
              <BookOpen className="w-5 h-5" strokeWidth={2.5} />
            </div>
            <div>
              <div className="font-display font-black text-[20px] text-[#1D1E1C] leading-none mb-1">6-12</div>
              <div className="text-[11px] font-bold text-[#4B504C] leading-tight">Grades We Support</div>
            </div>
          </div>
        </div>

        {/* Featured Student Transformation Bento Showcase (Replaces legacy AI purple graphic) */}
        <div className="bg-white rounded-[28px] sm:rounded-[32px] border border-[#1D1E1C]/10 shadow-[0_14px_40px_rgba(29,30,28,0.05)] p-3.5 sm:p-5 md:p-6 mb-16 flex flex-col md:flex-row gap-5 sm:gap-6 md:gap-10 hover:shadow-[0_16px_45px_rgba(28,200,76,0.1)] transition-all">
          <div className="w-full md:w-1/2 rounded-[22px] sm:rounded-[24px] bg-gradient-to-br from-[#F4FCFA] via-[#FFFFFF] to-[#EEFAF7] border border-[#CBECE3] p-4 sm:p-6 flex flex-col justify-between relative overflow-hidden">
            {/* Top Student Header Row — Always aligned horizontally on mobile & desktop */}
            <div className="flex items-center justify-between gap-2.5 sm:gap-3 relative z-10">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#ECFDF5] border border-[#8AE3B2] overflow-hidden flex items-center justify-center shadow-sm shrink-0">
                  <img src="https://api.dicebear.com/9.x/notionists/svg?seed=Arshi&backgroundColor=transparent" alt="Arshi avatar" className="w-9 h-9 sm:w-10 sm:h-10 object-cover" loading="lazy" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-black text-[15.5px] sm:text-[17px] text-[#1D1E1C] leading-tight whitespace-nowrap truncate">Arshi Panda</div>
                  <div className="text-[11px] sm:text-[12px] font-bold text-[#4B504C] whitespace-nowrap truncate mt-0.5">Class 9 · Bhubaneswar</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl bg-white border border-[#CBECE3] shadow-sm shrink-0 whitespace-nowrap">
                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-md bg-[#1CC84C] flex items-center justify-center text-white shrink-0">
                  <Zap className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current" />
                </div>
                <span className="font-display font-black text-[11px] sm:text-[12px] text-[#1D1E1C] tracking-tight">growtopper</span>
              </div>
            </div>

            {/* Middle Custom Vector Growth Trajectory Curve */}
            <div className="my-4 sm:my-5 bg-white rounded-2xl border border-[#CBECE3] p-3.5 sm:p-4 shadow-sm relative z-10">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[9.5px] sm:text-[10.5px] font-black uppercase tracking-wider text-[#138F36] whitespace-nowrap">90-Day Consistency Curve</span>
                <span className="text-[10px] sm:text-[11px] font-black px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#15803D] whitespace-nowrap shrink-0">+42% Focus</span>
              </div>
              <svg viewBox="0 0 320 110" className="w-full h-auto overflow-visible" aria-hidden="true">
                <defs>
                  <linearGradient id="arshiCurveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1CC84C" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#1CC84C" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                <line x1="12" y1="92" x2="308" y2="92" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="4 4" />
                <line x1="12" y1="54" x2="308" y2="54" stroke="#E5E7EB" strokeWidth="1.5" strokeDasharray="4 4" />
                <path d="M 16 86 C 72 82, 108 64, 156 52 C 204 40, 250 22, 298 16 L 298 96 L 16 96 Z" fill="url(#arshiCurveFill)" />
                <path d="M 16 86 C 72 82, 108 64, 156 52 C 204 40, 250 22, 298 16" fill="none" stroke="#1CC84C" strokeWidth="4" strokeLinecap="round" />
                <circle cx="16" cy="86" r="4.5" fill="#1CC84C" />
                <circle cx="156" cy="52" r="4.5" fill="#1CC84C" />
                <circle cx="298" cy="16" r="7" fill="#1CC84C" stroke="#FFFFFF" strokeWidth="3" />
              </svg>
              <div className="grid grid-cols-3 gap-1 text-[9.5px] sm:text-[10px] font-bold text-[#6C726E] mt-1.5">
                <span className="text-left whitespace-nowrap">Wk 1 · Baseline</span>
                <span className="text-center whitespace-nowrap">Day 30 · Routine</span>
                <span className="text-right whitespace-nowrap">Day 90 · Peak</span>
              </div>
            </div>

            {/* Bottom Milestone Pastel Mini-Cards */}
            <div className="grid grid-cols-3 gap-2 sm:gap-2.5 relative z-10">
              <div className="rounded-xl bg-[#ECFDF5] border border-[#8AE3B2]/60 px-1.5 py-2.5 sm:p-2.5 text-center">
                <div className="font-display font-black text-[14px] sm:text-[16px] text-[#138F36] whitespace-nowrap">30 Days</div>
                <div className="text-[9.5px] sm:text-[10px] font-bold text-[#4B504C] whitespace-nowrap mt-0.5">Streak Built</div>
              </div>
              <div className="rounded-xl bg-[#FFF9EC] border border-[#F6E8CC] px-1.5 py-2.5 sm:p-2.5 text-center">
                <div className="font-display font-black text-[14px] sm:text-[16px] text-[#B45309] whitespace-nowrap">1-on-1</div>
                <div className="text-[9.5px] sm:text-[10px] font-bold text-[#4B504C] whitespace-nowrap mt-0.5">Weekly Sync</div>
              </div>
              <div className="rounded-xl bg-[#EEF2FF] border border-[#D7D2F5] px-1.5 py-2.5 sm:p-2.5 text-center">
                <div className="font-display font-black text-[14px] sm:text-[16px] text-[#3B5BDB] whitespace-nowrap">94%</div>
                <div className="text-[9.5px] sm:text-[10px] font-bold text-[#4B504C] whitespace-nowrap mt-0.5">Target Hit</div>
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col justify-center px-1.5 py-2 sm:py-4 md:py-8 md:pr-8">
            <div className="inline-block px-3 py-1 rounded-full bento-lemon border text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest mb-4 sm:mb-5 self-start">
              STUDENT STORY
            </div>
            <h3 className="font-display text-[21px] sm:text-[24px] md:text-[28px] font-black text-[#1D1E1C] leading-[1.2] tracking-tight mb-4 sm:mb-5">
              “Growtopper helped me get clarity and focus. I now study with a plan and feel much <span className="text-[#138F36]">more confident.</span>”
            </h3>
            <p className="text-[14px] md:text-[15px] text-[#4B504C] font-medium mb-6 sm:mb-8 leading-relaxed">
              The AI test showed me my strengths and where I was wasting time. My mentor helped me build a routine, and the 30-day challenge really changed my habits.
            </p>
            
            <div className="flex flex-wrap gap-2.5">
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bento-mint border text-[11px] font-bold text-[#1D1E1C]">
                <Target className="w-3.5 h-3.5 text-[#138F36]" /> Better Focus
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bento-lavender border text-[11px] font-bold text-[#1D1E1C]">
                <Calendar className="w-3.5 h-3.5 text-[#3B5BDB]" /> Structured Routine
              </div>
              <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bento-sand border text-[11px] font-bold text-[#1D1E1C]">
                <svg className="w-3.5 h-3.5 text-[#B45309]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                More Confidence
              </div>
            </div>
          </div>
        </div>

        {/* Card Grid */}
        <div className="text-center mb-10">
          <div className="text-[10px] font-black text-[#138F36] uppercase tracking-widest mb-2">MORE SUCCESS STORIES</div>
          <h2 className="font-display text-[28px] md:text-[36px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight">
            Different Journeys. Same Growth.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Card 1 — Seafoam Mint */}
          <div className="bento-mint rounded-[26px] border p-6 md:p-8 shadow-sm hover:-translate-y-1 transition-transform duration-300 flex flex-col">
            <div className="flex justify-between items-start mb-5">
              <svg className="w-8 h-8 text-white/80 fill-current" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              <div className="px-2.5 py-1 rounded-full bg-white text-[#138F36] text-[9px] font-black uppercase tracking-widest border border-[#B4E0D8]">PARENT STORY</div>
            </div>
            <h3 className="font-display text-[19px] font-black text-[#1D1E1C] leading-snug mb-3">
              “We finally see <span className="text-[#138F36]">real progress</span> in our child.”
            </h3>
            <p className="text-[13.5px] text-[#4B504C] font-medium leading-relaxed mb-8 flex-1">
              Growtopper gave our daughter the clarity and structure she needed. The weekly reports keep us informed, and her confidence has improved so much.
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-[#1D1E1C]/10">
              <img src="https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Priya&backgroundColor=transparent" className="w-10 h-10 rounded-full bg-white border border-[#B4E0D8]" alt="Parent" />
              <div>
                <h4 className="font-bold text-[13px] text-[#1D1E1C]">Priya Mehta</h4>
                <p className="text-[10.5px] text-[#5A5E5B] font-medium">Parent of Grade 8 Student</p>
              </div>
            </div>
          </div>

          {/* Card 2 — Soft Periwinkle */}
          <div className="bento-lavender rounded-[26px] border p-6 md:p-8 shadow-sm hover:-translate-y-1 transition-transform duration-300 flex flex-col">
            <div className="flex justify-between items-start mb-5">
              <svg className="w-8 h-8 text-white/80 fill-current" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              <div className="px-2.5 py-1 rounded-full bg-white text-[#3B5BDB] text-[9px] font-black uppercase tracking-widest border border-[#CCD4F3]">STUDENT STORY</div>
            </div>
            <h3 className="font-display text-[19px] font-black text-[#1D1E1C] leading-snug mb-3">
              “I learned skills <span className="text-[#3B5BDB]">beyond academics.</span>”
            </h3>
            <p className="text-[13.5px] text-[#4B504C] font-medium leading-relaxed mb-8 flex-1">
              The 6 skills training — especially communication and finance — has helped me think differently about my future. It's not just about marks anymore.
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-[#1D1E1C]/10">
              <img src="https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Rohan&backgroundColor=transparent" className="w-10 h-10 rounded-full bg-white border border-[#CCD4F3]" alt="Student" />
              <div>
                <h4 className="font-bold text-[13px] text-[#1D1E1C]">Rohan K.</h4>
                <p className="text-[10.5px] text-[#5A5E5B] font-medium">Grade 10, Bhubaneswar</p>
              </div>
            </div>
          </div>

          {/* Card 3 — Soft Blush Rose */}
          <div className="bento-rose rounded-[26px] border p-6 md:p-8 shadow-sm hover:-translate-y-1 transition-transform duration-300 flex flex-col">
            <div className="flex justify-between items-start mb-5">
              <svg className="w-8 h-8 text-white/80 fill-current" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
              <div className="px-2.5 py-1 rounded-full bg-white text-[#BE185D] text-[9px] font-black uppercase tracking-widest border border-[#E4C0D1]">PARENT STORY</div>
            </div>
            <h3 className="font-display text-[19px] font-black text-[#1D1E1C] leading-snug mb-3">
              “It's not a coaching class. It's <span className="text-[#BE185D]">what our child needed.</span>”
            </h3>
            <p className="text-[13.5px] text-[#4B504C] font-medium leading-relaxed mb-8 flex-1">
              We tried multiple tuitions, but nothing changed. Growtopper focuses on the real issues — discipline, mindset and consistent execution. Highly recommended!
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-[#1D1E1C]/10">
              <img src="https://api.dicebear.com/9.x/notionists/svg?lips=&seed=Sandeep&backgroundColor=transparent" className="w-10 h-10 rounded-full bg-white border border-[#E4C0D1]" alt="Parent" />
              <div>
                <h4 className="font-bold text-[13px] text-[#1D1E1C]">Sandeep Rao</h4>
                <p className="text-[10.5px] text-[#5A5E5B] font-medium">Parent of Grade 9 Student</p>
              </div>
            </div>
          </div>
        </div>

        {/* Small Quotes Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {[
            { q: '"My child is now more organized and calm."', by: '— Parent, Grade 7', cls: 'bg-white/80 border-[#1D1E1C]/10' },
            { q: '"The mentor actually listens and understands."', by: '— Student, Grade 9', cls: 'bg-white/80 border-[#1D1E1C]/10' },
            { q: '"Great platform for holistic development."', by: '— Parent, Grade 10', cls: 'bg-white/80 border-[#1D1E1C]/10' },
            { q: '"I feel more prepared for my future now."', by: '— Student, Grade 11', cls: 'bg-white/80 border-[#1D1E1C]/10' },
          ].map((item, idx) => (
            <div key={idx} className={`rounded-2xl border p-4 shadow-sm ${item.cls}`}>
              <p className="text-[13px] font-bold text-[#1D1E1C] leading-snug mb-2">{item.q}</p>
              <p className="text-[10.5px] text-[#5A5E5B] font-medium">{item.by}</p>
            </div>
          ))}
        </div>

        {/* OUR MENTORS SECTION */}
        <div className="mb-24">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12 relative">
            <div className="absolute -left-12 top-0 -rotate-12 hidden lg:block text-[#138F36] font-medium text-[20px] leading-tight" style={{ fontFamily: 'Caveat, cursive' }}>Real<br/>Mentors.<br/>Real<br/>Impact.</div>
            <div className="text-center md:text-left flex-1 lg:pl-16">
              <div className="inline-block px-3.5 py-1 rounded-full bento-lemon border text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest mb-4">
                OUR MENTORS
              </div>
              <h2 className="font-display text-[28px] md:text-[38px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3">
                Learn from People Who <br className="hidden md:block" />Are Building a <span className="brand-shimmer-hero font-black">Brighter Tomorrow.</span>
              </h2>
              <p className="text-[14px] text-[#5A5E5B] font-medium max-w-2xl mx-auto md:mx-0 leading-relaxed">
                Our mentors are young achievers from top universities and diverse fields, passionate about helping students grow — academically, personally, and for life.
              </p>
            </div>
            
            <div className="bento-mint rounded-[26px] p-6 flex flex-col gap-3.5 shrink-0 border shadow-sm">
              <div className="flex items-center gap-3 text-[13px] font-bold text-[#1D1E1C]">
                <GraduationCap className="w-4.5 h-4.5 text-[#138F36]" strokeWidth={2.5} /> Top Universities
              </div>
              <div className="flex items-center gap-3 text-[13px] font-bold text-[#1D1E1C]">
                <Star className="w-4.5 h-4.5 text-[#D97706]" strokeWidth={2.5} /> Real-World Experience
              </div>
              <div className="flex items-center gap-3 text-[13px] font-bold text-[#1D1E1C]">
                <Heart className="w-4.5 h-4.5 text-[#BE185D]" strokeWidth={2.5} /> Passionate about Students
              </div>
            </div>
          </div>

          <div className="flex overflow-x-auto gap-5 pb-8 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="hidden lg:flex flex-col justify-center shrink-0 pr-2">
              <button aria-label="Previous mentor" className="w-10 h-10 rounded-full border border-[#1D1E1C]/15 flex items-center justify-center text-[#4B504C] hover:text-[#1D1E1C] hover:border-[#1D1E1C]/40 transition-colors bg-white shadow-sm">
                <ArrowLeft className="w-5 h-5" />
              </button>
            </div>

            {[
              {
                name: "Arjun Mehta", uni: "IIT Kharagpur", deg: "B.Tech, Computer Science",
                quote: "I love helping students turn their curiosity into real skills with AI.",
                tags: ["AI Tools", "Problem Solving", "Future Careers"],
                pill: "Tech & AI", icon: Cpu, seed: "Felix",
                note: "Build\nwith\nAI", text: "text-[#4E14F9]", bgBox: "bg-[#E8ECFA]", borderTop: "border-[#CCD4F3]"
              },
              {
                name: "Riya Sharma", uni: "Delhi University", deg: "B.A. (Hons.) English",
                quote: "I help students find their voice and express confidently in every area of life.",
                tags: ["Public Speaking", "Confidence", "Leadership"],
                pill: "Communication", icon: MessageSquare, seed: "Jocelyn",
                note: "Speak\nCreate\nLead", text: "text-[#138F36]", bgBox: "bg-[#D5EFEA]", borderTop: "border-[#B4E0D8]"
              },
              {
                name: "Karan Verma", uni: "CA Finalist", deg: "ICAI",
                quote: "I make finance simple and practical so students can build a strong future.",
                tags: ["Money Basics", "Investing", "Real Life Skills"],
                pill: "Finance", icon: TrendingUp, seed: "Jack",
                note: "Understand\nMoney\nBuild Freedom", text: "text-[#B45309]", bgBox: "bg-[#F2EAD0]", borderTop: "border-[#E3D6AD]"
              },
              {
                name: "Sneha Patel", uni: "NISER", deg: "M.Sc. Science",
                quote: "I help students build strong concepts and a problem-solving mindset.",
                tags: ["Maths", "Science", "Exam Strategy"],
                pill: "Academic (Math & Science)", icon: BookOpen, seed: "Avery",
                note: "Stronger\nFundamentals\nBigger\nPossibilities", text: "text-[#BE185D]", bgBox: "bg-[#F3DCE7]", borderTop: "border-[#E4C0D1]"
              },
              {
                name: "Vikram Singh", uni: "IIM Bangalore", deg: "MBA",
                quote: "I help students cultivate an entrepreneurial mindset to turn ideas into reality.",
                tags: ["Business", "Startups", "Strategy"],
                pill: "Business & Entrepreneurship", icon: Target, seed: "Leo",
                note: "Think\nLike A\nFounder", text: "text-[#0D9488]", bgBox: "bg-[#D6F8F3]", borderTop: "border-[#ACECE2]"
              }
            ].map((m, i) => (
              <div key={i} className="min-w-[280px] w-[280px] sm:min-w-[300px] sm:w-[300px] md:flex-1 shrink-0 snap-start bg-white rounded-[26px] border border-[#1D1E1C]/10 shadow-[0_8px_28px_rgba(29,30,28,0.04)] flex flex-col hover:shadow-lg transition-all relative overflow-hidden">
                <div className={`h-[180px] ${m.bgBox} border-b ${m.borderTop} relative p-4 flex items-end justify-center`}>
                  <div className="absolute top-4 left-4 bg-white rounded-full px-2.5 py-1 flex items-center gap-1.5 shadow-sm border border-black/5">
                    <m.icon className={`w-3 h-3 ${m.text}`} strokeWidth={3} />
                    <span className="text-[9px] font-black uppercase text-[#1D1E1C]">{m.pill}</span>
                  </div>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-right rotate-6">
                    <div className={`${m.text} font-bold text-[13px] leading-tight whitespace-pre-line`} style={{ fontFamily: 'Caveat, cursive' }}>{m.note}</div>
                  </div>
                  <img src={`https://api.dicebear.com/9.x/notionists/svg?lips=&seed=${m.seed}&backgroundColor=transparent`} className="w-32 h-32 object-contain" alt={m.name} />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-display font-black text-[17px] text-[#1D1E1C] leading-none mb-1">{m.name}</h3>
                  <div className="font-bold text-[12px] text-[#4B504C] leading-tight">{m.uni}</div>
                  <div className="text-[10px] text-[#6C726E] font-medium mb-3">{m.deg}</div>
                  <p className="text-[12.5px] text-[#4B504C] font-medium leading-relaxed mb-4 flex-1">"{m.quote}"</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {m.tags.map(tag => (
                      <span key={tag} className={`px-2.5 py-1 rounded-lg ${m.bgBox} text-[#1D1E1C] text-[9.5px] font-bold`}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <div className="hidden lg:flex flex-col justify-center shrink-0 pl-2">
              <button aria-label="Next mentor" className="w-10 h-10 rounded-full border border-[#1D1E1C]/15 flex items-center justify-center text-[#4B504C] hover:text-[#1D1E1C] hover:border-[#1D1E1C]/40 transition-colors bg-white shadow-sm">
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white border border-[#1D1E1C]/10 shadow-[0_8px_30px_rgba(29,30,28,0.04)] rounded-2xl p-6 mt-4 relative">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="w-10 h-10 rounded-xl bento-mint border flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-[#138F36]" />
              </div>
              <div>
                <div className="font-bold text-[14px] text-[#1D1E1C]">50+</div>
                <div className="text-[11px] text-[#5A5E5B] font-medium">Expert Mentors</div>
              </div>
            </div>
            <div className="w-px h-8 bg-[#1D1E1C]/10 hidden md:block"></div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="w-10 h-10 rounded-xl bento-lavender border flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-[#3B5BDB]" />
              </div>
              <div>
                <div className="font-bold text-[14px] text-[#1D1E1C]">From Top Universities</div>
                <div className="text-[11px] text-[#5A5E5B] font-medium">IITs, NISER, DU and more</div>
              </div>
            </div>
            <div className="w-px h-8 bg-[#1D1E1C]/10 hidden md:block"></div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="w-10 h-10 rounded-xl bento-sand border flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-[#D97706]" />
              </div>
              <div>
                <div className="font-bold text-[14px] text-[#1D1E1C]">Rigorous Selection</div>
                <div className="text-[11px] text-[#5A5E5B] font-medium">&lt; 5% acceptance rate</div>
              </div>
            </div>
            <div className="w-px h-8 bg-[#1D1E1C]/10 hidden md:block"></div>
            <div className="flex items-center gap-3 w-full md:w-auto">
              <div className="w-10 h-10 rounded-xl bento-rose border flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-[#BE185D]" />
              </div>
              <div>
                <div className="font-bold text-[14px] text-[#1D1E1C]">Mentors Who Care</div>
                <div className="text-[11px] text-[#5A5E5B] font-medium">More than just academics</div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center flex flex-col items-center">
            <button 
              onClick={openModal}
              onMouseEnter={() => import('../components/ui/ApplicationModal')}
              onTouchStart={() => import('../components/ui/ApplicationModal')}
              className="pill-btn-ink px-8 py-3.5 rounded-full font-bold text-[13.5px] flex items-center gap-2 mb-2 active:scale-95"
            >
              Request to Invite <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11.5px] text-[#5A5E5B] font-medium">Different backgrounds. One mission — your growth.</p>
          </div>
        </div>

        {/* Trust Banner — Warm Sand & Snow Bento (Balanced Tablet, Mobile & Desktop) */}
        <div className="bg-gradient-to-br from-white via-[#FAF5E8] to-[#F2EAD0] rounded-[32px] p-8 md:p-12 mb-8 border border-[#E3D6AD] shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <h3 className="font-display text-[28px] md:text-[36px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-4">
              Trusted by Parents.<br/>
              <span className="text-[#D97706] italic font-serif">Loved by Students.</span>
            </h3>
            <p className="text-[14px] md:text-[15px] text-[#4B504C] font-medium leading-relaxed max-w-lg mx-auto lg:mx-0">
              Early families use Growtopper for cleaner routines, stronger follow-through, and calmer parent-student conversations.
            </p>
          </div>
          
          <div className="w-full lg:w-1/2 flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-8 sm:gap-12">
            <div className="flex flex-col items-center lg:items-start">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-display text-[48px] md:text-[56px] font-black text-[#1D1E1C] leading-none">4.8</span>
                <span className="text-[20px] font-bold text-[#6C726E]">/5</span>
              </div>
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-[#FBBF24] text-[#FBBF24]" />)}
              </div>
              <div className="text-[10px] font-black text-[#5A5E5B] uppercase tracking-widest">PARENT REVIEW</div>
            </div>

            <div className="hidden sm:block w-px h-24 bg-[#1D1E1C]/10"></div>
            <div className="sm:hidden w-24 h-px bg-[#1D1E1C]/10"></div>

            <div className="flex flex-col items-center lg:items-start">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="font-display text-[48px] md:text-[56px] font-black text-[#1D1E1C] leading-none">4.7</span>
                <span className="text-[20px] font-bold text-[#6C726E]">/5</span>
              </div>
              <div className="flex gap-1 mb-3">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-[#FBBF24] text-[#FBBF24]" />)}
              </div>
              <div className="text-[10px] font-black text-[#5A5E5B] uppercase tracking-widest">STUDENT REVIEW</div>
            </div>
          </div>
        </div>

        {/* CTA Banner — Seafoam Mint & Lemon Bento (Balanced across Mobile, Tablet & Desktop) */}
        <div className="bg-gradient-to-br from-[#FFFFFF] via-[#E9F8F5] to-[#D5EFEA] rounded-[32px] p-8 md:p-10 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#B4E0D8] shadow-sm relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#F7FAD4]/80 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 relative z-10 text-center lg:text-left">
            <div className="flex -space-x-3 shrink-0">
              {['A', 'B', 'C', 'D'].map((seed, i) => (
                <img key={i} src={`https://api.dicebear.com/9.x/notionists/svg?lips=&seed=${seed}&backgroundColor=transparent`} className="w-12 h-12 rounded-full border-2 border-white bg-white shadow-sm shrink-0" alt="Student avatar" />
              ))}
              <div className="w-12 h-12 rounded-full border-2 border-white bg-[#F7FAD4] shadow-sm flex items-center justify-center text-[11px] font-black text-[#1D1E1C] shrink-0">+500</div>
            </div>
            
            <div>
              <h3 className="font-display text-[24px] md:text-[28px] font-black text-[#1D1E1C] leading-tight mb-1.5">Your Child's Growth Story Could Be Next.</h3>
              <p className="text-[14px] text-[#4B504C] font-medium">Join 500+ families who trust Growtopper.</p>
            </div>
          </div>
          
          <div className="relative z-10 flex flex-col items-center lg:items-end shrink-0 w-full sm:w-auto">
            <button 
              onClick={() => requestParentConsent({ flow: 'clarity-session-razorpay', targetUrl: 'https://pages.razorpay.com/setupcall', newTab: true, label: 'Give Consent & Continue to Payment' })}
              className="pill-btn-ink px-8 py-3.5 rounded-full font-bold text-[14px] flex items-center gap-2 mb-3 w-full sm:w-auto justify-center whitespace-nowrap shrink-0 active:scale-95"
            >
              Start Today <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
            <p className="text-[10.5px] text-[#4B504C] font-medium text-center lg:text-right">Not a Coaching Class. Not an App.<br/>A Mentor for Everything.</p>
          </div>
        </div>
      </section>
      </main>

      <React.Suspense fallback={null}><Footer onRequestInvite={openModal} /></React.Suspense>
    </div>
  );
}
