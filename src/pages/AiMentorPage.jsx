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
  Compass,
  FileText,
  Lightbulb,
  Mic,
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
    caption: 'Roots x = 1, x = 3 • Vertex (2, -1)',
    note: 'draws step-by-step!',
    quote: '"Let\'s plot each root on the axis first, then trace the turning point together."'
  },
  physics: {
    label: 'Physics',
    mentor: 'Rohan Sir · Physics',
    title: 'Live Refraction & Optics Lab',
    equation: 'n₁ sin θ₁ = n₂ sin θ₂',
    caption: 'Prism dispersion • Bending angles',
    note: 'watch the rays split!',
    quote: '"Watch why violet slows down more than red as white light enters glass."'
  },
  chemistry: {
    label: 'Chemistry',
    mentor: 'Dr. Kavita Ma\'am · Chemistry',
    title: 'Visual Reaction Energy Curve',
    equation: 'NaHCO₃ + CH₃COOH → CO₂ ↑',
    caption: 'Exothermic curve • Activation peak (Ea)',
    note: 'kitchen chemistry!',
    quote: '"Once reactants cross the activation hill, products release heat and CO₂ bubbles!"'
  }
};

const PROBLEM_SOLUTIONS = [
  {
    audience: 'For Grade 6–12 Students',
    problemTitle: 'Doubts pile up late at night after school or coaching ends.',
    problemDesc:
      'Kids get stuck on one tricky NCERT or board step at 10 PM, lose momentum, and walk into school the next day with unanswered gaps.',
    solutionTitle: '24×7 Live Voice + Notebook Camera Vision',
    solutionDesc:
      'Turn on your mic or point your camera directly at your notebook. Your mentor spots the exact step where you paused and guides you live without spoiling the answer.',
    problemStyle: 'bg-[#FFF5F7] border-[#F3CED8]',
    problemTag: 'bg-white text-[#9D174D] border-[#F3CED8]',
    solutionStyle: 'bg-[#ECFDF5] border-[#A7F3D0]',
    solutionTag: 'bg-white text-[#0F5132] border-[#A7F3D0]'
  },
  {
    audience: 'For Grade 6–12 Students',
    problemTitle: 'Passive recorded videos feel boring — easy to watch, easy to forget.',
    problemDesc:
      'Replaying 40-minute video lectures doesn\'t build real exam confidence because nobody checks if you can solve the problem yourself.',
    solutionTitle: 'Auto-Drawing Whiteboard + Quick Check Chips',
    solutionDesc:
      'Concepts unfold visually on an interactive board while Simpler Example, Small Hint, and Quick Check chips force active thinking step by step.',
    problemStyle: 'bg-[#FEF9EC] border-[#EEDDB9]',
    problemTag: 'bg-white text-[#854D0E] border-[#EEDDB9]',
    solutionStyle: 'bg-[#EFF2FC] border-[#CBD3F2]',
    solutionTag: 'bg-white text-[#1E3A8A] border-[#CBD3F2]'
  },
  {
    audience: 'For Parents',
    problemTitle: 'Paying heavily for tuition with zero visibility into weak chapters.',
    problemDesc:
      'Report cards arrive months later. Parents rarely know which specific Grade 6–12 chapters need attention until marks already drop.',
    solutionTitle: 'Custom Chapter Tests + Weak-Area Study Log',
    solutionDesc:
      'Generate instant Easy, Medium, or HOTS board quizzes in 5 seconds. Every test logs exact weak topics so students fix mistakes before exams.',
    problemStyle: 'bg-[#FEF9EC] border-[#EEDDB9]',
    problemTag: 'bg-white text-[#854D0E] border-[#EEDDB9]',
    solutionStyle: 'bg-[#ECFDF5] border-[#A7F3D0]',
    solutionTag: 'bg-white text-[#0F5132] border-[#A7F3D0]'
  },
  {
    audience: 'For Parents',
    problemTitle: 'Rote textbooks ignore AI, money literacy, focus & career direction.',
    problemDesc:
      'Schools rarely teach modern real-world thinking, financial discipline, stress management, or how Grade 6–12 choices map to future careers.',
    solutionTitle: '6 Core Subjects + 6 Real-World Growth Mentors',
    solutionDesc:
      'Alongside Maths, Physics, Chemistry, Biology, SST & CS, students unlock mentors for AI, Finance, Entrepreneurship, Mind Focus, Sports & Careers.',
    problemStyle: 'bg-[#FFF5F7] border-[#F3CED8]',
    problemTag: 'bg-white text-[#9D174D] border-[#F3CED8]',
    solutionStyle: 'bg-[#EFF2FC] border-[#CBD3F2]',
    solutionTag: 'bg-white text-[#1E3A8A] border-[#CBD3F2]'
  }
];

