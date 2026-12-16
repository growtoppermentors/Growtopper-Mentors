import React from 'react';
import { ArrowRight, Brain, Heart, CheckCircle2, Target, BarChart, Clock, Shield, Zap, BookOpen, MessageSquare, Layout, Activity, Compass, Users, FileText, Star, ChevronRight, Video } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';
import { requestParentConsent } from '../utils/parentConsent';

const parameters = [
  { name: "Digital Usage", desc: "Screen time habits & device dependency", Icon: Layout, box: 'bento-lavender', iconTint: 'text-[#4E14F9]' },
  { name: "Education Ecosystem", desc: "Impact of school & coaching environment", Icon: BookOpen, box: 'bento-mint', iconTint: 'text-[#138F36]' },
  { name: "Academic Knowledge", desc: "Core conceptual clarity and learning gaps", Icon: Brain, box: 'bento-sand', iconTint: 'text-[#B45309]' },
  { name: "Accountability", desc: "Level of self-discipline & ownership", Icon: Shield, box: 'bento-rose', iconTint: 'text-[#BE185D]' },
  { name: "Communication Skills", desc: "Ability to express thoughts confidently", Icon: MessageSquare, box: 'bento-aqua', iconTint: 'text-[#0D9488]' },
  { name: "Resources & Strategies", desc: "Effectiveness of current study methods", Icon: Target, box: 'bento-lemon', iconTint: 'text-[#15803D]' },
  { name: "Aspirations & Roadmap", desc: "Clarity on future goals and direction", Icon: Compass, box: 'bento-rose', iconTint: 'text-[#BE185D]' },
  { name: "Time Utilization", desc: "How effectively the 24 hours are used", Icon: Clock, box: 'bento-mint', iconTint: 'text-[#138F36]' },
  { name: "Mindset & Motivation", desc: "Drive to succeed and resilience", Icon: Zap, box: 'bento-sand', iconTint: 'text-[#B45309]' },
  { name: "Routine & Habits", desc: "Consistency in productive daily behaviors", Icon: Activity, box: 'bento-lavender', iconTint: 'text-[#3B5BDB]' },
];

const stats = [
  {
    val: '60',
    unit: 'min',
    label: 'Deep Dive Session',
    numColor: 'text-[#138F36]',
    box: 'bento-mint'
  },
  {
    val: '10+',
    unit: '',
    label: 'AI Parameters',
    numColor: 'text-[#BE185D]',
    box: 'bento-rose'
  },
  {
    val: '₹1',
    unit: '',
    label: 'One-Time Setup',
    numColor: 'text-[#3B5BDB]',
    box: 'bento-lavender'
  },
  {
    val: '500+',
    unit: '',
    label: 'Students Helped',
    numColor: 'text-[#B45309]',
    box: 'bento-sand'
  },
];

const parentProblems = [
  { n: '01', title: 'High Investment, Low Clarity', desc: "Parents spend ₹20,000–₹1,00,000+ a year on courses yet have no clear understanding of what's helping or harming growth.", style: 'sand' },
  { n: '02', title: 'Solving Problems Blindly', desc: "When performance drops, parents buy new courses without identifying root cause — the cycle keeps repeating.", style: 'lavender' },
  { n: '03', title: 'Weak Parent–School Communication', desc: "Communication with schools is usually superficial, providing little real insight into the child's actual development.", style: 'mint' },
  { n: '04', title: 'Desire for Holistic Growth, but No Guidance', desc: "Parents want emotional, academic, mental & social growth — but don't know how to begin or who can help.", style: 'rose' },
];

const studentProblems = [
  { n: '01', title: 'Confusion Despite Coaching', desc: "Students attend school and coaching yet still feel confused and burnt out because no one aligns school + coaching + routine.", style: 'aqua' },
  { n: '02', title: 'Scattered Daily Routine', desc: "Out of 24 hours, 6 go to school, 8 to sleep — the remaining 10 lack structure. 6–8 of those are lost to distractions.", style: 'lemon' },
  { n: '03', title: 'Mental Overload & Low Confidence', desc: "Mentally overloaded and emotionally drained. They don't know where to start — creating procrastination and loss of confidence.", style: 'rose' },
  { n: '04', title: 'No Clarity on What or Why to Study', desc: "Most students don't know why they're studying a topic, how to study it, or what to prioritize — leading to wasted time.", style: 'mint' },
];

