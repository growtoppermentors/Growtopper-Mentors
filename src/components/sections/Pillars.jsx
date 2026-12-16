import React from 'react';
import { ArrowRight, Atom, BrainCircuit, Building2, Landmark, Mic2, Flame } from 'lucide-react';

const skillIcons = {
  math:    <Atom className="w-6 h-6" />,
  tech:    <BrainCircuit className="w-6 h-6" />,
  biz:     <Building2 className="w-6 h-6" />,
  finance: <Landmark className="w-6 h-6" />,
  comm:    <Mic2 className="w-6 h-6" />,
  growth:  <Flame className="w-6 h-6" />,
};

export default function Pillars() {
  const skills = [
    {
      key: 'math',
      title: 'Mathematics & Science',
      desc: 'Real-world problem solving over rote learning. Concepts that click and stay.',
      box: 'bento-mint',
      iconColor: 'text-[#138F36]',
      badgeBg: 'bg-white text-[#138F36] border-[#B4E0D8]',
    },
    {
      key: 'tech',
      title: 'Technology & AI',
      desc: 'Coding, AI tools, and digital skills that set students apart in the next decade.',
      box: 'bento-lavender',
      iconColor: 'text-[#3B5BDB]',
      badgeBg: 'bg-white text-[#3B5BDB] border-[#CCD4F3]',
    },
    {
      key: 'biz',
      title: 'Business & Strategy',
      desc: 'Entrepreneurial thinking, market understanding, and how to build real value.',
      box: 'bento-sand',
      iconColor: 'text-[#B45309]',
      badgeBg: 'bg-white text-[#B45309] border-[#E3D6AD]',
    },
    {
      key: 'finance',
      title: 'Financial Literacy',
      desc: 'Saving, investing, budgeting — the money skills schools forget to teach.',
      box: 'bento-lemon',
      iconColor: 'text-[#15803D]',
      badgeBg: 'bg-white text-[#15803D] border-[#C7EA56]',
    },
    {
      key: 'comm',
      title: 'Communication',
      desc: 'Speak clearly, listen deeply, and lead every room they walk into.',
      box: 'bento-rose',
      iconColor: 'text-[#BE185D]',
      badgeBg: 'bg-white text-[#BE185D] border-[#E4C0D1]',
    },
    {
      key: 'growth',
      title: 'Personal Growth',
      desc: 'Habits, mindset, routine, and the clarity to know where they\'re going.',
      box: 'bento-aqua',
      iconColor: 'text-[#0D9488]',
      badgeBg: 'bg-white text-[#0D9488] border-[#ACECE2]',
    },
  ];

  return (
    <section className="pt-10 md:pt-14 pb-10 md:pb-14 bg-transparent" id="program">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* --- Indian Student Facts Card (Warm Sand + White Split Bento) --- */}
        <div className="relative mb-20 lg:mb-24 rounded-[32px] bg-gradient-to-br from-[#FFFFFF] via-[#FBF7EB] to-[#F2EAD0] border border-[#E3D6AD] shadow-[0_18px_45px_rgba(29,30,28,0.06)] overflow-hidden p-8 md:p-10 lg:p-12">
          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 lg:gap-14">
            
            {/* Left: Copy */}
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bubble-prompt text-[10.5px] font-black uppercase tracking-widest mb-5">
                The Reality Check
              </div>
              <h3 className="font-display text-[28px] md:text-[36px] font-black text-[#1D1E1C] leading-[1.15] tracking-tight mb-4 text-balance">
                Why traditional schooling isn't enough anymore.
              </h3>
              <p className="text-[#4B504C] font-medium text-[15px] md:text-[16px] leading-relaxed text-balance">
                India has the world's largest student population, yet the gap between academic scores and real-world employability is widening. Growtopper exists to bridge this exact gap early on.
              </p>
            </div>

            {/* Right: Squared 2x2 Pastel Bento Data Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full lg:w-auto shrink-0 mt-2 lg:mt-0">
              <div className="bento-lavender border rounded-2xl sm:rounded-[24px] p-4 sm:p-6 shadow-sm">
                <div className="font-display text-[24px] sm:text-[32px] font-black text-[#1D1E1C] mb-1 leading-none">300M+</div>
                <div className="text-[11px] sm:text-[13px] text-[#4B504C] font-semibold leading-tight sm:leading-snug mt-1.5">Total students{' '}<br className="hidden sm:block"/>in India</div>
              </div>
              <div className="bento-rose border rounded-2xl sm:rounded-[24px] p-4 sm:p-6 shadow-sm">
                <div className="font-display text-[24px] sm:text-[32px] font-black text-[#BE185D] mb-1 leading-none">&lt; 10%</div>
                <div className="text-[11px] sm:text-[13px] text-[#4B504C] font-semibold leading-tight sm:leading-snug mt-1.5">Possess real-world{' '}<br className="hidden sm:block"/>21st-century skills</div>
              </div>
              <div className="bento-mint border rounded-2xl sm:rounded-[24px] p-4 sm:p-6 shadow-sm">
                <div className="font-display text-[24px] sm:text-[32px] font-black text-[#138F36] mb-1 leading-none">51.2%</div>
                <div className="text-[11px] sm:text-[13px] text-[#4B504C] font-semibold leading-tight sm:leading-snug mt-1.5">Current graduate{' '}<br className="hidden sm:block"/>employability rate</div>
              </div>
              <div className="bg-white border border-[#E3D6AD] rounded-2xl sm:rounded-[24px] p-4 sm:p-6 shadow-sm">
                <div className="font-display text-[24px] sm:text-[32px] font-black text-[#B45309] mb-1 leading-none">93%</div>
                <div className="text-[11px] sm:text-[13px] text-[#4B504C] font-semibold leading-tight sm:leading-snug mt-1.5">Students aware of only{' '}<br className="hidden sm:block"/>7 conventional careers</div>
              </div>
            </div>
            
          </div>
        </div>
        {/* --- End of Facts Card --- */}

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-14 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bento-mint border text-[#1D1E1C] text-xs font-black uppercase tracking-widest mb-5">
              <span className="w-2 h-2 rounded-full bg-[#1CC84C] animate-pulse"></span>
              The Core Curriculum
            </div>
            <h2 className="font-display text-[34px] md:text-[46px] font-black text-[#1D1E1C] mb-4 leading-[1.15] tracking-tight text-balance">
              6 Future-Ready <span className="brand-shimmer-hero font-black">Skills.</span>
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#5A5E5B] font-medium leading-relaxed max-w-xl text-balance">
              We go far beyond textbooks. Skills that make students stand out — in classrooms, boardrooms, and beyond.
            </p>
          </div>

          <a
            href="/syllabus"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white border border-[#B4E0D8] text-[#138F36] font-bold text-[15px] transition-all shrink-0 self-start md:self-auto hover:bg-[#D5EFEA] shadow-sm active:scale-95"
          >
            Explore Full Syllabus
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Squared 6-Tile Pastel Bento Grid (Directly inspired by Screen 2!) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, idx) => (
            <div
              key={skill.key}
              className={`group relative rounded-[28px] border ${skill.box} p-7 lg:p-8 flex flex-col items-start text-left shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl bg-white border border-black/5 flex items-center justify-center mb-6 shadow-sm ${skill.iconColor}`}>
                {skillIcons[skill.key]}
              </div>

              {/* Number tag */}
              <div className={`absolute top-7 right-7 px-2.5 py-1 rounded-full border text-[11px] font-black shadow-sm ${skill.badgeBg}`}>
                {String(idx + 1).padStart(2, '0')}
              </div>

              <h3 className="font-display font-black text-[#1D1E1C] mb-2 text-[19px] leading-tight">
                {skill.title}
              </h3>

              <p className="text-[#4B504C] text-[14px] font-medium leading-relaxed">
                {skill.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
