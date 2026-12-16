import React, { useState, useEffect } from 'react';
import { TrendingUp, BrainCircuit, Building2, Landmark, Mic2, Award, Trophy, Sparkles, BookOpen } from 'lucide-react';

export default function ProblemSection() {

  const coreSkills = [
    { title: 'Advanced Math & Problem Solving',     icon: <TrendingUp className="w-5 h-5" />,      box: 'bento-lavender', color: 'text-[#3B5BDB]' },
    { title: 'Practical Science & Logic',           icon: <BrainCircuit className="w-5 h-5" />,    box: 'bento-mint',     color: 'text-[#138F36]' },
    { title: 'Future-Ready Tech & AI Skills',       icon: <Sparkles className="w-5 h-5" />,        box: 'bento-aqua',     color: 'text-[#0D9488]' },
    { title: 'Startup Business & Entrepreneurship', icon: <Building2 className="w-5 h-5" />,       box: 'bento-sand',     color: 'text-[#B45309]' },
    { title: 'Real-World Financial Literacy',       icon: <Landmark className="w-5 h-5" />,        box: 'bento-lemon',    color: 'text-[#15803D]' },
    { title: 'Public Speaking & Communication',     icon: <Mic2 className="w-5 h-5" />,            box: 'bento-rose',     color: 'text-[#BE185D]' },
  ];

  const champions = [
    { skill: "Math", name: "Rohan Desai", color: "from-blue-600 to-cyan-600" },
    { skill: "Science", name: "Ananya Sharma", color: "from-emerald-600 to-teal-600" },
    { skill: "Tech & AI", name: "Kabir Verma", color: "from-violet-600 to-purple-600" },
    { skill: "Business & Entrepreneurship", name: "Ishaan Patel", color: "from-orange-600 to-amber-600" },
    { skill: "Finance", name: "Priya Singh", color: "from-amber-600 to-yellow-600" },
    { skill: "Communication", name: "Meera Reddy", color: "from-rose-600 to-pink-600" },
  ];

  const [certIndex, setCertIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCertIndex((prev) => (prev + 1) % champions.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const rewards = [
    {
      icon: <Award className="w-6 h-6 text-[#3B5BDB]" />,
      box: 'bento-lavender', badgeBg: 'bg-white text-[#3B5BDB] border-[#CCD4F3]',
      badge: null,
      title: 'Certificate & Recognition',
      desc: 'Official certificate + public recognition for every student who completes the program.',
    },
    {
      icon: <Trophy className="w-6 h-6 text-[#B45309]" />,
      box: 'bento-sand', badgeBg: 'bg-white text-[#B45309] border-[#E3D6AD]',
      badge: 'Top 3 Only',
      title: '₹5,000 Prize + Goodies',
      desc: 'Top 3 students win cash prizes, exclusive goodies, and a community shoutout.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#138F36]" />,
      box: 'bento-mint', badgeBg: 'bg-[#F7FAD4] text-[#1D1E1C] border-[#C7EA56]',
      badge: 'Worth ₹15,000',
      title: '3-Month Free Mentorship',
      desc: 'Top 3 students receive 3 months of continued 1:1 mentorship — absolutely free.',
    },
    {
      icon: <BookOpen className="w-6 h-6 text-[#BE185D]" />,
      box: 'bento-rose', badgeBg: 'bg-white text-[#BE185D] border-[#E4C0D1]',
      badge: 'Worth ₹3,000',
      title: 'Premium Skill Courses',
      desc: 'Top 3 students get lifetime access to premium communication & financial courses.',
    },
  ];

  const currentChamp = champions[certIndex];

  return (
    <section className="pt-14 md:pt-20 pb-20 md:pb-24 bg-transparent relative overflow-hidden" id="benefits">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-12 gap-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bento-mint border text-[#1D1E1C] text-xs font-black uppercase tracking-widest mb-2">
            Everything Included
          </div>
          <h2 className="font-display text-[34px] md:text-[46px] font-black text-[#1D1E1C] leading-tight tracking-tight text-balance">
            Program Benefits for <span className="brand-shimmer-hero font-black">Students</span>
          </h2>
          <p className="text-[#5A5E5B] text-[16px] font-medium max-w-lg text-balance mx-auto">
            Skills, rewards, recognition — everything a student needs to level up in 30 days.
          </p>
        </div>

        {/* Main layout: Certificate left + Skills pastel tiles right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch mb-8">

          {/* Premium Authentic Certificate Card */}
          <div className="authentic-certificate relative rounded-[28px] overflow-hidden bento-sand border flex flex-col p-4 sm:p-6 min-h-[380px] lg:h-full shadow-sm">
            
            <div className="certificate-frame flex-1 bg-[#FCFBF8] rounded-md shadow-xl border-[8px] border-[#242422] p-1.5 relative flex flex-col">
              <div className="certificate-inner-border flex-1 border-[1.5px] border-amber-400/50 p-5 sm:p-6 flex flex-col items-center justify-center text-center relative">
                
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                  <Award className="w-64 h-64 text-[#1D1E1C]" />
                </div>

                {/* Header (Growtopper Logo) */}
                <div className="flex items-center justify-center gap-2 mb-6 relative z-10">
                  <div className="w-8 h-8 rounded-lg bg-[#1CC84C] flex items-center justify-center text-white shadow-sm">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                  </div>
                  <span className="font-display font-black text-[18px] tracking-tight text-[#1D1E1C]">growtopper</span>
                </div>

                <h3 className="certificate-title font-serif text-[28px] sm:text-[34px] font-black text-[#1D1E1C] uppercase tracking-widest mb-1 leading-none">
                  Certificate
                </h3>
                <span className="certificate-sub text-[12px] sm:text-[14px] tracking-[0.3em] text-amber-600 uppercase font-bold mb-6">Of Excellence</span>

                <p className="text-[12px] text-gray-600 font-medium mb-3 italic font-serif">
                  is hereby awarded to
                </p>

                {/* Dynamic Name area */}
                <div className={`font-['Caveat',cursive] text-[40px] sm:text-[46px] font-bold leading-none mb-3 border-b-2 border-gray-300 w-[90%] max-w-[320px] pb-1 mx-auto text-transparent bg-clip-text bg-gradient-to-r ${currentChamp.color} transition-all duration-300 shrink-0`}>
                  {currentChamp.name}
                </div>

                <p className="text-[11px] text-gray-700 max-w-[300px] leading-relaxed mb-10 mt-2 text-balance font-medium relative z-10 min-h-[48px]">
                  For demonstrating outstanding performance and earning the title of <strong className="text-[#1D1E1C] transition-opacity duration-300">{currentChamp.skill} Champion</strong> in the Growtopper 30-Day Growth Challenge.
                </p>

                {/* Signatures & Seal */}
                <div className="flex w-full items-end justify-between px-1 sm:px-2 mt-auto shrink-0 relative z-10">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-gray-500 font-mono mb-1">GT-26-001</span>
                    <span className="w-16 sm:w-20 border-t border-gray-400 mt-2 mb-1"></span>
                    <span className="text-[8px] uppercase tracking-wider text-gray-500 font-bold">Ref No.</span>
                  </div>

                  <div className="certificate-seal relative transform rotate-[-15deg] translate-y-1 sm:translate-y-2 opacity-80 mix-blend-multiply">
                    <div className="border-2 border-blue-600 rounded-full w-14 h-14 sm:w-[68px] sm:h-[68px] flex flex-col items-center justify-center text-center p-1">
                      <span className="text-[5.5px] sm:text-[7px] font-black uppercase text-blue-600 leading-none tracking-widest">Growtopper</span>
                      <div className="w-full max-w-[85%] border-y border-blue-600 py-[2px] my-1 flex items-center justify-center">
                        <span className="text-[4.5px] sm:text-[6px] font-bold uppercase text-blue-600 tracking-[0.2em]">Verified</span>
                      </div>
                      <span className="text-[5.5px] sm:text-[7px] font-black uppercase text-blue-600 leading-none tracking-widest">Mentors</span>
                    </div>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="certificate-signature font-['Caveat',cursive] text-[#1D1E1C] text-[20px] sm:text-[24px] leading-none -mb-1 sm:-mb-2 transform -rotate-3">Subhasis Swain</span>
                    <span className="w-20 sm:w-28 border-t border-gray-400 mt-1 sm:mt-2 mb-1"></span>
                    <span className="certificate-signer-name text-[7.5px] sm:text-[9px] uppercase tracking-wider text-[#1D1E1C] font-black">Subhasis Swain</span>
                    <span className="text-[7px] sm:text-[8px] uppercase tracking-wider text-[#4B5563] font-bold mt-0.5">Founder & CEO</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full bg-white/90 px-6 py-4 mt-5 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm border border-[#E3D6AD] shrink-0">
              <span className="font-['Caveat',cursive] text-[20px] text-[#138F36] font-bold leading-snug">
                "More than marks"
              </span>
              <span className="font-['Caveat',cursive] text-[16px] text-[#4B504C] font-bold leading-snug">
                Real growth for life.
              </span>
            </div>
          </div>

          {/* Core Skills Grid (6 Pastel Squared Tiles) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
            {coreSkills.map((s, idx) => (
              <div key={idx} className={`flex items-center gap-4 p-5 sm:p-6 rounded-2xl border ${s.box} shadow-sm hover:shadow-md transition-all h-full`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 bg-white border border-black/5 shadow-sm ${s.color}`}>
                  {s.icon}
                </div>
                <span className="text-[14.5px] font-bold text-[#1D1E1C] leading-tight pr-2">{s.title}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Rewards Cards (4 Pastel Bento Tiles) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {rewards.map((r, idx) => (
            <div key={idx} className={`relative rounded-2xl border ${r.box} shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 flex flex-col gap-4 p-5`}>
              {r.badge && (
                <span className={`absolute top-4 right-4 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${r.badgeBg}`}>
                  {r.badge}
                </span>
              )}
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-white border border-black/5 shadow-sm">
                {r.icon}
              </div>
              <div>
                <h3 className="font-display text-[15px] font-black text-[#1D1E1C] mb-1.5 leading-tight pr-12">{r.title}</h3>
                <p className="text-[12.5px] text-[#4B504C] font-medium leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
