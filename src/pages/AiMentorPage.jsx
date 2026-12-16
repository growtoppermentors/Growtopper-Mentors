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
  ShieldCheck,
  TrendingUp,
  Volume2,
  XCircle
} from 'lucide-react';

const AI_APP_URL = 'https://ai.growtopper.app';

const WHITEBOARD_TABS = {
  maths: {
    label: 'Maths',
    mentor: 'Ananya Ma\'am · Maths',
    equation: 'y = (x - 1)(x - 3)',
    note: 'draws as she speaks!',
    quote: '"Roots are x = 1 and x = 3 — so the turning point sits right in the middle at (2, -1)."'
  },
  physics: {
    label: 'Physics',
    mentor: 'Rohan Sir · Physics',
    equation: 'n₁ sin θ₁ = n₂ sin θ₂',
    note: 'live ray diagram!',
    quote: '"Watch violet bend sharpest as white light enters the glass prism."'
  },
  chemistry: {
    label: 'Chemistry',
    mentor: 'Dr. Kavita · Chemistry',
    equation: 'NaHCO₃ + CH₃COOH → CO₂ ↑',
    note: 'clear step logic!',
    quote: '"Once reactants cross the activation hill, CO₂ gas bubbles out fast!"'
  }
};

const PARENT_COMPARISON = [
  {
    topic: '10 PM Homework Doubts',
    oldWay: 'Wait till tomorrow\'s tuition or get stuck alone.',
    newWay: 'Voice mentor & notebook camera guide every step 24×7.'
  },
  {
    topic: 'Video Lecture Apps',
    oldWay: 'Passive watching — easy to zone out and forget.',
    newWay: 'Auto-drawing whiteboard + Quick Checks build real logic.'
  },
  {
    topic: 'Parent Visibility',
    oldWay: '₹30,000+ spent with zero clarity on weak chapters.',
    newWay: 'Instant chapter tests + Study Log flag weak topics early.'
  },
  {
    topic: 'Beyond Textbooks',
    oldWay: 'Pure ratta — no AI, finance, or career clarity.',
    newWay: '6 school subjects + 6 life, AI, money & career mentors.'
  }
];

const WORKSPACE_PILLARS = [
  {
    num: '01',
    tag: 'Live Voice',
    title: 'Talk Like a Real 1-on-1 Class',
    desc: 'Speak doubts out loud while the board sketches live.',
    bg: 'bg-[#EEFBF7] border-[#BDE8D9]',
    pill: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    Icon: Mic
  },
  {
    num: '02',
    tag: 'Camera Scan',
    title: 'Point at Any Notebook Sum',
    desc: 'Scan handwritten sums or upload chapter PDFs for hints.',
    bg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    pill: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    Icon: Camera
  },
  {
    num: '03',
    tag: 'Custom Tests',
    title: '5-Second Chapter Quizzes',
    desc: 'Pick 5–20 Qs in Easy, Medium, or HOTS board level.',
    bg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    pill: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    Icon: ClipboardCheck
  },
  {
    num: '04',
    tag: 'Study Log',
    title: 'Track & Fix Weak Topics',
    desc: 'Every score logs cleanly so revision targets weak spots.',
    bg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    pill: 'bg-white text-[#9D174D] border-[#ECC5D5]',
    Icon: TrendingUp
  }
];

