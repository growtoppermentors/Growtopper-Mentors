import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Camera,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Lightbulb,
  Mic,
  PenTool,
  Sparkles,
  TrendingUp,
  Volume2
} from 'lucide-react';

const AI_APP_URL = 'https://ai.growtopper.app';

const WHITEBOARD_TABS = {
  maths: {
    label: 'Maths',
    mentor: 'Ananya Ma\'am · Mathematics',
    title: 'Interactive Step-by-Step Graph',
    equation: 'y = (x - 1)(x - 3)',
    caption: 'Roots at x = 1 and x = 3 • Vertex (2, -1)',
    quote: '"Let\'s plot each root on the axis first, then trace the turning point together."'
  },
  physics: {
    label: 'Physics',
    mentor: 'Rohan Sir · Physics',
    title: 'Live Refraction & Optics Lab',
    equation: 'n₁ sin θ₁ = n₂ sin θ₂',
    caption: 'Glass prism dispersion • Wavelength bending',
    quote: '"Watch why violet slows down more than red as white light enters glass."'
  },
  chemistry: {
    label: 'Chemistry',
    mentor: 'Dr. Kavita Ma\'am · Chemistry',
    title: 'Visual Reaction Energy Curve',
    equation: 'NaHCO₃ + CH₃COOH → CO₂ ↑',
    caption: 'Exothermic curve • Activation peak (Ea)',
    quote: '"Once reactants cross the activation hill, products release heat and CO₂ bubbles!"'
  }
};

const AFTER_LOGIN_FEATURES = [
  {
    step: '01',
    tabTag: 'Mentors & AI Classroom',
    title: 'Talk Live with 12 Specialist Mentors',
    desc: 'Pick any school subject or life-skill mentor and start a two-way voice session with a real-time Auto Whiteboard that draws graphs and diagrams as they speak.',
    highlights: ['Live voice Q&A without typing', 'Switch between Call, Split & Board views'],
    cardStyle: 'bg-[#EEFBF7] border-[#BDE8D9]',
    badgeStyle: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    Icon: Mic
  },
  {
    step: '02',
    tabTag: 'Lesson & Camera Vision',
    title: 'Show Your Notebook or Upload PDFs',
    desc: 'Stuck on a homework problem? Point your phone/laptop camera directly at your notebook or upload any NCERT/board chapter PDF to unlock bite-sized step cards.',
    highlights: ['Simpler Example, Small Hint & Quick Check chips', 'Upload chapter PDFs or textbook photos'],
    cardStyle: 'bg-[#F8F3E6] border-[#E6D7B2]',
    badgeStyle: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    Icon: Camera
  },
  {
    step: '03',
    tabTag: 'Test & Practice Engine',
    title: 'Generate Custom Chapter Quizzes in 5 Sec',
    desc: 'Type any topic from Class 1 to 12, pick 5 to 20 questions, set Easy, Medium, or Hard (HOTS & Olympiad) level, and practice with instant hints or a live timer.',
    highlights: ['Practice Mode with guided hints', 'Timed Test Mode with instant scorecard'],
    cardStyle: 'bg-[#EFF2FC] border-[#CBD3F2]',
    badgeStyle: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    Icon: ClipboardCheck
  },
  {
    step: '04',
    tabTag: 'Study Log & Progress',
    title: 'Track Scores & Retry Weak Areas',
    desc: 'Every session, solved chapter, and quiz accuracy is automatically organized in your Study Log so you can revisit tricky concepts before school tests.',
    highlights: ['1-click Retry Weak Areas', 'Class 1–12 CBSE, ICSE & NCERT ready'],
    cardStyle: 'bg-[#FDF0F5] border-[#ECC5D5]',
    badgeStyle: 'bg-white text-[#9D174D] border-[#ECC5D5]',
    Icon: TrendingUp
  }
];

