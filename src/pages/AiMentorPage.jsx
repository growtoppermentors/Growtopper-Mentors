import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Camera,
  CheckCircle2,
  Clock,
  Cpu,
  FileUp,
  Flame,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Mic,
  MonitorPlay,
  PhoneCall,
  Sparkles,
  Target,
  Upload,
  Users,
  Video,
  Volume2
} from 'lucide-react';

const AI_APP_URL = 'https://ai.growtopper.app';

const WHITEBOARD_TABS = {
  maths: {
    label: 'Maths',
    mentor: 'Ananya Ma\'am',
    subject: 'Mathematics',
    title: 'Step-by-Step Maths',
    quote: '"Let\'s solve this graph together, one clear step at a time."',
    equation: 'y = (x - 1)(x - 3)',
    tag: 'Quadratic Roots & Vertex'
  },
  physics: {
    label: 'Physics',
    mentor: 'Rohan Sir',
    subject: 'Physics',
    title: 'Interactive Optics Lab',
    quote: '"Watch how white light bends inside glass and splits cleanly!"',
    equation: 'n₁ sin θ₁ = n₂ sin θ₂',
    tag: 'Refraction & Dispersion'
  },
  chemistry: {
    label: 'Chemistry',
    mentor: 'Dr. Kavita Ma\'am',
    subject: 'Chemistry',
    title: 'Visual Reaction Energy',
    quote: '"Think of lemon juice and baking soda — crossing the hill releases energy!"',
    equation: 'NaHCO₃ + CH₃COOH → CO₂ ↑',
    tag: 'Acid–Base Kinetics'
  }
};

const MENTORS = [
  {
    id: 'ananya',
    name: 'Ananya Ma\'am',
    role: 'Mathematics Mentor',
    category: 'academic',
    cardBg: 'bg-[#E9F8F3] border-[#BDE8D9]',
    shirtColor: '#0F6E56',
    sariStripe: '#EAB308',
    skin: '#B87654',
    hair: '#1E1B18',
    glasses: false,
    bindi: true,
    beard: false,
    boardType: 'maths',
    desc: 'Turns tricky sums into visual patterns using everyday examples like cricket run rates and train speeds.'
  },
  {
    id: 'rohan',
    name: 'Rohan Sir',
    role: 'Physics Mentor',
    category: 'academic',
    cardBg: 'bg-[#F8F1DE] border-[#E8D9B5]',
    shirtColor: '#1E3A5F',
    skin: '#A56444',
    hair: '#1E1B18',
    glasses: true,
    beard: true,
    boardType: 'physics',
    desc: 'Connects laws of physics to cycle brakes, Diwali fairy lights, cricket swings, and ceiling fans.'
  },
  {
    id: 'kavita',
    name: 'Dr. Kavita Ma\'am',
    role: 'Chemistry Mentor',
    category: 'academic',
    cardBg: 'bg-[#FBEAF1] border-[#EBC4D6]',
    shirtColor: '#6D28D9',
    sariStripe: '#F59E0B',
    skin: '#C48462',
    hair: '#1F2937',
    glasses: true,
    bindi: true,
    hairBun: true,
    boardType: 'chem',
    desc: 'Explains reactions and bonding like kitchen recipes — lemon juice, baking soda, rusting, and salt crystals.'
  },
  {
    id: 'siddharth',
    name: 'Siddharth Sir',
    role: 'Biology Mentor',
    category: 'academic',
    cardBg: 'bg-[#EDF0FB] border-[#CBD3F2]',
    shirtColor: '#15803D',
    skin: '#935539',
    hair: '#1C1917',
    glasses: false,
    beard: false,
    boardType: 'bio',
    desc: 'Turns dense NCERT biology diagrams into simple stories about how cells, lungs, and plants run like smart cities.'
  },
  {
    id: 'meera',
    name: 'Meera Ma\'am',
    role: 'History, Civics & Geography',
    category: 'academic',
    cardBg: 'bg-[#E6F8F3] border-[#B6E4D8]',
    shirtColor: '#B45309',
    sariStripe: '#FDE68A',
    skin: '#B27250',
    hair: '#1E1B18',
    glasses: true,
    bindi: true,
    boardType: 'sst',
    desc: 'Maps history and civics into crisp cause-and-effect chains so you write standout long answers in exams.'
  },
  {
    id: 'vikram',
    name: 'Vikram Sir',
    role: 'English & Computer Science',
    category: 'academic',
    cardBg: 'bg-[#F6F1DF] border-[#E4D9B6]',
    shirtColor: '#334155',
    skin: '#C98A68',
    hair: '#1F2937',
    glasses: false,
    beard: false,
    boardType: 'cs',
    desc: 'Sharpens essay structure, grammar clarity, and coding logic with clean, bite-sized steps.'
  },
  {
    id: 'arjun',
    name: 'Arjun Sir',
    role: 'AI, Coding & Future Tech Mentor',
    category: 'skills',
    cardBg: 'bg-[#FCECF2] border-[#ECC3D4]',
    shirtColor: '#0284C7',
    skin: '#C48462',
    hair: '#1E1B18',
    glasses: true,
    beard: false,
    boardType: 'ai',
    desc: 'Demystifies AI, algorithms, and app-building through fun everyday logic — from cricket analytics to smart assistants.'
  },
  {
    id: 'nidhi',
    name: 'Nidhi Ma\'am',
    role: 'Finance & Money Literacy Mentor',
    category: 'skills',
    cardBg: 'bg-[#F9EBF2] border-[#E7C2D5]',
    shirtColor: '#9F1239',
    sariStripe: '#FBBF24',
    skin: '#BA7958',
    hair: '#1E1B18',
    glasses: true,
    bindi: true,
    hairBun: true,
    boardType: 'finance',
    desc: 'Makes saving, needs vs wants, compounding, inflation, and digital payment safety simple using Indian family budgets.'
  },
  {
    id: 'kabir',
    name: 'Kabir Sir',
    role: 'Business & Entrepreneurship Mentor',
    category: 'skills',
    cardBg: 'bg-[#E6F8F3] border-[#B6E4D8]',
    shirtColor: '#7C2D12',
    skin: '#B27250',
    hair: '#1E1B18',
    glasses: false,
    beard: true,
    boardType: 'biz',
    desc: 'Teaches how real businesses solve problems, price products, earn trust, and pitch ideas — from local services to global startups.'
  },
  {
    id: 'vedant',
    name: 'Acharya Vedant',
    role: 'Bhagavad Gita & Mind Clarity',
    category: 'skills',
    cardBg: 'bg-[#F7F1DE] border-[#E6D7B2]',
    shirtColor: '#EA580C',
    skin: '#A56444',
    hair: '#1E1B18',
    glasses: false,
    beard: true,
    tilak: true,
    boardType: 'gita',
    desc: 'Brings timeless wisdom alive for modern students — turning Nishkama Karma, steady focus, and calm discipline into daily superpowers.'
  },
  {
    id: 'devraj',
    name: 'Coach Devraj',
    role: 'Sports, Athletics & Peak Fitness',
    category: 'skills',
    cardBg: 'bg-[#FAECF2] border-[#ECC5D5]',
    shirtColor: '#DC2626',
    skin: '#9C5C40',
    hair: '#111827',
    glasses: false,
    beard: false,
    boardType: 'sports',
    desc: 'Coaches student athletes like a national trainer — breaking down technique, stamina, nutrition, and fearless match temperament.'
  },
  {
    id: 'priya',
    name: 'Priya Ma\'am',
    role: 'Career Architect & Future Paths',
    category: 'skills',
    cardBg: 'bg-[#ECEFFA] border-[#CBD3F2]',
    shirtColor: '#1E293B',
    skin: '#CE9272',
    hair: '#111827',
    glasses: true,
    bindi: true,
    boardType: 'career',
    desc: 'Helps students discover world-class careers across science, commerce, design, law, AI & global universities with a clear roadmap.'
  }
];