const MENTORS = [
  {
    id: 'ananya',
    name: 'Ananya Ma\'am',
    role: 'Mathematics',
    category: 'academic',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    pillStyle: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    visualType: 'maths',
    desc: 'Visual graphs & cricket/train math shortcuts.'
  },
  {
    id: 'rohan',
    name: 'Rohan Sir',
    role: 'Physics',
    category: 'academic',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    pillStyle: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    visualType: 'physics',
    desc: 'Everyday physics via fans, swings & optics.'
  },
  {
    id: 'kavita',
    name: 'Dr. Kavita Ma\'am',
    role: 'Chemistry',
    category: 'academic',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    pillStyle: 'bg-white text-[#9D174D] border-[#ECC5D5]',
    visualType: 'chem',
    desc: 'Equations & reactions made crystal clear.'
  },
  {
    id: 'siddharth',
    name: 'Siddharth Sir',
    role: 'Biology',
    category: 'academic',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    pillStyle: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    visualType: 'bio',
    desc: 'NCERT cells & diagrams turned into stories.'
  },
  {
    id: 'meera',
    name: 'Meera Ma\'am',
    role: 'History, Civics & Geo',
    category: 'academic',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    pillStyle: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    visualType: 'sst',
    desc: 'Crisp cause-effect maps for full exam marks.'
  },
  {
    id: 'vikram',
    name: 'Vikram Sir',
    role: 'English & Comp. Science',
    category: 'academic',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    pillStyle: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    visualType: 'cs',
    desc: 'Sharper essays, grammar & clean coding.'
  },
  {
    id: 'arjun',
    name: 'Arjun Sir',
    role: 'AI & Future Tech',
    category: 'skills',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    pillStyle: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    visualType: 'ai',
    desc: 'How AI & smart apps actually work.'
  },
  {
    id: 'nidhi',
    name: 'Nidhi Ma\'am',
    role: 'Finance & Money',
    category: 'skills',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    pillStyle: 'bg-white text-[#9D174D] border-[#ECC5D5]',
    visualType: 'finance',
    desc: 'Saving, compounding & smart rupee habits.'
  },
  {
    id: 'kabir',
    name: 'Kabir Sir',
    role: 'Business & Startups',
    category: 'skills',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    pillStyle: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    visualType: 'biz',
    desc: 'Product thinking, pricing & pitching.'
  },
  {
    id: 'vedant',
    name: 'Acharya Vedant',
    role: 'Gita & Mind Focus',
    category: 'skills',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    pillStyle: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    visualType: 'gita',
    desc: 'Calm exam focus & self-discipline habits.'
  },
  {
    id: 'devraj',
    name: 'Coach Devraj',
    role: 'Sports & Fitness',
    category: 'skills',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    pillStyle: 'bg-white text-[#9D174D] border-[#ECC5D5]',
    visualType: 'sports',
    desc: 'Stamina, nutrition & match-day grit.'
  },
  {
    id: 'priya',
    name: 'Priya Ma\'am',
    role: 'Career Architect',
    category: 'skills',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    pillStyle: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    visualType: 'career',
    desc: 'Clear roadmaps from Grade 6–12 to top careers.'
  }
];

const CLASSROOM_CHIPS = {
  simpler: {
    label: 'Simpler Example',
    reply: 'Think of roots x = 1 and x = 3 as two wickets — the center point is always x = 2.'
  },
  hint: {
    label: 'Small Hint',
    reply: 'Find midpoint (1 + 3) ÷ 2 = 2, then put x = 2 back into (x - 1)(x - 3).'
  },
  check: {
    label: 'Quick Check',
    reply: 'If a parabola touches x = 2 and x = 6, what is the x-value of its vertex?'
  }
};

