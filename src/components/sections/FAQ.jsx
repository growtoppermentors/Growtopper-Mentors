import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { FAQS } from '../../data/content';

const CATEGORIES = ['All', 'Program', 'Results', 'Parents', 'Process'];

const faqMeta = [
  { category: 'Program',  box: 'bento-lavender', chip: 'bg-white text-[#3B5BDB] border-[#CCD4F3]' },
  { category: 'Program',  box: 'bento-mint',     chip: 'bg-white text-[#138F36] border-[#B4E0D8]' },
  { category: 'Process',  box: 'bento-sand',     chip: 'bg-white text-[#B45309] border-[#E3D6AD]' },
  { category: 'Process',  box: 'bento-rose',     chip: 'bg-white text-[#BE185D] border-[#E4C0D1]' },
  { category: 'Results',  box: 'bento-aqua',     chip: 'bg-white text-[#0D9488] border-[#ACECE2]' },
  { category: 'Parents',  box: 'bento-lemon',    chip: 'bg-white text-[#15803D] border-[#C7EA56]' },
  { category: 'Parents',  box: 'bento-lavender', chip: 'bg-white text-[#3B5BDB] border-[#CCD4F3]' },
  { category: 'Program',  box: 'bento-mint',     chip: 'bg-white text-[#138F36] border-[#B4E0D8]' },
  { category: 'Results',  box: 'bento-sand',     chip: 'bg-white text-[#B45309] border-[#E3D6AD]' },
  { category: 'Results',  box: 'bento-rose',     chip: 'bg-white text-[#BE185D] border-[#E4C0D1]' },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const toggle = (idx) => setOpenIdx(openIdx === idx ? null : idx);

  const enriched = FAQS.map((f, i) => ({ ...f, ...faqMeta[i % faqMeta.length] }));
  const filtered = activeCategory === 'All'
    ? enriched
    : enriched.filter(f => f.category === activeCategory);

  return (
    <section className="pt-12 md:pt-16 pb-16 md:pb-24 bg-transparent" id="faq">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bubble-prompt text-xs font-black uppercase tracking-widest mb-5">
            <HelpCircle className="w-3.5 h-3.5 text-[#138F36]" />
            Got Questions?
          </div>
          <h2 className="font-display text-[32px] md:text-[44px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight text-balance mb-4">
            Everything You <span className="brand-shimmer-hero font-black">Need to Know.</span>
          </h2>
          <p className="text-[#5A5E5B] text-[16px] md:text-[17px] font-medium max-w-lg mx-auto text-balance">
            Real answers to the questions parents ask us every day before joining.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); setOpenIdx(null); }}
              className={`px-4.5 py-2 rounded-full text-[13px] font-bold transition-all border ${
                activeCategory === cat
                  ? 'bg-[#242422] text-white border-[#242422] shadow-sm'
                  : 'bg-white text-[#4B504C] border-[#1D1E1C]/12 hover:bg-[#D5EFEA]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Cards — Screen 3 Inspired Pastel Stacked Horizontal Rows */}
        <div className="space-y-3">
          {filtered.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? `${faq.box} shadow-md`
                    : 'border-[#1D1E1C]/10 bg-white/95 hover:border-[#1D1E1C]/20 shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-start sm:items-center justify-between gap-4 focus:outline-none group"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <span className={`hidden sm:inline-block shrink-0 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${faq.chip}`}>
                      {faq.category}
                    </span>
                    <span className="font-display font-bold text-[14.5px] sm:text-[15.5px] leading-snug text-[#1D1E1C]">
                      {faq.question}
                    </span>
                  </div>
                  <div className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isOpen ? 'bg-[#242422] text-white rotate-180' : 'bg-[#F6FBFA] border border-[#1D1E1C]/10 text-[#4B504C]'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                    <div className="h-px w-full mb-4 bg-[#1D1E1C]/10"></div>
                    <p className="text-[#4B504C] font-medium leading-relaxed text-[14px] sm:text-[15px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 bg-white border border-[#1D1E1C]/10 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bento-mint border flex items-center justify-center shrink-0">
            <MessageCircle className="w-6 h-6 text-[#138F36]" />
          </div>
          <div className="text-center sm:text-left flex-1">
            <p className="font-display font-black text-[#1D1E1C] text-[16px] mb-0.5">Still have questions?</p>
            <p className="text-[#5A5E5B] text-[14px] font-medium">We're happy to help. Reach out and our team will respond within a few hours.</p>
          </div>
          <a
            href="https://wa.me/917853988799"
            target="_blank"
            rel="noreferrer"
            className="shrink-0 px-6 py-3 rounded-full pill-btn-ink font-bold text-[14px] whitespace-nowrap active:scale-95"
          >
            Chat on WhatsApp
          </a>
        </div>

      </div>
    </section>
  );
}
