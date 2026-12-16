import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Target, BookOpen, Lightbulb, BarChart2, Trophy, Check } from 'lucide-react';

export default function Journey() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const phases = [
    {
      id: '01',
      title: 'Reset & Discover',
      days: 'Days 1–5',
      icon: <Target className="w-6 h-6" />,
      text: 'text-[#B45309]',
      box: 'bento-sand',
      items: ['Self-assessment', 'Goal setting', 'Build your routine']
    },
    {
      id: '02',
      title: 'Learn Better',
      days: 'Days 6–10',
      icon: <BookOpen className="w-6 h-6" />,
      text: 'text-[#138F36]',
      box: 'bento-mint',
      items: ['Math & Science', 'Technology & AI', 'Study techniques']
    },
    {
      id: '03',
      title: 'Think & Build',
      days: 'Days 11–15',
      icon: <Lightbulb className="w-6 h-6" />,
      text: 'text-[#3B5BDB]',
      box: 'bento-lavender',
      items: ['Problem solving', 'Business thinking', 'Real-world application']
    },
    {
      id: '04',
      title: 'Real-World Skills',
      days: 'Days 16–20',
      icon: <BarChart2 className="w-6 h-6" />,
      text: 'text-[#BE185D]',
      box: 'bento-rose',
      items: ['Finance', 'Creative projects', 'Communication']
    },
    {
      id: '05',
      title: 'Execute & Grow',
      days: 'Days 21–25',
      icon: <Trophy className="w-6 h-6" />,
      text: 'text-[#0D9488]',
      box: 'bento-aqua',
      items: ['Final project', 'Progress review', '90-day roadmap']
    }
  ];

  return (
    <section className="pt-10 md:pt-14 pb-10 md:pb-14 bg-transparent" id="syllabus">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-14 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bento-lemon border text-[#1D1E1C] text-xs font-black uppercase tracking-widest mb-5">
              Step-by-step
            </div>
            <h2 className="font-display text-[34px] md:text-[46px] font-black text-[#1D1E1C] mb-2 leading-[1.15] tracking-tight text-balance">
              A Simple, Structured <span className="brand-shimmer-hero font-black">Journey.</span>
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#5A5E5B] font-medium leading-relaxed max-w-xl mt-3 text-balance">
              A clear plan. Real progress. Watch how students transform in just 30 days.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button aria-label="Scroll left" onClick={() => scroll('left')} className="w-11 h-11 rounded-full bg-white border border-[#1D1E1C]/15 flex items-center justify-center text-[#4B504C] hover:text-[#1D1E1C] hover:bg-[#D5EFEA] transition-all active:scale-95 shadow-sm">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button aria-label="Scroll right" onClick={() => scroll('right')} className="w-11 h-11 rounded-full bg-white border border-[#1D1E1C]/15 flex items-center justify-center text-[#4B504C] hover:text-[#1D1E1C] hover:bg-[#D5EFEA] transition-all active:scale-95 shadow-sm">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrolling Track — Pastel Squared Bento Cards */}
        <div ref={scrollRef} className="flex gap-5 overflow-x-auto hide-scrollbar pb-10 -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth snap-x">
          {phases.map((phase, idx) => (
            <div key={idx} className={`shrink-0 w-[280px] sm:w-[300px] snap-center rounded-[30px] ${phase.box} border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group relative p-7 flex flex-col`}>
              
              {/* Arrow Connector for Desktop */}
              {idx < phases.length - 1 && (
                <div className="absolute top-1/2 -right-4 w-7 h-7 bg-white border border-[#1D1E1C]/10 rounded-full flex items-center justify-center shadow-sm z-10 hidden lg:flex translate-x-full">
                  <ArrowRight className="w-3.5 h-3.5 text-[#5A5E5B]" />
                </div>
              )}
              
              <div className="flex items-center justify-between mb-6">
                <div className={`font-display text-[28px] font-black tracking-tighter ${phase.text}`}>{phase.id}</div>
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-white shadow-sm border border-black/5 ${phase.text}`}>
                  {phase.icon}
                </div>
              </div>

              <h3 className="font-display text-[20px] font-black text-[#1D1E1C] mb-1 leading-tight">{phase.title}</h3>
              <div className="text-[#4B504C] text-[12px] font-black uppercase tracking-widest mb-7">{phase.days}</div>
              
              <ul className="space-y-3.5 mt-auto relative z-10">
                {phase.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-white shadow-sm border border-black/5 ${phase.text}`}>
                      <Check className="w-3 h-3 stroke-[3px]" />
                    </div>
                    <span className="text-[14px] font-semibold text-[#1D1E1C] leading-tight">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