function SubjectVisual({ type }) {
  return (
    <div className="w-full h-28 rounded-2xl bg-white border border-black/8 flex items-center justify-center p-3 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-35 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '14px 14px'
        }}
      />
      <svg viewBox="0 0 240 110" className="w-full h-full max-w-[200px] relative z-10" aria-hidden="true">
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
    title: '1-1 AI Mentor | Grades 6–12 Live Voice & Whiteboard Learning | Growtopper',
    description:
      'Growtopper 1-1 AI Mentor for Grades 6–12 (CBSE, ICSE, NCERT). Live voice doubts, camera homework help, interactive whiteboard, and chapter quizzes.',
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
    <div className="min-h-[100dvh] bg-transparent text-[#111827] font-['Outfit',sans-serif] allow-select flex flex-col">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="flex-1 pt-24 sm:pt-28 pb-28">
        {/* 1. WOW CENTERED HERO + FLOATING LIVE CLASSROOM SHOWCASE */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-24 relative">
          {/* Ambient Pastel Halo */}
          <div
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl h-72 rounded-full opacity-55 blur-[90px]"
            style={{
              background:
                'radial-gradient(circle at 30% 40%, #A7F3D0 0%, transparent 55%), radial-gradient(circle at 75% 50%, #C7D2FE 0%, transparent 55%)'
            }}
          />

          <div className="relative z-10 text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#B4E0D8] shadow-sm mb-4">
              <span className="w-2 h-2 rounded-full bg-[#1CC84C] animate-pulse" />
              <span className="text-[10.5px] sm:text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#0F5132]">
                Grades 6–12 • CBSE • ICSE • NCERT
              </span>
            </div>

            <div className="font-['Caveat',cursive] text-[22px] sm:text-[26px] text-[#0F7A3A] leading-none mb-2">
              Personal home tutor — right inside your device
            </div>

            <h1 className="text-[36px] sm:text-[50px] lg:text-[58px] font-black text-[#111827] leading-[1.04] tracking-tight mb-4">
              Your{' '}
              <span className="font-['Playfair_Display',Georgia,serif] italic font-bold text-[#0F7A3A]">
                1-on-1
              </span>{' '}
              AI Mentor for Marks &amp; Confidence.
            </h1>

            <p className="text-[15px] sm:text-[17.5px] font-medium text-[#374151] max-w-xl mx-auto leading-relaxed">
              Voice doubt-solving, notebook camera scanning &amp; live step-by-step whiteboards—built cleanly for Indian parents and students.
            </p>
          </div>

          {/* WOW Floating Student Workspace Mockup Window */}
          <div className="relative z-10 max-w-5xl mx-auto rounded-[28px] sm:rounded-[34px] bg-white border border-slate-200/90 shadow-[0_28px_75px_rgba(17,24,39,0.11)] overflow-hidden">
            {/* Top App Chrome Bar */}
            <div className="px-4 sm:px-6 py-3 bg-[#F8FAFC] border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1CC84C]" />
                <span className="text-xs font-extrabold text-[#111827]">
                  Growtopper AI Classroom
                </span>
                <span className="hidden sm:inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[#0F5132]">
                  3-Day Free Trial
                </span>
              </div>

              <div className="flex items-center gap-1.5 bg-white p-1 rounded-full border border-slate-200">
                {Object.entries(WHITEBOARD_TABS).map(([key, tab]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveBoardTab(key)}
                    className={`px-3 py-1 rounded-full text-xs font-extrabold transition-all ${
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

            {/* Split Workspace Body */}
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left 7 cols: Live Whiteboard */}
              <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-block px-3 py-1 rounded-lg bg-white border border-slate-200 font-mono text-xs sm:text-sm font-bold text-[#111827]">
                      {board.equation}
                    </span>
                    <span className="font-['Caveat',cursive] text-[19px] text-[#0F7A3A]">
                      {board.note}
                    </span>
                  </div>

                  {activeBoardTab === 'maths' && (
                    <svg viewBox="0 0 360 155" className="w-full h-auto" aria-label="Parabola whiteboard preview">
                      <line x1="28" y1="108" x2="332" y2="108" stroke="#94A3B8" strokeWidth="1.5" />
                      <line x1="180" y1="14" x2="180" y2="142" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 4" />
                      <path d="M 90 18 Q 180 220 270 18" fill="none" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
                      <circle cx="130" cy="108" r="4.5" fill="#111827" />
                      <circle cx="230" cy="108" r="4.5" fill="#111827" />
                      <circle cx="180" cy="116" r="5.5" fill="#1CC84C" stroke="#FFFFFF" strokeWidth="2" />
                      <text x="112" y="126" fontSize="11" fontWeight="700" fill="#334155">x = 1</text>
                      <text x="225" y="126" fontSize="11" fontWeight="700" fill="#334155">x = 3</text>
                      <text x="180" y="145" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#111827">vertex (2, -1)</text>
                    </svg>
                  )}

                  {activeBoardTab === 'physics' && (
                    <svg viewBox="0 0 360 155" className="w-full h-auto" aria-label="Optics prism refraction preview">
                      <polygon points="180,18 116,126 244,126" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2.5" />
                      <line x1="36" y1="88" x2="144" y2="78" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
                      <line x1="144" y1="78" x2="212" y2="73" stroke="#F59E0B" strokeWidth="2.4" />
                      <line x1="212" y1="73" x2="322" y2="94" stroke="#EF4444" strokeWidth="2.2" />
                      <line x1="212" y1="73" x2="320" y2="112" stroke="#16A34A" strokeWidth="2.2" />
                      <line x1="212" y1="73" x2="316" y2="128" stroke="#6366F1" strokeWidth="2.2" />
                      <text x="180" y="146" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#111827">
                        Snell&apos;s Law &amp; Light Dispersion
                      </text>
                    </svg>
                  )}

                  {activeBoardTab === 'chemistry' && (
                    <svg viewBox="0 0 360 155" className="w-full h-auto" aria-label="Reaction energy curve preview">
                      <line x1="36" y1="128" x2="330" y2="128" stroke="#94A3B8" strokeWidth="1.5" />
                      <path
                        d="M 48 82 L 105 82 C 145 82, 160 26, 190 26 C 220 26, 235 110, 275 110 L 322 110"
                        fill="none"
                        stroke="#7C3AED"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />
                      <circle cx="190" cy="26" r="5" fill="#1CC84C" />
                      <text x="190" y="16" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F5132">Activation Energy</text>
                      <text x="76" y="72" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">Reactants</text>
                      <text x="292" y="100" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">Products</text>
                    </svg>
                  )}
                </div>

                {/* Live Voice Strip */}
                <div className="mt-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] px-3.5 py-2.5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#111827] text-white flex items-center justify-center shrink-0">
                    <Volume2 className="w-4 h-4 text-[#4ADE80]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-extrabold text-[#0F5132]">{board.mentor}</div>
                    <p className="text-xs font-semibold text-[#111827] leading-snug">{board.quote}</p>
                  </div>
                </div>
              </div>

              {/* Right 5 cols: 3 Crisp Live Product Actions at a Glance */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                <div className="rounded-2xl bg-[#EEFBF7] border border-[#BDE8D9] p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#BDE8D9] text-[#0F5132] flex items-center justify-center shrink-0">
                    <Mic className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-black text-sm text-[#111827]">Ask by Voice</div>
                    <p className="text-xs font-medium text-[#374151] mt-0.5">
                      Talk naturally — board draws every step live.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAF5E8] border border-[#E6D7B2] p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E6D7B2] text-[#7C4A03] flex items-center justify-center shrink-0">
                    <Camera className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-black text-sm text-[#111827]">Scan Notebook</div>
                    <p className="text-xs font-medium text-[#374151] mt-0.5">
                      Show any sum or PDF chapter for instant hints.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#EFF2FC] border border-[#CBD3F2] p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#CBD3F2] text-[#1E3A8A] flex items-center justify-center shrink-0">
                    <ClipboardCheck className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-black text-sm text-[#111827]">5-Sec Chapter Quiz</div>
                    <p className="text-xs font-medium text-[#374151] mt-0.5">
                      Practice weak topics before unit &amp; board exams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CRYSTAL-CLEAR PARENT SECTION: OLD STRUGGLE VS GROWTOPPER AI */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16 md:pb-20">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" /> Why Parents &amp; Students Switch
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-black text-[#111827] tracking-tight leading-tight mb-2">
              Real Study Problems.{' '}
              <span className="font-['Playfair_Display',Georgia,serif] italic font-bold text-[#0F7A3A]">
                Clear Solutions.
              </span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4B5563] font-medium">
              Compare regular tuitions and video apps against a dedicated 1-on-1 AI Mentor.
            </p>
          </div>

          <div className="rounded-[28px] bg-white border border-slate-200/90 shadow-sm overflow-hidden">
            {/* Table Column Header */}
            <div className="hidden md:grid grid-cols-12 bg-[#111827] text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3.5">
              <div className="col-span-3">Daily Challenge</div>
              <div className="col-span-4 text-rose-200">Regular Coaching / Apps</div>
              <div className="col-span-5 text-[#4ADE80]">Growtopper AI Mentor</div>
            </div>

            <div className="divide-y divide-slate-200/80">
              {PARENT_COMPARISON.map((row) => (
                <div
                  key={row.topic}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2.5 md:gap-4 px-5 sm:px-6 py-4 sm:py-5 items-center"
                >
                  <div className="md:col-span-3 font-black text-[15px] text-[#111827]">
                    {row.topic}
                  </div>

                  <div className="md:col-span-4 flex items-start gap-2 text-[13px] font-medium text-[#6B7280]">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{row.oldWay}</span>
                  </div>

                  <div className="md:col-span-5 flex items-start gap-2 text-[13.5px] font-bold text-[#0F5132] bg-[#ECFDF5] border border-[#A7F3D0]/70 rounded-xl px-3.5 py-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F5132] shrink-0 mt-0.5" />
                    <span>{row.newWay}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Compact Parent Trust Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mt-5">
            {[
              '100% Safe & Ad-Free Space',
              'Teaches Logic — Never Blind Copying',
              'CBSE • ICSE • State NCERT (Grades 6–12)'
            ].map((trust) => (
              <span
                key={trust}
                className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-bold text-[#111827] shadow-sm"
              >
                ✓ {trust}
              </span>
            ))}
          </div>
        </section>

        {/* 3. HOW IT WORKS IN 4 CLEAN STEPS + HINT DEMO */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-20">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-[26px] sm:text-[34px] font-black text-[#111827] tracking-tight leading-tight mb-2">
              Inside Your{' '}
              <span className="font-['Playfair_Display',Georgia,serif] italic font-bold text-[#0F7A3A]">
                3-Day Trial
              </span>{' '}
              Workspace
            </h2>
            <p className="text-sm text-[#4B5563] font-medium">
              Four simple tabs your child can use daily in 20 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {WORKSPACE_PILLARS.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.num}
                  className={`rounded-[24px] border p-5 flex flex-col justify-between shadow-sm ${item.bg}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-extrabold ${item.pill}`}
                      >
                        <Icon className="w-3.5 h-3.5" /> {item.tag}
                      </span>
                      <span className="font-black text-base text-[#111827]/30">{item.num}</span>
                    </div>
                    <h3 className="text-[17px] font-black text-[#111827] leading-snug mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-[#374151] font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Ultra-Crisp Hint Chip Demo */}
          <div className="rounded-[24px] bg-white border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="max-w-md">
              <div className="font-['Caveat',cursive] text-[20px] text-[#0F7A3A] leading-none mb-1">
                tap a chip to preview how mentors help →
              </div>
              <h3 className="text-[19px] font-black text-[#111827] mb-1">
                Stuck on a sum? Pick the help you need.
              </h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {Object.entries(CLASSROOM_CHIPS).map(([key, chip]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveChip(key)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
                      activeChip === key
                        ? 'bg-[#111827] text-white border-[#111827]'
                        : 'bg-slate-50 text-[#111827] border-slate-300 hover:border-[#111827]'
                    }`}
                  >
                    <Lightbulb className="w-3 h-3" /> {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4">
              <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0F5132] mb-1">
                Instant Mentor Guidance
              </div>
              <p className="text-sm font-semibold text-[#111827] leading-relaxed mb-2.5">
                {CLASSROOM_CHIPS[activeChip].reply}
              </p>
              <div className="flex flex-wrap gap-2 text-[11px] font-bold text-[#374151]">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                  <FileText className="w-3 h-3 text-[#0F5132]" /> PDF Upload
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                  <Camera className="w-3 h-3 text-[#0F5132]" /> Camera Scan
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 12 MENTOR SUBJECT TRACKS (Compact Visual Showcase — Zero Bloat) */}
        <section id="mentors-grid" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-2.5 shadow-sm">
                <BookOpen className="w-3.5 h-3.5" /> 6 Subjects + 6 Life Mentors
              </div>
              <h2 className="text-[26px] sm:text-[34px] font-black text-[#111827] tracking-tight leading-tight">
                12 Mentors Included in{' '}
                <span className="font-['Playfair_Display',Georgia,serif] italic font-bold text-[#0F7A3A]">
                  Every Plan
                </span>
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-2xl sm:rounded-full border border-slate-200 shadow-sm self-start">
              {[
                { id: 'all', label: 'All (12)' },
                { id: 'academic', label: 'School (6)' },
                { id: 'skills', label: 'Life & Tech (6)' }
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredMentors.map((mentor) => (
              <div
                key={mentor.id}
                className={`rounded-[22px] border p-4 flex flex-col justify-between shadow-sm ${mentor.cardBg}`}
              >
                <div>
                  <div className="mb-3">
                    <SubjectVisual type={mentor.visualType} />
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1 min-w-0">
                      <h3 className="font-black text-[15.5px] text-[#111827] truncate">
                        {mentor.name}
                      </h3>
                      <BadgeCheck className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                    </div>
                  </div>
                  <div className="text-[11.5px] font-extrabold text-[#0F5132] mb-1">
                    {mentor.role}
                  </div>
                  <p className="text-[12.5px] text-[#374151] font-medium leading-snug">
                    {mentor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* SINGLE FLOATING CTA PILL BELOW */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 w-full max-w-max pointer-events-none">
        <a
          href={AI_APP_URL}
          className="pointer-events-auto inline-flex items-center justify-center gap-3 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#111827] hover:bg-black text-white font-black text-[14.5px] sm:text-[15.5px] tracking-tight shadow-[0_16px_42px_rgba(17,24,39,0.36)] ring-4 ring-white/85 hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#1CC84C] animate-pulse shrink-0" />
          Start 3-Day Free Trial
          <ArrowRight className="w-4 h-4 text-[#4ADE80] shrink-0" />
        </a>
      </div>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