const AFTER_LOGIN_FEATURES = [
  {
    step: '01',
    tabTag: 'Mentors & AI Classroom',
    title: 'Talk Live with 12 Specialist Mentors',
    desc: 'Pick any school subject or life-skill mentor and hold a natural voice conversation while an Auto Whiteboard draws graphs, circuits, and formulas live.',
    highlights: ['Two-way voice lessons at your own pace', 'Call, Split & Board fullscreen classroom views'],
    cardStyle: 'bg-[#EEFBF7] border-[#BDE8D9]',
    badgeStyle: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    Icon: Mic
  },
  {
    step: '02',
    tabTag: 'Lesson & Camera Vision',
    title: 'Scan Notebook Homework or Upload PDFs',
    desc: 'Show your handwritten steps to the camera or upload any NCERT/board chapter PDF to unlock structured step cards and guided doubt resolution.',
    highlights: ['Simpler Example, Small Hint & Quick Check chips', 'Works on handwritten notebooks & textbook pages'],
    cardStyle: 'bg-[#FAF5E8] border-[#E6D7B2]',
    badgeStyle: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    Icon: Camera
  },
  {
    step: '03',
    tabTag: 'Test & Practice Engine',
    title: 'Instant Chapter Quizzes for Grades 6–12',
    desc: 'Type any chapter, choose 5 to 20 questions, pick Easy, Medium, or Hard (HOTS & Olympiad) level, and switch between Practice Mode or Timed Tests.',
    highlights: ['Guided hints & full explanations in Practice Mode', 'Real exam countdown timer & instant scorecard'],
    cardStyle: 'bg-[#EFF2FC] border-[#CBD3F2]',
    badgeStyle: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    Icon: ClipboardCheck
  },
  {
    step: '04',
    tabTag: 'Study Log & Mastery',
    title: 'Automatic Weak-Area Tracking & Retry',
    desc: 'Every chapter covered, question time taken, and accuracy score saves neatly to your Study Log so revision before unit tests and boards takes minutes.',
    highlights: ['1-click Retry Weak Areas', 'Aligned to CBSE, ICSE & State/NCERT syllabi'],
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
    title: '1-1 AI Mentor | Grades 6–12 Live Voice & Whiteboard Learning | Growtopper',
    description:
      'Explore Growtopper 1-1 AI Mentor for Grades 6–12 (CBSE, ICSE, NCERT). Solve parent & student study struggles with live voice tutoring, auto whiteboard, camera help & custom chapter tests.',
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
        {/* 1. WOW EDITORIAL HERO + INTERACTIVE LIVE WHITEBOARD EXPLAINER */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Editorial Story Column */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#B4E0D8] shadow-sm mb-5">
                <span className="w-2 h-2 rounded-full bg-[#1CC84C] animate-pulse" />
                <span className="text-[11px] font-extrabold tracking-[0.16em] uppercase text-[#0F5132]">
                  Grades 6–12 • CBSE • ICSE • NCERT
                </span>
              </div>

              <div className="font-['Caveat',cursive] text-[22px] sm:text-[26px] text-[#0F7A3A] leading-none mb-2">
                No more late-night homework confusion —
              </div>

              <h1 className="text-[34px] sm:text-[46px] lg:text-[54px] font-black text-[#111827] leading-[1.05] tracking-tight mb-5">
                Meet Your{' '}
                <span className="font-['Playfair_Display',Georgia,serif] italic font-bold text-[#0F7A3A]">
                  1-on-1
                </span>{' '}
                AI Growth Mentor.
              </h1>

              <p className="text-[15.5px] sm:text-[17px] font-medium text-[#374151] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7">
                A calm, personal mentor built exclusively for <strong className="text-[#111827]">Grades 6–12</strong>. Talk live by voice, point your camera at tricky notebook sums, watch an interactive whiteboard draw step by step, and practice board chapters anytime.
              </p>

              {/* 3 Clean Proof Bento Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-w-lg mx-auto lg:mx-0">
                <div className="rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-3 text-left">
                  <div className="font-black text-[15px] text-[#111827]">Grades 6–12</div>
                  <div className="text-[11.5px] font-bold text-[#0F5132]">All Indian Boards</div>
                </div>
                <div className="rounded-2xl bg-[#FEF9C3]/80 border border-[#FDE68A] px-4 py-3 text-left">
                  <div className="font-black text-[15px] text-[#111827]">12 Mentors</div>
                  <div className="text-[11.5px] font-bold text-[#854D0E]">School + Life Skills</div>
                </div>
                <div className="rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] px-4 py-3 text-left">
                  <div className="font-black text-[15px] text-[#111827]">3-Day Trial</div>
                  <div className="text-[11.5px] font-bold text-[#1E3A8A]">Instant Full Access</div>
                </div>
              </div>
            </div>

            {/* Interactive Whiteboard Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[30px] bg-white border border-slate-200/90 shadow-[0_22px_56px_rgba(17,24,39,0.08)] p-4 sm:p-6 relative">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F5132]">
                      {board.caption}
                    </div>
                    <h2 className="font-black text-[18px] text-[#111827]">
                      {board.title}
                    </h2>
                  </div>

                  <div className="inline-flex items-center p-1 rounded-full bg-slate-100 border border-slate-200 self-start sm:self-auto">
                    {Object.entries(WHITEBOARD_TABS).map(([key, tab]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveBoardTab(key)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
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

                {/* Live Board Drawing Canvas */}
                <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 mb-4 relative">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-block px-3 py-1 rounded-lg bg-white border border-slate-200 font-mono text-xs sm:text-sm font-bold text-[#111827]">
                      {board.equation}
                    </span>
                    <span className="font-['Caveat',cursive] text-[19px] text-[#0F7A3A]">
                      {board.note}
                    </span>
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

                {/* Voice Quote Strip */}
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

        {/* 2. MAPPED STUDENT & PARENT PROBLEMS -> SOLUTIONS */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
              <Compass className="w-3.5 h-3.5" /> Problem → Mapped Solution
            </div>
            <h2 className="text-[28px] sm:text-[38px] font-black text-[#111827] tracking-tight leading-[1.1] mb-3">
              Built for real{' '}
              <span className="font-['Playfair_Display',Georgia,serif] italic font-bold text-[#0F7A3A]">
                Student &amp; Parent
              </span>{' '}
              struggles
            </h2>
            <p className="text-sm sm:text-[15.5px] text-[#4B5563] font-medium">
              Every tool inside your AI Mentor workspace maps directly to a pain point coaching centers and video apps leave unsolved.
            </p>
          </div>

          <div className="space-y-4">
            {PROBLEM_SOLUTIONS.map((item, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-11 gap-3 sm:gap-4 items-stretch"
              >
                {/* Left: Problem Card */}
                <div className={`md:col-span-5 rounded-[24px] border p-5 sm:p-6 ${item.problemStyle}`}>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold uppercase tracking-wider ${item.problemTag}`}>
                      {item.audience} • Problem
                    </span>
                  </div>
                  <h3 className="text-[17px] sm:text-[19px] font-black text-[#111827] leading-snug mb-1.5">
                    {item.problemTitle}
                  </h3>
                  <p className="text-[13px] sm:text-[13.5px] text-[#374151] font-medium leading-relaxed">
                    {item.problemDesc}
                  </p>
                </div>

                {/* Middle Connector */}
                <div className="md:col-span-1 flex items-center justify-center py-0.5">
                  <div className="w-9 h-9 rounded-full bg-[#111827] text-white flex items-center justify-center shadow-sm">
                    <ArrowRight className="w-4 h-4 rotate-90 md:rotate-0" />
                  </div>
                </div>

                {/* Right: Mapped Solution Card */}
                <div className={`md:col-span-5 rounded-[24px] border p-5 sm:p-6 ${item.solutionStyle}`}>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold uppercase tracking-wider ${item.solutionTag}`}>
                      Mapped Solution
                    </span>
                    <CheckCircle2 className="w-4 h-4 text-[#0F5132]" />
                  </div>
                  <h3 className="text-[17px] sm:text-[19px] font-black text-[#111827] leading-snug mb-1.5">
                    {item.solutionTitle}
                  </h3>
                  <p className="text-[13px] sm:text-[13.5px] text-[#374151] font-medium leading-relaxed">
                    {item.solutionDesc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. WHAT STUDENTS UNLOCK RIGHT AFTER LOGIN */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" /> Inside Your Student Workspace
            </div>
            <h2 className="text-[28px] sm:text-[38px] font-black text-[#111827] tracking-tight leading-[1.1] mb-2.5">
              4 tools you unlock in your{' '}
              <span className="font-['Playfair_Display',Georgia,serif] italic font-bold text-[#0F7A3A]">
                3-day trial
              </span>
            </h2>
            <p className="text-sm sm:text-[15.5px] text-[#4B5563] font-medium">
              Clean, distraction-free tabs engineered specifically for Grade 6–12 concentration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-8">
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
                      <span className="font-black text-xl text-[#111827]/25">{item.step}</span>
                    </div>

                    <h3 className="text-[20px] sm:text-[22px] font-black text-[#111827] mb-2">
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

          {/* Interactive Doubt Helper Explainer Card (Pure Demonstration — Zero Extra CTA Buttons) */}
          <div className="rounded-[28px] bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <div className="font-['Caveat',cursive] text-[22px] text-[#0F7A3A] mb-1">
                  try clicking a hint chip →
                </div>
                <h3 className="text-[22px] sm:text-[26px] font-black text-[#111827] leading-tight mb-2.5">
                  Never hesitate to ask &ldquo;explain it simpler.&rdquo;
                </h3>
                <p className="text-sm text-[#4B5563] font-medium leading-relaxed">
                  Unlike crowded coaching batches, students can tap instant guidance chips anytime—whether reviewing a textbook photo or scanning a chapter PDF.
                </p>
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
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#0F5132] mb-1">
                    Live Mentor Guidance
                  </span>
                  <p>{CLASSROOM_CHIPS[activeChip].reply}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold text-[#374151]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200">
                    <FileText className="w-3.5 h-3.5 text-[#0F5132]" /> NCERT / Board PDF Upload
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200">
                    <Camera className="w-3.5 h-3.5 text-[#0F5132]" /> Notebook Camera Scan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. 12 SPECIALIST TRACKS (Clean Subject Showcase — Zero Per-Card Buttons) */}
        <section id="mentors-grid" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
                <BookOpen className="w-3.5 h-3.5" /> 6 School Subjects + 6 Life &amp; Future Tracks
              </div>
              <h2 className="text-[26px] sm:text-[36px] font-black text-[#111827] tracking-tight leading-tight">
                12 Specialist Mentors for{' '}
                <span className="font-['Playfair_Display',Georgia,serif] italic font-bold text-[#0F7A3A]">
                  Grades 6–12
                </span>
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
                className={`rounded-[24px] border p-4 sm:p-5 flex flex-col justify-between shadow-sm ${mentor.cardBg}`}
              >
                <div>
                  <div className="mb-4">
                    <SubjectVisual type={mentor.visualType} />
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <h3 className="font-black text-[17px] text-[#111827] truncate">
                        {mentor.name}
                      </h3>
                      <BadgeCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                    </div>
                    <span
                      className={`text-[10.5px] font-extrabold px-2.5 py-0.5 rounded-full border shrink-0 ${mentor.pillStyle}`}
                    >
                      1-1 Track
                    </span>
                  </div>

                  <div className="text-xs font-extrabold text-[#0F5132] mb-2">{mentor.role}</div>
                  <p className="text-[13px] text-[#374151] font-medium leading-relaxed">
                    {mentor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. 3-STEP HOW YOUR FREE TRIAL WORKS */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="rounded-[28px] bg-[#111827] text-white p-7 sm:p-10 shadow-[0_20px_50px_rgba(17,24,39,0.2)]">
            <div className="text-center max-w-xl mx-auto mb-8">
              <div className="font-['Caveat',cursive] text-[24px] text-[#4ADE80] mb-1">
                simple, fast &amp; parent-approved
              </div>
              <h2 className="text-[26px] sm:text-[34px] font-black text-white leading-tight">
                Start your 3-Day Free Trial in 15 seconds
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  num: 'Step 01',
                  title: 'One-Tap Sign In',
                  desc: 'Tap the floating Start 3-Day Free Trial button below and enter with Google or Email.'
                },
                {
                  num: 'Step 02',
                  title: 'Pick Class 6–12 & Board',
                  desc: 'Select your standard (CBSE, ICSE, or State NCERT) so explanations fit your exact level.'
                },
                {
                  num: 'Step 03',
                  title: 'Talk, Scan & Test Live',
                  desc: 'Start a live voice classroom with any mentor or launch an instant chapter practice quiz.'
                }
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl bg-white/8 border border-white/12 p-5 text-left"
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#4ADE80] mb-1.5">
                    {step.num}
                  </div>
                  <h3 className="text-[17px] font-black text-white mb-1.5">{step.title}</h3>
                  <p className="text-xs sm:text-[13px] text-slate-300 font-medium leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* SINGLE FLOATING CTA BUTTON BELOW */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 w-full max-w-max pointer-events-none">
        <a
          href={AI_APP_URL}
          className="pointer-events-auto inline-flex items-center justify-center gap-3 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#111827] hover:bg-black text-white font-black text-[14.5px] sm:text-[15.5px] tracking-tight shadow-[0_16px_40px_rgba(17,24,39,0.34)] ring-4 ring-white/80 hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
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
