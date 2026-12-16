import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function DifferenceSection() {

  const testimonials = [
    {
      quote: "Growtopper completely changed how my child approaches studying. In just 30 days, we saw real discipline, a better routine, and most importantly — genuine confidence.",
      name: "Priya Sharma",
      role: "Parent of Grade 8 Student",
      box: "bento-lavender",
      badgeColor: "bg-white text-[#3B5BDB] border-[#CCD4F3]",
      starColor: "text-[#3B5BDB]",
    },
    {
      quote: "It's not just another tuition class. My son learned about finance, AI, and how to communicate better. These are skills school never teaches. Absolutely worth every rupee.",
      name: "Rahul Mehta",
      role: "Parent of Grade 10 Student",
      box: "bento-sand",
      badgeColor: "bg-white text-[#B45309] border-[#E3D6AD]",
      starColor: "text-[#B45309]",
    },
    {
      quote: "My daughter was struggling with focus and clarity. After the 30-day program, she has a proper study plan, better grades, and she's even started her own small project. Incredible!",
      name: "Anjali Nair",
      role: "Parent of Grade 9 Student",
      box: "bento-mint",
      badgeColor: "bg-white text-[#138F36] border-[#B4E0D8]",
      starColor: "text-[#138F36]",
    },
    {
      quote: "The 1:1 mentorship was a game changer. Having someone hold my child accountable daily made all the difference. We'll definitely be back for the next cohort.",
      name: "Suresh Pillai",
      role: "Parent of Grade 11 Student",
      box: "bento-rose",
      badgeColor: "bg-white text-[#BE185D] border-[#E4C0D1]",
      starColor: "text-[#BE185D]",
    },
  ];

  return (
    <section className="pt-14 md:pt-20 pb-14 md:pb-20 bg-white/65 backdrop-blur-md border-y border-[#1D1E1C]/8" id="results">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bento-lemon border text-[#1D1E1C] text-xs font-black uppercase tracking-widest mb-5">
            Trusted By Parents
          </div>
          <h2 className="font-display text-[36px] md:text-[48px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight text-balance mb-4">
            Clear Progress. <span className="brand-shimmer-hero font-black">Brighter Futures.</span>
          </h2>
          <p className="text-[#5A5E5B] text-[17px] font-medium max-w-xl mx-auto text-balance">
            Real words from parents who watched their children transform in just 30 days.
          </p>
        </div>

        {/* Testimonial Squared Pastel Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className={`relative rounded-[28px] border ${t.box} overflow-hidden p-7 sm:p-8 flex flex-col gap-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group`}
            >
              <div className="absolute top-6 right-6 opacity-20">
                <Quote className="w-10 h-10 text-[#1D1E1C]" />
              </div>

              <div className="flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className={`w-4 h-4 fill-current ${t.starColor}`} />
                ))}
              </div>

              <p className="text-[#1D1E1C] text-[15px] sm:text-[16px] font-medium leading-relaxed flex-1">
                "{t.quote}"
              </p>

              <div className="h-px w-full bg-[#1D1E1C]/10"></div>

              <div className="flex items-center gap-4">
                <div>
                  <div className="font-display font-black text-[#1D1E1C] text-[15px]">{t.name}</div>
                  <div className={`text-[11.5px] font-bold px-2.5 py-0.5 rounded-full border inline-block mt-1 ${t.badgeColor}`}>
                    {t.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom trust strip */}
        <div className="mt-12 grid grid-cols-3 gap-4 max-w-2xl mx-auto text-center">
          <div className="bg-white border border-[#1D1E1C]/10 rounded-2xl p-4 shadow-sm">
            <span className="font-display text-[24px] sm:text-[28px] font-black text-[#1D1E1C] block leading-none">500+</span>
            <span className="text-[10.5px] sm:text-[11.5px] font-bold text-[#5A5E5B] uppercase tracking-widest mt-1 block">Students</span>
          </div>
          <div className="bg-white border border-[#1D1E1C]/10 rounded-2xl p-4 shadow-sm">
            <span className="font-display text-[24px] sm:text-[28px] font-black text-[#138F36] block leading-none">4.9 / 5</span>
            <span className="text-[10.5px] sm:text-[11.5px] font-bold text-[#5A5E5B] uppercase tracking-widest mt-1 block">Rating</span>
          </div>
          <div className="bg-white border border-[#1D1E1C]/10 rounded-2xl p-4 shadow-sm">
            <span className="font-display text-[24px] sm:text-[28px] font-black text-[#3B5BDB] block leading-none">98%</span>
            <span className="text-[10.5px] sm:text-[11.5px] font-bold text-[#5A5E5B] uppercase tracking-widest mt-1 block">Recommend</span>
          </div>
        </div>

      </div>
    </section>
  );
}