const CLASSROOM_PROMPTS = {
  simpler: {
    label: 'Simpler Example',
    reply:
      'Think of x = 1 and x = 3 as the two stumps on a pitch — the lowest point (vertex) always sits dead center at x = 2!'
  },
  hint: {
    label: 'Small Hint',
    reply:
      'Step 1: Find midpoint of roots (1 + 3) / 2 = 2. Plug x = 2 back into (2 - 1)(2 - 3) to get y = -1.'
  },
  check: {
    label: 'Quick Check',
    reply:
      'Quick quiz! If a parabola crosses the x-axis at x = 2 and x = 6, where is its vertex x-coordinate? Tap Mic and tell me!'
  }
};

function MentorPortrait({ mentor }) {
  const isDarkBoard = mentor.boardType === 'ai' || mentor.boardType === 'sports';
  return (
    <svg viewBox="0 0 280 155" className="w-full h-full block" aria-hidden="true">
      {/* Studio Warm Wall & Window */}
      <rect width="280" height="155" rx="14" fill="#F6F3EC" />
      <rect x="14" y="16" width="44" height="92" rx="4" fill="#FFFFFF" stroke="#E7E1D3" strokeWidth="1.5" />
      <line x1="36" y1="16" x2="36" y2="108" stroke="#ECE7DB" strokeWidth="1.2" />
      <line x1="14" y1="62" x2="58" y2="62" stroke="#ECE7DB" strokeWidth="1.2" />

      {/* Bookshelf / Desk */}
      <rect x="0" y="128" width="280" height="27" fill="#D4B591" />
      <line x1="0" y1="128" x2="280" y2="128" stroke="#B6936B" strokeWidth="1.5" />

      {/* Small Indoor Plant */}
      <rect x="44" y="114" width="12" height="14" rx="2" fill="#E5E7EB" />
      <ellipse cx="47" cy="107" rx="4" ry="7" fill="#16A34A" transform="rotate(-18 47 107)" />
      <ellipse cx="53" cy="107" rx="4" ry="7" fill="#22C55E" transform="rotate(18 53 107)" />

      {/* Mini Subject Board on Wall */}
      <rect
        x="184"
        y="18"
        width="82"
        height="54"
        rx="8"
        fill={isDarkBoard ? '#0F172A' : '#FFFFFF'}
        stroke={isDarkBoard ? '#1E293B' : '#E2DCD0'}
        strokeWidth="1.8"
      />
      {mentor.boardType === 'maths' && (
        <>
          <path d="M 196 58 Q 212 24 228 58" fill="none" stroke="#3B82F6" strokeWidth="2" />
          <polygon points="236,56 248,32 258,56" fill="none" stroke="#10B981" strokeWidth="1.8" />
        </>
      )}
      {mentor.boardType === 'physics' && (
        <>
          <polygon points="198,58 214,32 230,58" fill="none" stroke="#3B82F6" strokeWidth="1.8" />
          <line x1="189" y1="48" x2="206" y2="44" stroke="#F59E0B" strokeWidth="1.8" />
          <line x1="223" y1="44" x2="246" y2="54" stroke="#6366F1" strokeWidth="1.8" />
          <circle cx="249" cy="40" r="8" fill="none" stroke="#64748B" strokeWidth="1.5" />
        </>
      )}
      {mentor.boardType === 'chem' && (
        <>
          <polygon points="208,32 219,38 219,50 208,56 197,50 197,38" fill="none" stroke="#6366F1" strokeWidth="1.8" />
          <polygon points="240,34 232,56 248,56" fill="none" stroke="#EC4899" strokeWidth="1.8" />
        </>
      )}
      {mentor.boardType === 'bio' && (
        <>
          <ellipse cx="210" cy="45" rx="13" ry="9" fill="none" stroke="#16A34A" strokeWidth="1.8" />
          <circle cx="210" cy="45" r="3.5" fill="#16A34A" />
          <path d="M 234 56 Q 246 32 254 44 Q 248 58 234 56 Z" fill="#BBF7D0" stroke="#16A34A" strokeWidth="1.6" />
        </>
      )}
      {mentor.boardType === 'sst' && (
        <>
          <circle cx="212" cy="45" r="14" fill="none" stroke="#0EA5E9" strokeWidth="1.8" />
          <ellipse cx="212" cy="45" rx="6" ry="14" fill="none" stroke="#0EA5E9" strokeWidth="1.2" />
          <line x1="198" y1="45" x2="226" y2="45" stroke="#0EA5E9" strokeWidth="1.2" />
          <line x1="234" y1="38" x2="258" y2="38" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="234" y1="48" x2="252" y2="48" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {mentor.boardType === 'cs' && (
        <>
          <rect x="196" y="28" width="24" height="12" rx="3" fill="#DCFCE7" stroke="#22C55E" strokeWidth="1.4" />
          <rect x="228" y="42" width="26" height="12" rx="3" fill="#E0E7FF" stroke="#6366F1" strokeWidth="1.4" />
          <line x1="220" y1="34" x2="241" y2="34" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="241" y1="34" x2="241" y2="42" stroke="#94A3B8" strokeWidth="1.5" />
        </>
      )}
      {mentor.boardType === 'ai' && (
        <>
          <circle cx="202" cy="36" r="3.5" fill="#38BDF8" />
          <circle cx="202" cy="54" r="3.5" fill="#38BDF8" />
          <circle cx="225" cy="45" r="4" fill="#22C55E" />
          <circle cx="248" cy="36" r="3.5" fill="#A855F7" />
          <circle cx="248" cy="54" r="3.5" fill="#A855F7" />
          <line x1="205" y1="36" x2="222" y2="45" stroke="#38BDF8" strokeWidth="1.4" />
          <line x1="205" y1="54" x2="222" y2="45" stroke="#38BDF8" strokeWidth="1.4" />
          <line x1="229" y1="45" x2="245" y2="36" stroke="#A855F7" strokeWidth="1.4" />
          <line x1="229" y1="45" x2="245" y2="54" stroke="#A855F7" strokeWidth="1.4" />
        </>
      )}
      {mentor.boardType === 'finance' && (
        <>
          <rect x="196" y="48" width="6" height="12" rx="1.5" fill="#F87171" />
          <rect x="206" y="40" width="6" height="20" rx="1.5" fill="#FB923C" />
          <rect x="216" y="32" width="6" height="28" rx="1.5" fill="#22C55E" />
          <circle cx="242" cy="45" r="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="242" y="49" textAnchor="middle" fontSize="11" fontWeight="800" fill="#B45309">₹</text>
        </>
      )}
      {mentor.boardType === 'biz' && (
        <>
          <circle cx="208" cy="45" r="11" fill="none" stroke="#F59E0B" strokeWidth="1.8" />
          <circle cx="208" cy="45" r="4" fill="#EA580C" />
          <polyline points="228,54 238,44 246,48 256,34" fill="none" stroke="#16A34A" strokeWidth="2" />
        </>
      )}
      {mentor.boardType === 'gita' && (
        <>
          <circle cx="212" cy="45" r="12" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.8" />
          <circle cx="212" cy="45" r="4" fill="#F59E0B" />
          <line x1="232" y1="38" x2="256" y2="38" stroke="#FED7AA" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="232" y1="48" x2="250" y2="48" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {mentor.boardType === 'sports' && (
        <>
          <rect x="198" y="50" width="7" height="10" rx="1.5" fill="#22C55E" />
          <rect x="210" y="40" width="7" height="20" rx="1.5" fill="#EAB308" />
          <rect x="222" y="30" width="7" height="30" rx="1.5" fill="#EF4444" />
          <circle cx="246" cy="44" r="7" fill="none" stroke="#38BDF8" strokeWidth="2" />
        </>
      )}
      {mentor.boardType === 'career' && (
        <>
          <polyline points="196,56 218,46 238,38 256,28" fill="none" stroke="#2563EB" strokeWidth="2.2" />
          <circle cx="218" cy="46" r="3" fill="#2563EB" />
          <circle cx="238" cy="38" r="3" fill="#2563EB" />
          <circle cx="256" cy="28" r="3.5" fill="#1CC84C" />
        </>
      )}

      {/* Character Bust Centered */}
      {/* Back Hair for Long Hair */}
      {mentor.bindi && !mentor.hairBun && (
        <path d="M 102 68 Q 102 32 140 32 Q 178 32 178 68 L 178 95 L 102 95 Z" fill={mentor.hair} />
      )}
      {mentor.hairBun && (
        <circle cx="140" cy="30" r="13" fill={mentor.hair} />
      )}

      {/* Shoulders / Attire */}
      <path d="M 88 128 C 90 104, 114 96, 140 96 C 166 96, 190 104, 192 128 Z" fill={mentor.shirtColor} />
      {mentor.sariStripe && (
        <path d="M 108 128 L 128 97 L 141 97 L 122 128 Z" fill={mentor.sariStripe} opacity="0.9" />
      )}

      {/* Neck & Collar */}
      <rect x="131" y="83" width="18" height="17" rx="6" fill={mentor.skin} />
      <polygon points="124,96 140,109 156,96" fill="#FDE68A" opacity="0.35" />

      {/* Face */}
      <ellipse cx="140" cy="65" rx="26" ry="28" fill={mentor.skin} />

      {/* Top Hair */}
      <path
        d="M 113 60 C 113 36, 167 36, 167 60 C 158 49, 122 49, 113 60 Z"
        fill={mentor.hair}
      />

      {/* Tilak if Acharya Vedant */}
      {mentor.tilak && (
        <line x1="140" y1="49" x2="140" y2="56" stroke="#EA580C" strokeWidth="2.6" strokeLinecap="round" />
      )}

      {/* Bindi */}
      {mentor.bindi && <circle cx="140" cy="54" r="2.1" fill="#DC2626" />}

      {/* Eyes */}
      <circle cx="129" cy="63" r="2.6" fill="#1E1B18" />
      <circle cx="151" cy="63" r="2.6" fill="#1E1B18" />

      {/* Glasses */}
      {mentor.glasses && (
        <g stroke="#1E293B" strokeWidth="1.8" fill="none">
          <circle cx="129" cy="63" r="7.2" />
          <circle cx="151" cy="63" r="7.2" />
          <line x1="136.2" y1="63" x2="143.8" y2="63" />
        </g>
      )}

      {/* Beard */}
      {mentor.beard && (
        <path
          d="M 117 69 C 118 89, 162 89, 163 69 C 156 79, 124 79, 117 69 Z"
          fill="#1E1B18"
          opacity="0.92"
        />
      )}

      {/* Smile */}
      <path
        d="M 132 76 Q 140 82 148 76"
        fill="none"
        stroke={mentor.beard ? '#FFFFFF' : '#7C2D12'}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function AiMentorPage({ onRequestInvite }) {
  usePageMeta({
    title: '1-1 AI Mentor | Voice Lessons, Live Whiteboard & Practice Tests | Growtopper',
    description:
      'Meet Growtopper AI Mentors for Class 1–12 (CBSE, ICSE, NCERT). 12 subject & life-skill mentors with live voice calls, step-by-step whiteboard, homework upload, and instant mock tests.',
    canonicalPath: '/aimentor',
    ogImage: '/og-home.png?v=3'
  });

  const [activeBoardTab, setActiveBoardTab] = useState('maths');
  const [mentorFilter, setMentorFilter] = useState('all');
  const [activeClassroomPrompt, setActiveClassroomPrompt] = useState('simpler');
  const [practiceConfig, setPracticeConfig] = useState({
    topic: 'Quadratic Equations',
    count: '10 Qs',
    mode: 'Practice Mode',
    difficulty: 'Medium'
  });

  const board = WHITEBOARD_TABS[activeBoardTab];
  const filteredMentors =
    mentorFilter === 'all'
      ? MENTORS
      : MENTORS.filter((m) => m.category === mentorFilter);

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#1D1E1C] font-sans allow-select flex flex-col">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="flex-1 pt-24 sm:pt-28 pb-12">
        {/* 1. HERO SECTION + INTERACTIVE WHITEBOARD SHOWCASE */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-14 md:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Copy & Direct Log In CTA */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="hero-pill-badge px-4 py-1.5 inline-flex items-center gap-2 mb-5">
                <span className="hero-pill-dot w-2 h-2 rounded-full animate-pulse" />
                <span className="hero-pill-text text-[10.5px] sm:text-[11px] font-black tracking-[0.16em] uppercase">
                  Class 1–12 • CBSE • ICSE • NCERT
                </span>
              </div>

              <h1 className="font-display text-[34px] sm:text-[44px] lg:text-[52px] font-black text-[#1D1E1C] leading-[1.06] tracking-tight mb-4">
                The smartest way to learn with a{' '}
                <span className="brand-shimmer-hero font-black">1-1 AI Mentor.</span>
              </h1>

              <p className="text-[15px] sm:text-[17px] font-medium text-[#4B504C] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-7">
                Voice-guided explanations, an auto-drawing step-by-step whiteboard, notebook camera help, and instant chapter practice tests—inside one safe space built for Indian students.
              </p>

              {/* Primary Log In Redirect Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 mb-7">
                <a
                  href={AI_APP_URL}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#111827] hover:bg-black text-white font-display font-black text-[15px] shadow-[0_14px_34px_rgba(17,24,39,0.22)] hover:-translate-y-0.5 transition-all"
                >
                  <Bot className="w-4.5 h-4.5 text-[#1CC84C]" />
                  Log In to AI Mentor
                  <ArrowRight className="w-4 h-4 text-[#1CC84C]" />
                </a>

                <a
                  href="#mentors-grid"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white border border-[#1D1E1C]/15 hover:border-[#1CC84C] text-[#1D1E1C] font-bold text-[14px] shadow-sm transition-all"
                >
                  Explore 12 Mentors
                </a>
              </div>

              {/* 3 Compact Pastel Proof Chips */}
              <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto lg:mx-0">
                <div className="rounded-2xl bg-[#D5EFEA]/80 border border-[#B4E0D8] px-3 py-2.5 text-center lg:text-left">
                  <div className="font-display font-black text-[13.5px] sm:text-[14px] text-[#1D1E1C]">12 Mentors</div>
                  <div className="text-[10.5px] font-bold text-[#138F36]">Live 1-on-1</div>
                </div>
                <div className="rounded-2xl bg-[#F2EAD0]/80 border border-[#E3D6AD] px-3 py-2.5 text-center lg:text-left">
                  <div className="font-display font-black text-[13.5px] sm:text-[14px] text-[#1D1E1C]">Class 1–12</div>
                  <div className="text-[10.5px] font-bold text-[#9A5B13]">All Boards</div>
                </div>
                <div className="rounded-2xl bg-[#E8ECFA]/85 border border-[#CCD4F3] px-3 py-2.5 text-center lg:text-left">
                  <div className="font-display font-black text-[13.5px] sm:text-[14px] text-[#1D1E1C]">Step-by-Step</div>
                  <div className="text-[10.5px] font-bold text-[#3B5BDB]">Live Board</div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Whiteboard + Live Voice Preview Card */}
            <div className="lg:col-span-6">
              <div className="rounded-[28px] bg-gradient-to-br from-[#F3FCF9] via-white to-[#EEF9F6] border border-[#CBECE3] shadow-[0_20px_55px_rgba(29,30,28,0.08)] p-4 sm:p-6">
                {/* Interactive Subject Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div>
                    <div className="text-[11px] font-black uppercase tracking-wider text-[#138F36]">
                      {board.tag}
                    </div>
                    <h2 className="font-display font-black text-[17px] sm:text-[18px] text-[#1D1E1C]">
                      {board.title}
                    </h2>
                  </div>

                  <div className="inline-flex items-center p-1 rounded-full bg-white border border-[#1D1E1C]/10 shadow-sm">
                    {Object.entries(WHITEBOARD_TABS).map(([key, tab]) => {
                      const active = activeBoardTab === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setActiveBoardTab(key)}
                          className={`px-3 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                            active
                              ? 'bg-[#111827] text-white shadow-sm'
                              : 'text-[#5A5E5B] hover:text-[#1D1E1C]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive SVG Whiteboard Graph / Diagram */}
                <div className="rounded-2xl bg-white border border-[#D8EAE4] p-4 shadow-inner mb-4 relative overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-[0.45] pointer-events-none"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #EEF4F2 1px, transparent 1px), linear-gradient(to bottom, #EEF4F2 1px, transparent 1px)',
                      backgroundSize: '24px 24px'
                    }}
                  />
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 font-mono text-xs sm:text-sm font-bold text-[#111827] mb-2">
                      {board.equation}
                    </div>

                    {activeBoardTab === 'maths' && (
                      <svg viewBox="0 0 360 175" className="w-full h-auto" aria-label="Interactive parabola step-by-step plot">
                        <line x1="30" y1="120" x2="335" y2="120" stroke="#94A3B8" strokeWidth="1.5" />
                        <line x1="182" y1="18" x2="182" y2="155" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 4" />
                        <path d="M 92 24 Q 182 240 272 24" fill="none" stroke="#3B82F6" strokeWidth="3.2" strokeLinecap="round" />
                        <circle cx="130" cy="120" r="4.5" fill="#111827" />
                        <circle cx="234" cy="120" r="4.5" fill="#111827" />
                        <circle cx="182" cy="128" r="5.5" fill="#1CC84C" stroke="#FFFFFF" strokeWidth="2" />
                        <text x="115" y="138" fontSize="11" fontWeight="700" fill="#475569">x = 1</text>
                        <text x="230" y="138" fontSize="11" fontWeight="700" fill="#475569">x = 3</text>
                        <text x="182" y="156" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0F172A">vertex (2, -1)</text>
                      </svg>
                    )}

                    {activeBoardTab === 'physics' && (
                      <svg viewBox="0 0 360 175" className="w-full h-auto" aria-label="Interactive optics prism refraction diagram">
                        <polygon points="180,28 115,138 245,138" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="2.5" />
                        <line x1="36" y1="98" x2="144" y2="88" stroke="#111827" strokeWidth="3" strokeLinecap="round" />
                        <line x1="144" y1="88" x2="212" y2="82" stroke="#F59E0B" strokeWidth="2.5" />
                        <line x1="212" y1="82" x2="322" y2="104" stroke="#EF4444" strokeWidth="2.2" />
                        <line x1="212" y1="82" x2="320" y2="122" stroke="#1CC84C" strokeWidth="2.2" />
                        <line x1="212" y1="82" x2="316" y2="140" stroke="#6366F1" strokeWidth="2.2" />
                        <text x="180" y="158" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0F172A">
                          Violet bends sharpest • Red bends least
                        </text>
                      </svg>
                    )}

                    {activeBoardTab === 'chemistry' && (
                      <svg viewBox="0 0 360 175" className="w-full h-auto" aria-label="Interactive reaction energy curve">
                        <line x1="36" y1="142" x2="330" y2="142" stroke="#94A3B8" strokeWidth="1.5" />
                        <path
                          d="M 48 92 L 105 92 C 145 92, 160 32, 190 32 C 220 32, 235 122, 275 122 L 322 122"
                          fill="none"
                          stroke="#8B5CF6"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                        <circle cx="190" cy="32" r="5" fill="#1CC84C" />
                        <text x="190" y="21" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0F5132">Activation Peak (Ea)</text>
                        <text x="76" y="82" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">Reactants</text>
                        <text x="292" y="112" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">Products (ΔH &lt; 0)</text>
                      </svg>
                    )}
                  </div>
                </div>

                {/* Live Mentor Voice Bubble */}
                <div className="rounded-2xl bg-[#F4FDE8] border border-[#C7EA56] px-4 py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-[#1CC84C] text-white flex items-center justify-center shrink-0 font-black text-sm shadow-sm">
                      <Volume2 className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-black text-[#15803D]">
                        {board.mentor} · {board.subject}
                      </div>
                      <p className="text-xs font-semibold text-[#1D1E1C] leading-snug">
                        {board.quote}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-end gap-0.5 h-5 shrink-0" aria-hidden="true">
                    {[10, 18, 13, 20, 11].map((h, i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-[#1CC84C] animate-pulse"
                        style={{ height: `${h}px`, animationDelay: `${i * 120}ms` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold text-[#5A5E5B]">
                    One-tap Google &amp; Email entry
                  </span>
                  <a
                    href={AI_APP_URL}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#138F36] hover:text-[#0F5132]"
                  >
                    Try Live Board Free <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ALL 12 EXPERT AI MENTORS DIRECTORY */}
        <section id="mentors-grid" className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bubble-prompt text-[10.5px] font-black tracking-widest uppercase mb-3">
                <Users className="w-3.5 h-3.5 text-[#138F36]" /> 6 School Subjects + 6 Life &amp; Future Tracks
              </div>
              <h2 className="font-display text-[28px] sm:text-[36px] font-black text-[#1D1E1C] tracking-tight leading-[1.12]">
                12 Dedicated <span className="text-[#138F36]">1-on-1 Growth Mentors</span>
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="inline-flex flex-wrap items-center gap-2 bg-white p-1.5 rounded-full border border-[#1D1E1C]/10 shadow-sm self-start">
              {[
                { id: 'all', label: 'All Mentors (12)' },
                { id: 'academic', label: 'Academic Core (6)' },
                { id: 'skills', label: 'Life & Future Skills (6)' }
              ].map((pill) => {
                const active = mentorFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setMentorFilter(pill.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                      active
                        ? 'bg-[#111827] text-white shadow-sm'
                        : 'text-[#4B504C] hover:text-[#1D1E1C]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredMentors.map((mentor) => (
              <div
                key={mentor.id}
                className={`rounded-[26px] border p-4 flex flex-col justify-between shadow-sm hover:shadow-[0_14px_34px_rgba(29,30,28,0.08)] hover:-translate-y-0.5 transition-all ${mentor.cardBg}`}
              >
                <div>
                  <div className="rounded-2xl overflow-hidden border border-black/5 bg-white mb-4 aspect-[280/155]">
                    <MentorPortrait mentor={mentor} />
                  </div>

                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-display font-black text-[17px] text-[#1D1E1C]">
                        {mentor.name}
                      </h3>
                      <BadgeCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 border border-black/10 text-[#4B504C] shrink-0">
                      1-1 Mentor
                    </span>
                  </div>

                  <div className="text-[11.5px] font-extrabold text-[#138F36] mb-2">
                    {mentor.role}
                  </div>
                  <p className="text-[12.5px] text-[#4B504C] font-medium leading-relaxed mb-4">
                    {mentor.desc}
                  </p>
                </div>

                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <a
                    href={AI_APP_URL}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-extrabold transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#1CC84C]" /> Call Live Now
                  </a>
                  <a
                    href={AI_APP_URL}
                    className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-white border border-black/10 hover:border-[#1CC84C] text-[#1D1E1C] text-xs font-bold transition-colors"
                  >
                    Classroom <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. INTERACTIVE CLASSROOM + INSTANT PRACTICE WORKSPACE */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left Bento: Live AI Classroom + Notebook Vision */}
            <div className="rounded-[28px] bg-white border border-[#B4E0D8] p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D5EFEA] text-[#0F5132] text-[10.5px] font-black uppercase tracking-wider">
                    <Video className="w-3.5 h-3.5" /> AI Classroom &amp; Notebook Vision
                  </span>
                  <span className="text-[11px] font-bold text-[#138F36]">Auto Board • Voice On</span>
                </div>

                <h3 className="font-display text-[22px] sm:text-[26px] font-black text-[#1D1E1C] mb-2">
                  Show your notebook camera or upload chapter PDFs.
                </h3>
                <p className="text-[13.5px] text-[#4B504C] font-medium mb-5">
                  Students never get stuck alone at night. Point your camera at any textbook question or tap a 1-click helper chip below:
                </p>

                {/* Split Mini Screen Preview */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="rounded-2xl overflow-hidden border border-slate-200 bg-[#F6F3EC] aspect-[16/10] relative">
                    <MentorPortrait mentor={MENTORS[0]} />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-bold">
                      Ananya Ma&apos;am
                    </span>
                  </div>
                  <div className="rounded-2xl border border-[#CBECE3] bg-gradient-to-br from-[#F4FCFA] to-[#E6FAF4] flex flex-col items-center justify-center p-3 text-center">
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#B4E0D8] flex items-center justify-center text-[#138F36] mb-1.5 shadow-sm">
                      <Camera className="w-4 h-4" />
                    </div>
                    <div className="text-xs font-extrabold text-[#1D1E1C]">Your Notebook</div>
                    <div className="text-[10.5px] text-[#5A5E5B]">Snap homework or turn on mic</div>
                  </div>
                </div>

                {/* Interactive Helper Chips */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {Object.entries(CLASSROOM_PROMPTS).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveClassroomPrompt(key)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all inline-flex items-center gap-1.5 ${
                        activeClassroomPrompt === key
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-[#F8FAFC] text-[#1D1E1C] border-slate-200 hover:border-[#1CC84C]'
                      }`}
                    >
                      <Lightbulb className="w-3 h-3 text-[#1CC84C]" />
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl bg-[#F4FBF8] border border-[#CBECE3] p-3.5 text-xs font-semibold text-[#1D1E1C] leading-relaxed mb-5">
                  <span className="text-[#138F36] font-extrabold">Live Reply: </span>
                  {CLASSROOM_PROMPTS[activeClassroomPrompt].reply}
                </div>
              </div>

              <div className="rounded-2xl bg-[#D5EFEA]/70 border border-[#B4E0D8] p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <FileUp className="w-4.5 h-4.5 text-[#0F5132] shrink-0" />
                  <span className="text-xs font-bold text-[#1D1E1C]">
                    Upload any NCERT / board PDF chapter for instant step cards
                  </span>
                </div>
                <a
                  href={AI_APP_URL}
                  className="px-3.5 py-2 rounded-xl bg-[#111827] text-white text-xs font-extrabold shrink-0 hover:bg-black"
                >
                  Open Lesson →
                </a>
              </div>
            </div>

            {/* Right Bento: Instant Chapter Test & Practice Generator */}
            <div className="rounded-[28px] bg-white border border-[#E3D6AD] p-6 sm:p-7 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2EAD0] text-[#9A5B13] text-[10.5px] font-black uppercase tracking-wider">
                    <Target className="w-3.5 h-3.5" /> Test &amp; Practice Engine
                  </span>
                  <span className="text-[11px] font-bold text-[#9A5B13]">Instant Hints &amp; Weak-Area Retry</span>
                </div>

                <h3 className="font-display text-[22px] sm:text-[26px] font-black text-[#1D1E1C] mb-2">
                  Custom chapter quizzes in 5 seconds.
                </h3>
                <p className="text-[13.5px] text-[#4B504C] font-medium mb-5">
                  Pick any topic from Class 1 to 12, choose Practice Mode or Timed Mock Test, and track weak spots inside your Study Log:
                </p>

                {/* Topic Selector */}
                <div className="mb-4">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#5A5E5B] mb-2">
                    1. Popular Practice Topics
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Quadratic Equations',
                      'Laws of Motion',
                      'Chemical Reactions',
                      'Photosynthesis',
                      'Compounding & SIP',
                      'AI & ML Basics'
                    ].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setPracticeConfig((p) => ({ ...p, topic: t }))}
                        className={`px-2.5 py-1 rounded-lg text-[11.5px] font-bold border transition-all ${
                          practiceConfig.topic === t
                            ? 'bg-[#1CC84C] text-[#052E16] border-[#1CC84C]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Config Controls */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#5A5E5B] mb-1.5">
                      2. Questions
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['5 Qs', '10 Qs', '15 Qs', '20 Qs'].map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={() => setPracticeConfig((p) => ({ ...p, count: q }))}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold border ${
                            practiceConfig.count === q
                              ? 'bg-[#111827] text-white border-[#111827]'
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#5A5E5B] mb-1.5">
                      3. Difficulty
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {['Easy', 'Medium', 'Hard'].map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setPracticeConfig((p) => ({ ...p, difficulty: lvl }))}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold border ${
                            practiceConfig.difficulty === lvl
                              ? 'bg-[#F2EAD0] text-[#78350F] border-[#C89B3C]'
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mb-5">
                  {['Practice Mode', 'Timed Test'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPracticeConfig((p) => ({ ...p, mode: m }))}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        practiceConfig.mode === m
                          ? 'bg-[#E6FAF6] border-[#10B981] text-[#065F46]'
                          : 'bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <div className="font-extrabold text-xs">{m}</div>
                      <div className="text-[10.5px] opacity-80">
                        {m === 'Practice Mode' ? 'Instant hints & solutions' : 'Exam timer & scorecard'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <div className="text-xs text-[#5A5E5B] font-semibold">
                  Selected: <strong className="text-[#1D1E1C]">{practiceConfig.topic}</strong> · {practiceConfig.count} · {practiceConfig.difficulty}
                </div>
                <a
                  href={AI_APP_URL}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#111827] hover:bg-black text-white text-xs font-extrabold shadow-sm transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#1CC84C]" /> Start Practice Set →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 4. DIRECT LOG IN LAUNCHPAD CARD */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-8">
          <div className="rounded-[32px] bg-[#111827] text-white p-7 sm:p-11 relative overflow-hidden shadow-[0_24px_60px_rgba(17,24,39,0.24)]">
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-25 blur-[90px]"
              style={{ background: 'radial-gradient(circle, #1CC84C 0%, transparent 70%)' }}
            />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-7 text-center md:text-left">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#4ADE80] text-[11px] font-black uppercase tracking-widest mb-4">
                  <Sparkles className="w-3.5 h-3.5" /> Ready in 10 Seconds
                </div>
                <h2 className="font-display text-[28px] sm:text-[36px] font-black leading-tight mb-2.5">
                  Start learning live with your AI Mentor today.
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-300 font-medium leading-relaxed">
                  One-tap Google Sign-In or Email access on <strong className="text-white">ai.growtopper.app</strong> for students, parents &amp; schools across Class 1–12.
                </p>
              </div>

              <div className="flex flex-col items-center md:items-end gap-2.5 shrink-0 w-full md:w-auto">
                <a
                  href={AI_APP_URL}
                  className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#1CC84C] hover:bg-[#18b343] text-[#052E16] font-display font-black text-[15px] shadow-[0_14px_34px_rgba(28,200,76,0.35)] transition-all"
                >
                  Log In at ai.growtopper.app <ArrowRight className="w-4.5 h-4.5" />
                </a>
                <span className="text-[11px] text-slate-400 font-semibold">
                  Redirects safely to https://ai.growtopper.app
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