const MENTORS = [
  {
    id: 'ananya',
    name: 'Ananya Ma\'am',
    role: 'Mathematics Mentor',
    category: 'academic',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    pillStyle: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    visualType: 'maths',
    desc: 'Turns tricky sums into visual patterns using everyday examples like cricket run rates and train speeds.'
  },
  {
    id: 'rohan',
    name: 'Rohan Sir',
    role: 'Physics Mentor',
    category: 'academic',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    pillStyle: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    visualType: 'physics',
    desc: 'Connects laws of physics to cycle brakes, Diwali fairy lights, cricket swings, and ceiling fans.'
  },
  {
    id: 'kavita',
    name: 'Dr. Kavita Ma\'am',
    role: 'Chemistry Mentor',
    category: 'academic',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    pillStyle: 'bg-white text-[#9D174D] border-[#ECC5D5]',
    visualType: 'chem',
    desc: 'Explains reactions and bonding like kitchen recipes — lemon juice, baking soda, rusting, and salt crystals.'
  },
  {
    id: 'siddharth',
    name: 'Siddharth Sir',
    role: 'Biology Mentor',
    category: 'academic',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    pillStyle: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    visualType: 'bio',
    desc: 'Turns dense NCERT biology diagrams into clear stories about how cells, lungs, and plants work.'
  },
  {
    id: 'meera',
    name: 'Meera Ma\'am',
    role: 'History, Civics & Geography',
    category: 'academic',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    pillStyle: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    visualType: 'sst',
    desc: 'Maps history and civics into crisp cause-and-effect chains for standout long answers in board exams.'
  },
  {
    id: 'vikram',
    name: 'Vikram Sir',
    role: 'English & Computer Science',
    category: 'academic',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    pillStyle: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    visualType: 'cs',
    desc: 'Sharpens essay structure, grammar clarity, and coding logic with clean, bite-sized steps.'
  },
  {
    id: 'arjun',
    name: 'Arjun Sir',
    role: 'AI, Coding & Future Tech',
    category: 'skills',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    pillStyle: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    visualType: 'ai',
    desc: 'Demystifies AI, algorithms, and app-building through fun everyday logic — from cricket data to smart tools.'
  },
  {
    id: 'nidhi',
    name: 'Nidhi Ma\'am',
    role: 'Finance & Money Literacy',
    category: 'skills',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    pillStyle: 'bg-white text-[#9D174D] border-[#ECC5D5]',
    visualType: 'finance',
    desc: 'Makes saving, compounding, inflation, and digital payment safety simple using everyday budgets.'
  },
  {
    id: 'kabir',
    name: 'Kabir Sir',
    role: 'Business & Entrepreneurship',
    category: 'skills',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    pillStyle: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    visualType: 'biz',
    desc: 'Teaches how real businesses solve problems, price products, earn trust, and pitch winning ideas.'
  },
  {
    id: 'vedant',
    name: 'Acharya Vedant',
    role: 'Bhagavad Gita & Mind Clarity',
    category: 'skills',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    pillStyle: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    visualType: 'gita',
    desc: 'Brings timeless wisdom alive for students — turning calm focus and self-discipline into daily habits.'
  },
  {
    id: 'devraj',
    name: 'Coach Devraj',
    role: 'Sports & Peak Fitness',
    category: 'skills',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    pillStyle: 'bg-white text-[#9D174D] border-[#ECC5D5]',
    visualType: 'sports',
    desc: 'Coaches student athletes with structured stamina, nutrition, recovery, and fearless match mindset.'
  },
  {
    id: 'priya',
    name: 'Priya Ma\'am',
    role: 'Career Architect & Future Paths',
    category: 'skills',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    pillStyle: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    visualType: 'career',
    desc: 'Helps students explore careers across science, design, law, AI & global universities with clear steps.'
  }
];

const CLASSROOM_CHIPS = {
  simpler: {
    label: 'Simpler Example',
    reply: 'Picture x = 1 and x = 3 as two boundary cones — the exact lowest middle point is always x = 2.'
  },
  hint: {
    label: 'Small Hint',
    reply: 'Step 1: Find the midpoint (1 + 3) ÷ 2 = 2, then substitute x = 2 back into (x - 1)(x - 3).'
  },
  check: {
    label: 'Quick Check',
    reply: 'Your turn! If a curve touches x = 2 and x = 6, what is the x-coordinate of its vertex?'
  }
};