const getBentoClass = (style) => {
  switch (style) {
    case 'sand': return 'bento-sand';
    case 'lavender': return 'bento-lavender';
    case 'mint': return 'bento-mint';
    case 'rose': return 'bento-rose';
    case 'aqua': return 'bento-aqua';
    case 'lemon': return 'bento-lemon';
    default: return 'bg-white border-[#1D1E1C]/10';
  }
};

export default function ClaritySession() {
  usePageMeta({
    title: '1-1 Clarity Session Call | Growtopper Mentors',
    description: 'Book a 1-on-1 Clarity Session with an expert mentor. Get an AI-driven SWOT analysis and a personalized growth roadmap for your child.',
    canonicalPath: '/1-1-clarity-session-call',
    ogImage: '/og-clarity-session.png'
  });

  const handleBook = () => requestParentConsent({ flow: 'clarity-session-razorpay', targetUrl: 'https://pages.razorpay.com/setupcall', newTab: true, label: 'Give Consent & Book for ₹1' });

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#1D1E1C] font-sans flex flex-col">
      <Navbar onRequestInvite={handleBook} />

      {/* ──────────────────── HERO ──────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 w-full max-w-[1100px] mx-auto pt-24 pb-12 md:pt-28 md:pb-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">

          {/* Left: Text */}
          <div className="w-full lg:max-w-xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bubble-prompt text-[10px] font-black uppercase tracking-widest mb-5">
              <span className="w-2 h-2 rounded-full bg-[#1CC84C] animate-pulse" />
              The 60-Minute Turning Point
            </div>

            <h1 className="font-display text-[32px] md:text-[40px] lg:text-[44px] font-black text-[#1D1E1C] leading-[1.08] tracking-tight mb-5 text-balance">
              1-on-1 Video Call for<br />
              <span className="brand-shimmer-hero font-black">Student Growth Check.</span>
            </h1>

            <p className="text-[14.5px] md:text-[15.5px] text-[#4B504C] font-medium max-w-lg mx-auto lg:mx-0 mb-7 leading-relaxed">
              A comprehensive 60-minute intervention: 30 minutes of deep AI-powered SWOT analysis, followed by a 30-minute 1-on-1 Mentor strategy call to decode reality and build an execution roadmap.
            </p>

            {/* Stats row — 4 Squared Pastel Bento Tiles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 max-w-lg mx-auto lg:mx-0">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className={`${s.box} rounded-2xl border shadow-sm p-3.5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md`}
                >
                  <div className={`font-display font-black text-[22px] md:text-[24px] ${s.numColor} leading-none`}>
                    {s.val}<span className="text-[13px] md:text-[14px]">{s.unit}</span>
                  </div>
                  <div className="text-[9.5px] font-bold text-[#4B504C] uppercase tracking-wide mt-1.5">{s.label}</div>
                </div>
              ))}
            </div>

            <button
              onClick={handleBook}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full pill-btn-ink font-bold text-[14.5px] active:scale-95"
            >
              Book for ₹1 <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Hero Bento Card (White top + Seafoam Mint SWOT preview) */}
          <div className="w-full lg:w-[390px] shrink-0">
            <div className="rounded-[30px] bg-white border border-[#1D1E1C]/10 shadow-[0_18px_50px_rgba(29,30,28,0.08)] overflow-hidden">
              <div className="p-6 lg:p-7">
                <div className="inline-block px-3 py-1 rounded-full bento-lavender border text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest mb-4">
                  CLARITY SESSION
                </div>
                <h3 className="font-display text-[21px] font-black text-[#1D1E1C] leading-[1.15] mb-5">
                  Understand your child holistically.
                </h3>

                <div className="flex flex-col gap-3 mb-5">
                  {[
                    { icon: FileText, box: 'bento-mint', iconTint: 'text-[#138F36]', title: '30 min AI SWOT Test', desc: 'Data-driven insights on strengths, weaknesses & interests.' },
                    { icon: Video,    box: 'bento-lavender', iconTint: 'text-[#3B5BDB]', title: '30 min 1:1 Mentor Call', desc: 'Personalized discussion to decode results & set direction.' },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className={`${item.box} rounded-2xl p-3.5 border`}>
                        <div className="flex items-center gap-2.5 mb-1">
                          <div className={`w-7 h-7 rounded-lg bg-white border border-black/5 flex items-center justify-center ${item.iconTint}`}>
                            <Icon className="w-3.5 h-3.5" strokeWidth={2.5} />
                          </div>
                          <h4 className="font-bold text-[12.5px] text-[#1D1E1C]">{item.title}</h4>
                        </div>
                        <p className="text-[11.5px] text-[#4B504C] font-medium leading-relaxed">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Lower Mint SWOT Preview Panel */}
              <div className="bg-[#DBF4F1] border-t border-[#B4E0D8] p-5">
                <div className="bg-white rounded-2xl shadow-sm border border-[#B4E0D8] p-4">
                  <h4 className="font-bold text-[11.5px] text-[#1D1E1C] mb-2.5 pb-2 border-b border-[#1D1E1C]/10">SWOT Report Preview</h4>
                  <ul className="space-y-2.5">
                    {[
                      { label: 'Strengths',    color: 'bg-[#22C55E]',   w: 'w-4/5' },
                      { label: 'Weaknesses',   color: 'bg-[#F87171]',   w: 'w-3/5' },
                      { label: 'Opportunities',color: 'bg-[#5B10FF]',   w: 'w-[90%]' },
                      { label: 'Growth Areas', color: 'bg-[#FBBF24]',   w: 'w-2/3' },
                    ].map(s => (
                      <li key={s.label} className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${s.color} shrink-0`} />
                        <span className="text-[10.5px] font-bold text-[#1D1E1C] w-24 shrink-0">{s.label}</span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className={`h-full ${s.color} rounded-full ${s.w}`} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────── PROBLEMS (Stacked Pastel Rows like Screen 3) ──────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-20 w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bento-rose border text-[#1D1E1C] text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm">
            THE REAL PROBLEM
          </div>
          <h2 className="font-display text-[26px] md:text-[38px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight text-balance">
            Problems we decode & solve.
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Parents */}
          <div>
            <p className="text-[10.5px] font-black text-[#4B504C] uppercase tracking-widest mb-4 text-center lg:text-left">What Parents Face</p>
            <div className="space-y-3.5">
              {parentProblems.map((p) => (
                <div key={p.n} className={`p-5 md:p-6 rounded-2xl border shadow-sm transition-transform hover:-translate-y-0.5 ${getBentoClass(p.style)}`}>
                  <div className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-xl bg-white border border-black/10 flex items-center justify-center text-[11px] font-black text-[#1D1E1C] shrink-0 shadow-sm">{p.n}</span>
                    <div>
                      <h4 className="font-display font-bold text-[15.5px] md:text-[16.5px] mb-1.5 text-[#1D1E1C]">{p.title}</h4>
                      <p className="text-[13px] md:text-[14px] leading-relaxed text-[#4B504C] font-medium">{p.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Students */}
          <div>
            <p className="text-[10.5px] font-black text-[#4B504C] uppercase tracking-widest mb-4 text-center lg:text-left">What Students Struggle With</p>
            <div className="space-y-3.5">
              {studentProblems.map((p) => (
                <div key={p.n} className={`p-5 md:p-6 rounded-2xl border shadow-sm transition-transform hover:-translate-y-0.5 ${getBentoClass(p.style)}`}>
                  <div className="flex items-start gap-4">
                    <span className="w-8 h-8 rounded-xl bg-white border border-black/10 flex items-center justify-center text-[11px] font-black text-[#1D1E1C] shrink-0 shadow-sm">{p.n}</span>
                    <div>
                      <h4 className="font-display font-bold text-[15.5px] md:text-[16.5px] mb-1.5 text-[#1D1E1C]">{p.title}</h4>
                      <p className="text-[13px] md:text-[14px] leading-relaxed text-[#4B504C] font-medium">{p.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────────── 10 PARAMETERS (5x2 Squared Pastel Bento Grid) ──────────────────── */}
      <section className="bg-white/85 border-y border-[#1D1E1C]/8 py-16 mb-0">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bento-mint border text-[#1D1E1C] text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm">
              <BarChart className="w-3.5 h-3.5 text-[#138F36]" /> AI ANALYSIS ENGINE
            </div>
            <h2 className="font-display text-[26px] md:text-[38px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3">
              The 10-Parameter AI SWOT Analysis
            </h2>
            <p className="text-[14px] text-[#5A5E5B] font-medium max-w-xl mx-auto leading-relaxed">
              Our AI evaluates the student across 10 critical dimensions to calculate their exact Growth Score and developmental Stage. Here is what we measure:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {parameters.map((p, idx) => {
              const Icon = p.Icon;
              return (
                <div key={idx} className={`${p.box} rounded-2xl p-5 flex flex-col border shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-white border border-black/5 shadow-sm group-hover:scale-105 transition-transform ${p.iconTint}`}>
                    <Icon className="w-5 h-5" strokeWidth={2.5} />
                  </div>
                  <h3 className="font-display font-bold text-[14.5px] text-[#1D1E1C] leading-tight mb-1">{p.name}</h3>
                  <p className="text-[11.5px] text-[#4B504C] font-medium leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────────────────── AI + HUMAN ENGINE ──────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto py-20 w-full">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bento-lemon border text-[#1D1E1C] text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm">
            THE GROWTOPPER ENGINE
          </div>
          <h2 className="font-display text-[26px] md:text-[38px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3">
            AI Intelligence. <span className="brand-shimmer-hero font-black">Human Empathy.</span>
          </h2>
          <p className="text-[14px] text-[#5A5E5B] font-medium max-w-xl mx-auto">
            Technology alone can't motivate a teenager. Humans alone can't track millions of data points. We combine both.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {/* AI Brain Card — Periwinkle + White Bento */}
          <div className="rounded-[28px] bg-white border border-[#CCD4F3] shadow-[0_12px_36px_rgba(29,30,28,0.05)] p-7">
            <div className="w-12 h-12 bento-lavender border rounded-2xl flex items-center justify-center mb-5 shadow-sm">
              <Brain className="w-6 h-6 text-[#3B5BDB]" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bento-lavender border text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest mb-3">THE AI BRAIN</div>
            <h3 className="font-display text-[21px] font-black text-[#1D1E1C] mb-5">Precision Analysis</h3>
            <ul className="space-y-4">
              {[
                { Icon: Target,   text: "Analyzes the 30-min psychology & focus test to identify precise learning gaps." },
                { Icon: FileText, text: "Generates hyper-personalized, realistic daily study roadmaps." },
                { Icon: Activity, text: "Tracks habit streaks and automatically flags burnout risks." },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 bento-lavender border rounded-xl flex items-center justify-center shrink-0">
                    <item.Icon className="w-4 h-4 text-[#3B5BDB]" strokeWidth={2.25} />
                  </div>
                  <span className="text-[#4B504C] font-medium text-[13.5px] leading-relaxed pt-1">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Human Heart Card — Seafoam Mint + White Bento */}
          <div className="rounded-[28px] bg-white border border-[#B4E0D8] shadow-[0_12px_36px_rgba(29,30,28,0.05)] p-7">
            <div className="w-12 h-12 bento-mint border rounded-2xl flex items-center justify-center mb-5 shadow-sm">
              <Heart className="w-6 h-6 text-[#138F36]" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bento-mint border text-[#1D1E1C] text-[9.5px] font-black uppercase tracking-widest mb-3">THE HUMAN HEART</div>
            <h3 className="font-display text-[21px] font-black text-[#1D1E1C] mb-5">Empathy & Accountability</h3>
            <ul className="space-y-4">
              {[
                { Icon: Users,        text: "1-on-1 weekly video calls to review progress and remove blockers." },
                { Icon: Shield,       text: "Provides deep emotional support and builds real-world confidence." },
                { Icon: CheckCircle2, text: "Strict but friendly daily accountability to ensure the AI plan is executed." },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 bento-mint border rounded-xl flex items-center justify-center shrink-0">
                    <item.Icon className="w-4 h-4 text-[#138F36]" strokeWidth={2.25} />
                  </div>
                  <span className="text-[#4B504C] font-medium text-[13.5px] leading-relaxed pt-1">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ──────────────────── HOW THE SESSION WORKS ──────────────────── */}
      <section className="bg-white/85 border-t border-[#1D1E1C]/8 py-16">
        <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bento-sand border text-[#1D1E1C] text-[10px] font-black uppercase tracking-widest mb-4 shadow-sm">
              HOW IT WORKS
            </div>
            <h2 className="font-display text-[26px] md:text-[38px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-3">
              What happens on the call?
            </h2>
            <p className="text-[14px] text-[#5A5E5B] font-medium max-w-lg mx-auto">
              Three focused steps that give your child the clearest roadmap they've ever had.
            </p>
          </div>

          {/* 3-step Pastel Squared Bento Grid */}
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-16">
            {[
              { n: '01', Icon: BarChart, box: 'bento-mint', iconTint: 'text-[#138F36]', title: 'Identify The Problem', desc: "We decode the real picture of your child's journey from the AI SWOT test — no assumptions, just data-backed insights." },
              { n: '02', Icon: Target,   box: 'bento-lavender', iconTint: 'text-[#3B5BDB]', title: 'Strategic Correction', desc: "If we find flaws in execution or mindset, our mentor explains exactly how to strategically correct them with precision." },
              { n: '03', Icon: FileText, box: 'bento-sand', iconTint: 'text-[#B45309]', title: 'The Execution Roadmap', desc: "We map out the exact areas to work on to achieve desired goals and keep the student consistently ahead of trends." },
            ].map((step, i) => {
              const Icon = step.Icon;
              return (
                <div key={i} className={`${step.box} rounded-[26px] border p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all group`}>
                  <div className="flex items-center justify-between mb-5">
                    <span className="px-2.5 py-1 rounded-full bg-white text-[10px] font-black text-[#1D1E1C] tracking-widest border border-black/5 shadow-sm">{step.n}</span>
                    <div className={`w-10 h-10 bg-white border border-black/5 rounded-xl flex items-center justify-center shadow-sm ${step.iconTint}`}>
                      <Icon className="w-4.5 h-4.5" strokeWidth={2.25} />
                    </div>
                  </div>
                  <h4 className="font-display font-black text-[17px] text-[#1D1E1C] mb-2">{step.title}</h4>
                  <p className="text-[13px] text-[#4B504C] font-medium leading-relaxed">{step.desc}</p>
                </div>
              );
            })}
          </div>

          {/* CTA Banner — Screen 1 Seafoam Mint & Snow Bento */}
          <div className="rounded-[32px] bg-gradient-to-br from-[#FFFFFF] via-[#F2FAF8] to-[#D5EFEA] border border-[#B4E0D8] p-8 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto shadow-[0_14px_40px_rgba(29,30,28,0.05)]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bubble-prompt text-[10px] font-black uppercase tracking-widest mb-4">
                <Star className="w-3 h-3 fill-[#1CC84C] text-[#1CC84C]" /> One-Time Setup Fee
              </div>
              <h3 className="font-display text-[24px] md:text-[32px] font-black text-[#1D1E1C] leading-tight mb-2">
                Ready to see where your<br />child actually stands?
              </h3>
              <p className="text-[13.5px] text-[#4B504C] font-medium max-w-md leading-relaxed">
                Just 60 minutes of honest, data-backed clarity. No long-term commitments. No pressure.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0 w-full md:w-auto">
              <button
                onClick={handleBook}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full pill-btn-ink font-bold text-[14px] active:scale-95"
              >
                Book for ₹1 <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/pricing"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white border border-[#1D1E1C]/15 text-[#1D1E1C] font-bold text-[14px] hover:bg-[#E8ECFA] transition-colors shadow-sm"
              >
                View Plans <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer onRequestInvite={handleBook} />
    </div>
  );
}