function SubjectVisual({ type }) {
  return (
    <div className="w-full h-36 rounded-2xl bg-white border border-black/8 flex items-center justify-center p-4 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />
      <svg viewBox="0 0 240 110" className="w-full h-full max-w-[220px] relative z-10" aria-hidden="true">
        {type === 'maths' && (
          <>
            <line x1="22" y1="78" x2="218" y2="78" stroke="#94A3B8" strokeWidth="1.5" />
            <line x1="120" y1="12" x2="120" y2="98" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M 54 20 Q 120 144 186 20" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            <circle cx="84" cy="78" r="4" fill="#111827" />
            <circle cx="156" cy="78" r="4" fill="#111827" />
            <circle cx="120" cy="82" r="5" fill="#1CC84C" stroke="#FFFFFF" strokeWidth="1.5" />
          </>
        )}
        {type === 'physics' && (
          <>
            <polygon points="120,16 74,90 166,90" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.4" />
            <line x1="20" y1="64" x2="94" y2="56" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
            <line x1="145" y1="54" x2="218" y2="48" stroke="#F59E0B" strokeWidth="2.2" />
            <line x1="145" y1="54" x2="218" y2="66" stroke="#1CC84C" strokeWidth="2.2" />
            <line x1="145" y1="54" x2="216" y2="84" stroke="#6366F1" strokeWidth="2.2" />
          </>
        )}
        {type === 'chem' && (
          <>
            <polygon points="90,26 112,39 112,65 90,78 68,65 68,39" fill="#FDF2F8" stroke="#DB2777" strokeWidth="2.4" />
            <circle cx="90" cy="52" r="10" fill="none" stroke="#DB2777" strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="112" y1="52" x2="144" y2="52" stroke="#111827" strokeWidth="2" />
            <polygon points="164,28 144,82 184,82" fill="#ECFDF5" stroke="#059669" strokeWidth="2.4" />
            <circle cx="164" cy="64" r="4" fill="#1CC84C" />
          </>
        )}
        {type === 'bio' && (
          <>
            <ellipse cx="96" cy="55" rx="46" ry="30" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.4" />
            <circle cx="92" cy="55" r="11" fill="#C7D2FE" stroke="#4F46E5" strokeWidth="2" />
            <path d="M 156 80 Q 178 24 204 42 Q 192 84 156 80 Z" fill="#DCFCE7" stroke="#16A34A" strokeWidth="2.2" />
            <line x1="164" y1="74" x2="192" y2="48" stroke="#16A34A" strokeWidth="1.6" />
          </>
        )}
        {type === 'sst' && (
          <>
            <circle cx="88" cy="55" r="32" fill="#ECFEFF" stroke="#0284C7" strokeWidth="2.4" />
            <ellipse cx="88" cy="55" rx="14" ry="32" fill="none" stroke="#0284C7" strokeWidth="1.6" />
            <line x1="56" y1="55" x2="120" y2="55" stroke="#0284C7" strokeWidth="1.6" />
            <rect x="138" y="30" width="66" height="14" rx="7" fill="#D5EFEA" />
            <rect x="138" y="52" width="52" height="14" rx="7" fill="#F2EAD0" />
            <rect x="138" y="74" width="60" height="14" rx="7" fill="#E8ECFA" />
          </>
        )}
        {type === 'cs' && (
          <>
            <rect x="34" y="22" width="68" height="26" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
            <rect x="138" y="22" width="68" height="26" rx="8" fill="#EEF2FF" stroke="#6366F1" strokeWidth="2" />
            <rect x="86" y="66" width="68" height="26" rx="8" fill="#111827" />
            <line x1="102" y1="35" x2="138" y2="35" stroke="#64748B" strokeWidth="2" />
            <line x1="120" y1="35" x2="120" y2="66" stroke="#64748B" strokeWidth="2" />
            <text x="120" y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">&lt;logic /&gt;</text>
          </>
        )}
        {type === 'ai' && (
          <>
            <rect x="28" y="14" width="184" height="82" rx="14" fill="#0F172A" />
            <circle cx="68" cy="38" r="7" fill="#38BDF8" />
            <circle cx="68" cy="72" r="7" fill="#38BDF8" />
            <circle cx="120" cy="55" r="9" fill="#1CC84C" />
            <circle cx="172" cy="38" r="7" fill="#A855F7" />
            <circle cx="172" cy="72" r="7" fill="#A855F7" />
            <line x1="74" y1="40" x2="112" y2="53" stroke="#38BDF8" strokeWidth="2" />
            <line x1="74" y1="70" x2="112" y2="57" stroke="#38BDF8" strokeWidth="2" />
            <line x1="128" y1="53" x2="166" y2="40" stroke="#A855F7" strokeWidth="2" />
            <line x1="128" y1="57" x2="166" y2="70" stroke="#A855F7" strokeWidth="2" />
          </>
        )}
        {type === 'finance' && (
          <>
            <rect x="46" y="64" width="22" height="28" rx="5" fill="#FDE68A" />
            <rect x="78" y="48" width="22" height="44" rx="5" fill="#F59E0B" />
            <rect x="110" y="28" width="22" height="64" rx="5" fill="#1CC84C" />
            <circle cx="172" cy="55" r="24" fill="#FFFBEB" stroke="#D97706" strokeWidth="2.4" />
            <text x="172" y="63" textAnchor="middle" fontSize="22" fontWeight="800" fill="#B45309">₹</text>
          </>
        )}
        {type === 'biz' && (
          <>
            <circle cx="80" cy="55" r="28" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2.2" />
            <circle cx="80" cy="55" r="15" fill="none" stroke="#F59E0B" strokeWidth="2" />
            <circle cx="80" cy="55" r="6" fill="#EA580C" />
            <polyline points="128,78 156,56 176,64 206,30" fill="none" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="206" cy="30" r="5" fill="#16A34A" />
          </>
        )}
        {type === 'gita' && (
          <>
            <circle cx="120" cy="55" r="34" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="5 4" />
            <circle cx="120" cy="55" r="21" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
            <circle cx="120" cy="55" r="8" fill="#EA580C" />
          </>
        )}
        {type === 'sports' && (
          <>
            <rect x="30" y="14" width="180" height="82" rx="14" fill="#111827" />
            <rect x="54" y="62" width="16" height="22" rx="4" fill="#22C55E" />
            <rect x="82" y="46" width="16" height="38" rx="4" fill="#EAB308" />
            <rect x="110" y="30" width="16" height="54" rx="4" fill="#EF4444" />
            <circle cx="166" cy="55" r="18" fill="none" stroke="#38BDF8" strokeWidth="3" strokeDasharray="84 30" />
            <text x="166" y="59" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">98%</text>
          </>
        )}
        {type === 'career' && (
          <>
            <polyline points="40,80 92,62 144,44 198,24" fill="none" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="40" cy="80" r="5" fill="#93C5FD" stroke="#2563EB" strokeWidth="2" />
            <circle cx="92" cy="62" r="5" fill="#93C5FD" stroke="#2563EB" strokeWidth="2" />
            <circle cx="144" cy="44" r="5" fill="#93C5FD" stroke="#2563EB" strokeWidth="2" />
            <circle cx="198" cy="24" r="7" fill="#1CC84C" stroke="#FFFFFF" strokeWidth="2" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function AiMentorPage({ onRequestInvite }) {
  usePageMeta({
    title: '1-1 AI Mentor | Voice Lessons, Live Whiteboard & Practice Tests | Growtopper',
    description:
      'Discover what students get inside Growtopper 1-1 AI Mentor for Class 1–12: live voice tutoring across 12 subjects, interactive whiteboard, notebook camera help, and instant mock tests.',
    canonicalPath: '/aimentor',
    ogImage: '/og-home.png?v=3'
  });

  const [activeBoardTab, setActiveBoardTab] = useState('maths');
  const [mentorFilter, setMentorFilter] = useState('all');
  const [activeChip, setActiveChip] = useState('simpler');

  const board = WHITEBOARD_TABS[activeBoardTab];
  const filteredMentors =
    mentorFilter === 'all' ? MENTORS : MENTORS.filter((m) => m.category === mentorFilter);

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#111827] font-sans allow-select flex flex-col">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="flex-1 pt-24 sm:pt-28 pb-12">
        {/* 1. CLEAN RESPONSIVE HERO + INTERACTIVE BOARD */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-14 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#B4E0D8] shadow-sm mb-5">
                <span className="w-2 h-2 rounded-full bg-[#1CC84C]" />
                <span className="text-[11px] font-extrabold tracking-widest uppercase text-[#0F5132]">
                  Class 1–12 • CBSE • ICSE • NCERT
                </span>
              </div>

              <h1 className="font-display text-[32px] sm:text-[42px] lg:text-[48px] font-black text-[#111827] leading-[1.08] tracking-tight mb-4">
                Your 1-on-1 AI Mentor for{' '}
                <span className="text-[#0F7A3A]">School &amp; Life Skills.</span>
              </h1>

              <p className="text-[15px] sm:text-[16.5px] font-medium text-[#374151] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7">
                Log in to unlock live voice tutoring, a step-by-step interactive whiteboard, notebook camera help, and instant chapter practice tests—built cleanly for Indian students.
              </p>

              {/* High-Contrast Clean CTAs (Zero URLs inside button labels) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 mb-7">
                <a
                  href={AI_APP_URL}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111827] hover:bg-black text-white font-display font-extrabold text-[15px] shadow-[0_12px_28px_rgba(17,24,39,0.2)] transition-all"
                >
                  Log In <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#after-login"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 text-[#111827] font-bold text-[14.5px] shadow-sm transition-all"
                >
                  See What&apos;s Inside
                </a>
              </div>

              {/* Clean 3-Stat Row (Responsive across Mobile, Tablet, Desktop) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-lg mx-auto lg:mx-0">
                <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-3 text-left">
                  <div className="font-display font-black text-[14px] text-[#111827]">12 Mentors</div>
                  <div className="text-[11.5px] font-bold text-[#0F5132]">Subjects &amp; Life Skills</div>
                </div>
                <div className="rounded-2xl bg-[#FEF9C3]/70 border border-[#FDE68A] px-4 py-3 text-left">
                  <div className="font-display font-black text-[14px] text-[#111827]">Voice + Camera</div>
                  <div className="text-[11.5px] font-bold text-[#854D0E]">Live Doubt Solving</div>
                </div>
                <div className="rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] px-4 py-3 text-left">
                  <div className="font-display font-black text-[14px] text-[#111827]">Mock Tests</div>
                  <div className="text-[11.5px] font-bold text-[#1E3A8A]">Instant Chapter Quizzes</div>
                </div>
              </div>
            </div>

            {/* Interactive Whiteboard Showcase Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[28px] bg-white border border-slate-200/90 shadow-[0_18px_48px_rgba(17,24,39,0.07)] p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F5132]">
                      {board.caption}
                    </div>
                    <h2 className="font-display font-black text-[17px] text-[#111827]">
                      {board.title}
                    </h2>
                  </div>

                  <div className="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200 self-start sm:self-auto">
                    {Object.entries(WHITEBOARD_TABS).map(([key, tab]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveBoardTab(key)}
                        className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                          activeBoardTab === key
                            ? 'bg-[#111827] text-white shadow-sm'
                            : 'text-[#374151] hover:text-[#111827]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clean Whiteboard Surface */}
                <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 mb-4">
                  <div className="inline-block px-3 py-1 rounded-lg bg-white border border-slate-200 font-mono text-xs sm:text-sm font-bold text-[#111827] mb-3">
                    {board.equation}
                  </div>

                  {activeBoardTab === 'maths' && (
                    <svg viewBox="0 0 360 160" className="w-full h-auto" aria-label="Parabola graph preview">
                      <line x1="28" y1="110" x2="332" y2="110" stroke="#94A3B8" strokeWidth="1.5" />
                      <line x1="180" y1="14" x2="180" y2="145" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 4" />
                      <path d="M 90 18 Q 180 225 270 18" fill="none" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
                      <circle cx="130" cy="110" r="4.5" fill="#111827" />
                      <circle cx="230" cy="110" r="4.5" fill="#111827" />
                      <circle cx="180" cy="118" r="5.5" fill="#1CC84C" stroke="#FFFFFF" strokeWidth="2" />
                      <text x="112" y="128" fontSize="11" fontWeight="700" fill="#334155">x = 1</text>
                      <text x="225" y="128" fontSize="11" fontWeight="700" fill="#334155">x = 3</text>
                      <text x="180" y="148" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#111827">vertex (2, -1)</text>
                    </svg>
                  )}

                  {activeBoardTab === 'physics' && (
                    <svg viewBox="0 0 360 160" className="w-full h-auto" aria-label="Optics prism refraction preview">
                      <polygon points="180,20 116,130 244,130" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
                      <line x1="36" y1="90" x2="144" y2="80" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
                      <line x1="144" y1="80" x2="212" y2="75" stroke="#F59E0B" strokeWidth="2.4" />
                      <line x1="212" y1="75" x2="322" y2="96" stroke="#EF4444" strokeWidth="2.2" />
                      <line x1="212" y1="75" x2="320" y2="114" stroke="#16A34A" strokeWidth="2.2" />
                      <line x1="212" y1="75" x2="316" y2="132" stroke="#6366F1" strokeWidth="2.2" />
                      <text x="180" y="150" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#111827">
                        Snell&apos;s Law &amp; Light Dispersion
                      </text>
                    </svg>
                  )}

                  {activeBoardTab === 'chemistry' && (
                    <svg viewBox="0 0 360 160" className="w-full h-auto" aria-label="Reaction energy curve preview">
                      <line x1="36" y1="132" x2="330" y2="132" stroke="#94A3B8" strokeWidth="1.5" />
                      <path
                        d="M 48 84 L 105 84 C 145 84, 160 28, 190 28 C 220 28, 235 114, 275 114 L 322 114"
                        fill="none"
                        stroke="#7C3AED"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <circle cx="190" cy="28" r="5" fill="#1CC84C" />
                      <text x="190" y="17" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F5132">Activation Energy</text>
                      <text x="76" y="74" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">Reactants</text>
                      <text x="292" y="104" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">Products</text>
                    </svg>
                  )}
                </div>

                {/* High-Contrast Mentor Quote Strip */}
                <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#111827] text-white flex items-center justify-center shrink-0">
                    <Volume2 className="w-4 h-4 text-[#4ADE80]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-[#0F5132]">{board.mentor}</div>
                    <p className="text-xs font-semibold text-[#111827] leading-snug">{board.quote}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WHAT STUDENTS CAN DO RIGHT AFTER LOG IN (2x2 Bento Explainers) */}
        <section id="after-login" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" /> Inside Your Student Workspace
            </div>
            <h2 className="font-display text-[28px] sm:text-[36px] font-black text-[#111827] tracking-tight leading-[1.12] mb-2.5">
              Everything you can do right after logging in
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4B5563] font-medium">
              Built cleanly around four focused study modes so students learn faster without distraction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {AFTER_LOGIN_FEATURES.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.step}
                  className={`rounded-[26px] border p-6 sm:p-7 flex flex-col justify-between shadow-sm ${item.cardStyle}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-extrabold ${item.badgeStyle}`}
                      >
                        <Icon className="w-3.5 h-3.5" /> {item.tabTag}
                      </span>
                      <span className="font-display font-black text-lg text-[#111827]/35">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-display text-[20px] sm:text-[22px] font-black text-[#111827] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] sm:text-[14px] text-[#374151] font-medium leading-relaxed mb-5">
                      {item.desc}
                    </p>
                  </div>

                  <div className="space-y-2 pt-4 border-t border-black/8">
                    {item.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2 text-xs font-bold text-[#111827]">
                        <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. INTERACTIVE HELPER & HOMEWORK PREVIEW */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-20">
          <div className="rounded-[28px] bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3">
                  <PenTool className="w-3.5 h-3.5" /> Interactive Doubt Controls
                </div>
                <h2 className="font-display text-[24px] sm:text-[28px] font-black text-[#111827] leading-tight mb-2.5">
                  Never feel shy to ask for a simpler explanation.
                </h2>
                <p className="text-sm text-[#4B5563] font-medium leading-relaxed mb-5">
                  Every mentor responds smoothly at your speed. Try clicking the instant helper chips students use inside live classrooms:
                </p>

                <a
                  href={AI_APP_URL}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111827] hover:bg-black text-white text-sm font-extrabold transition-colors"
                >
                  Open Live Classroom <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 sm:p-5">
                <div className="flex flex-wrap gap-2 mb-4">
                  {Object.entries(CLASSROOM_CHIPS).map(([key, chip]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveChip(key)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold border transition-all ${
                        activeChip === key
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-white text-[#111827] border-slate-300 hover:border-[#111827]'
                      }`}
                    >
                      <Lightbulb className="w-3.5 h-3.5" />
                      {chip.label}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl bg-white border border-slate-200 p-4 text-sm text-[#111827] font-semibold leading-relaxed mb-3">
                  <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0F5132] mb-1">
                    Mentor Response Preview
                  </span>
                  <p>{CLASSROOM_CHIPS[activeChip].reply}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#374151]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200">
                    <FileText className="w-3.5 h-3.5 text-[#0F5132]" /> Upload Chapter PDF
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200">
                    <Camera className="w-3.5 h-3.5 text-[#0F5132]" /> Scan Notebook Photo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ALL 12 SPECIALIST TRACKS (Clean Subject Graphics — Zero Weird Cartoon Faces) */}
        <section id="mentors-grid" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
                <BookOpen className="w-3.5 h-3.5" /> 6 School Subjects + 6 Life &amp; Future Tracks
              </div>
              <h2 className="font-display text-[26px] sm:text-[34px] font-black text-[#111827] tracking-tight leading-tight">
                12 Mentors Ready Whenever You Log In
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl sm:rounded-full border border-slate-200 shadow-sm self-start">
              {[
                { id: 'all', label: 'All (12)' },
                { id: 'academic', label: 'School Subjects (6)' },
                { id: 'skills', label: 'Life & Future Skills (6)' }
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setMentorFilter(pill.id)}
                  className={`px-3.5 py-1.5 rounded-xl sm:rounded-full text-xs font-extrabold transition-all ${
                    mentorFilter === pill.id
                      ? 'bg-[#111827] text-white shadow-sm'
                      : 'text-[#374151] hover:text-[#111827]'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMentors.map((mentor) => (
              <div
                key={mentor.id}
                className={`rounded-[24px] border p-4 sm:p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-all ${mentor.cardBg}`}
              >
                <div>
                  <div className="mb-4">
                    <SubjectVisual type={mentor.visualType} />
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <h3 className="font-display font-black text-[17px] text-[#111827] truncate">
                        {mentor.name}
                      </h3>
                      <BadgeCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                    </div>
                    <span
                      className={`text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full border shrink-0 ${mentor.pillStyle}`}
                    >
                      1-1 Mentor
                    </span>
                  </div>

                  <div className="text-xs font-extrabold text-[#0F5132] mb-2">{mentor.role}</div>
                  <p className="text-[13px] text-[#374151] font-medium leading-relaxed mb-4">
                    {mentor.desc}
                  </p>
                </div>

                <a
                  href={AI_APP_URL}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-extrabold transition-colors"
                >
                  Start Session <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 5. FINAL HIGH-CONTRAST LAUNCH CTA CARD */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-8">
          <div className="rounded-[28px] bg-[#111827] text-white p-7 sm:p-10 shadow-[0_20px_50px_rgba(17,24,39,0.2)] flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-[11px] font-extrabold uppercase tracking-wider mb-3">
                Class 1–12 • Free One-Tap Entry
              </div>
              <h2 className="font-display text-[26px] sm:text-[34px] font-black text-white leading-tight mb-2">
                Ready to start your first 1-on-1 lesson?
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-300 font-medium leading-relaxed">
                Sign in with Google or Email to meet all 12 mentors, open your interactive whiteboard, and generate custom practice tests.
              </p>
            </div>

            <a
              href={AI_APP_URL}
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white hover:bg-[#ECFDF5] text-[#111827] font-display font-black text-[15px] shadow-lg transition-all"
            >
              Log In Now <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
