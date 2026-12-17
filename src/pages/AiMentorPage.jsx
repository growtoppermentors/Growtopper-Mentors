import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';
import { requestParentConsent } from '../utils/parentConsent';
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Camera,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Eye,
  FileText,
  HelpCircle,
  Lightbulb,
  Lock,
  Mic,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Volume2,
  XCircle
} from 'lucide-react';

const AI_APP_URL = 'https://ai.growtopper.app';

const WHITEBOARD_TABS = {
  maths: {
    label: 'Maths',
    mentor: 'Ananya Ma\'am · Mathematics',
    equation: 'y = (x - 1)(x - 3)',
    stepTag: 'Parabola & Vertex',
    quote: '"Roots are x = 1 and x = 3 — so the turning point sits cleanly in the middle at (2, -1)."'
  },
  physics: {
    label: 'Physics',
    mentor: 'Rohan Sir · Physics',
    equation: 'n₁ sin θ₁ = n₂ sin θ₂',
    stepTag: 'Prism Refraction',
    quote: '"Notice why violet slows down more than red as white light passes through glass."'
  },
  chemistry: {
    label: 'Chemistry',
    mentor: 'Dr. Kavita Ma\'am · Chemistry',
    equation: 'NaHCO₃ + CH₃COOH → CO₂ ↑',
    stepTag: 'Reaction Kinetics',
    quote: '"Once reactants cross the activation hill, heat and CO₂ bubbles release quickly."'
  }
};

const SESSION_FLOW = [
  {
    step: 'Step 01',
    title: 'Scan or Speak',
    desc: 'Ask a doubt by voice or point your camera directly at any Grade 6–12 notebook question or NCERT page.',
    bg: 'bg-[#EEFBF7] border-[#BDE8D9]',
    badge: 'bg-white text-[#0F5132] border-[#BDE8D9]',
    Icon: Mic
  },
  {
    step: 'Step 02',
    title: 'Solve Step-by-Step',
    desc: 'Watch your mentor sketch graphs, equations, and circuits live on the whiteboard while guiding your own logic.',
    bg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    badge: 'bg-white text-[#7C4A03] border-[#E6D7B2]',
    Icon: Camera
  },
  {
    step: 'Step 03',
    title: 'Quiz & Lock Mastery',
    desc: 'Take a 5-second chapter quiz (Easy to HOTS) and let your Study Log automatically track weak topics.',
    bg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    badge: 'bg-white text-[#1E3A8A] border-[#CBD3F2]',
    Icon: ClipboardCheck
  }
];

const BOARD_ORDER = ['maths', 'physics', 'chemistry'];
const BOARD_CYCLE_MS = 3600;

const SAFETY_GUARDRAILS = [
  {
    title: 'Zero Ads or Social Distractions',
    desc: 'Strictly built for Grades 6–12 study—no ad pixels, autoplay reels, or off-topic feeds.',
    Icon: ShieldCheck,
    bg: 'bg-[#EEFBF7] border-[#BDE8D9] text-[#0F5132]'
  },
  {
    title: 'Camera & Mic Off by Default',
    desc: 'Microphone and notebook camera stay inactive until your child taps Join Call or Camera.',
    Icon: Lock,
    bg: 'bg-[#FAF5E8] border-[#E6D7B2] text-[#7C4A03]'
  },
  {
    title: 'School-Aligned NCERT Guardrails',
    desc: 'Answers stay anchored to CBSE, ICSE, and NCERT steps—never open-web distractions.',
    Icon: BookOpen,
    bg: 'bg-[#EFF2FC] border-[#CBD3F2] text-[#1E3A8A]'
  },
  {
    title: 'DPDP Act 2023 Parent Control',
    desc: 'Signed verifiable parental consent with 1-click data summary or erasure anytime.',
    Icon: Eye,
    bg: 'bg-[#FDF2F8] border-[#FBCFE8] text-[#9D174D]'
  }
];

const FAMILY_STORIES = [
  {
    tag: 'Parent · Grade 8 CBSE',
    quote: '“We finally see what our child actually revised each evening instead of guessing before unit tests.”',
    name: 'Priya Mehta',
    note: 'Uses Parent Study Log & Maths Whiteboard',
    cardBg: 'bg-[#EEFBF7] border-[#BDE8D9]',
    tagCls: 'text-[#0F5132] border-[#BDE8D9]'
  },
  {
    tag: 'Student · Grade 10',
    quote: '“Instead of copying solutions, the whiteboard breaks sums down step-by-step like a calm tutor sitting beside me.”',
    name: 'Rohan K.',
    note: 'Uses Voice Doubt Solving & Quick Checks',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    tagCls: 'text-[#1E3A8A] border-[#CBD3F2]'
  },
  {
    tag: 'Parent · Grade 9 ICSE',
    quote: '“Nighttime homework stress dropped in week one. Even late 10 PM doubts get solved cleanly without tuition travel.”',
    name: 'Sandeep Rao',
    note: 'Uses Physics & Chemistry Voice Help',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    tagCls: 'text-[#7C4A03] border-[#E6D7B2]'
  }
];

const AIMENTOR_FAQS = [
  {
    q: 'Does AI Mentor give away homework answers to copy, or make my child think?',
    a: 'It teaches through guided Socratic steps. Mentors explain one logical step at a time on the whiteboard and run 5-second Quick Checks so students understand concepts rather than copy-pasting solutions.'
  },
  {
    q: 'Do I need a card or UPI autopay for the 3-day free trial? What happens on Day 4?',
    a: 'No card or payment mandate is collected to start the 3-day trial, and there is zero automatic charge on Day 4. You can review all transparent mentorship options upfront on our Pricing page and continue only if your family finds value.'
  },
  {
    q: 'Which classes and school boards are supported?',
    a: 'Growtopper AI Mentor supports students in Grades 6–12 across CBSE, ICSE, NCERT, and major Indian state boards, alongside 6 life and future-skill mentors covering AI, Coding, Financial Literacy, Focus, and Career Clarity.'
  },
  {
    q: 'How is this safer and more effective than free AI chatbots like ChatGPT?',
    a: 'General chatbots are unguided text boxes that dump direct answers and allow off-topic distractions. Growtopper combines live voice, a visual whiteboard, NCERT/school alignment, DPDP parental consent controls, and a Parent Study Log built specifically for Indian school families.'
  },
  {
    q: 'Is my child’s voice, camera, and study data safe under India’s DPDP Act 2023?',
    a: 'Yes. Microphone and notebook camera permissions remain off until explicitly tapped by the student, behavioral ad tracking of minors is disabled, and parents can inspect consent receipts or request full erasure anytime via /privacy-rights.'
  },
  {
    q: 'Can we combine AI Classroom with a real 1-on-1 human Growtopper mentor?',
    a: 'Yes. Families can pair daily AI Classroom study with Growtopper’s 1-on-1 Clarity Session or 30-Day Growth Challenge for weekly human accountability, mindset coaching, and personalized academic roadmaps.'
  }
];

const PARENT_COMPARISON = [
  {
    topic: 'Cost of 1-1 Human Tutors',
    oldWay: '₹1,500–₹3,000/month per subject for home 1-1 tutors.',
    newWay: 'All 12 subjects & growth tracks in one affordable plan.'
  },
  {
    topic: 'Daily Time & Productivity',
    oldWay: 'Fixed schedules & hours wasted commuting after school.',
    newWay: 'Starts live in 10 seconds at home — saves 1+ hr daily.'
  },
  {
    topic: '1-Tutor Skill Limit',
    oldWay: 'One tutor rarely masters Maths, Science, Coding & Finance.',
    newWay: '12 specialist mentors switch seamlessly in one tap.'
  },
  {
    topic: 'School Alignment',
    oldWay: 'Coaching runs a different chapter than tomorrow\'s school test.',
    newWay: 'Matches your child\'s exact after-school chapter & pace.'
  },
  {
    topic: '10 PM Homework Doubts',
    oldWay: 'Wait till tomorrow\'s class or get stuck alone.',
    newWay: 'Voice mentor & camera scan guide steps 24×7.'
  },
  {
    topic: 'Video Lecture Apps',
    oldWay: 'Passive watching — easy to zone out and forget.',
    newWay: 'Auto whiteboard + Quick Checks force active thinking.'
  },
  {
    topic: 'Parent Clarity',
    oldWay: 'Months pass with zero insight into weak chapters.',
    newWay: 'Instant chapter quizzes & Study Log flag weak topics.'
  },
  {
    topic: 'Beyond Textbooks',
    oldWay: 'Pure ratta — zero AI, money, or career direction.',
    newWay: '6 school subjects + 6 AI, finance, focus & career mentors.'
  }
];

const MENTORS = [
  {
    id: 'ananya',
    name: 'Ananya Ma\'am',
    role: 'Mathematics',
    category: 'academic',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    visualType: 'maths',
    desc: 'Visual graphs & everyday cricket/train math logic.'
  },
  {
    id: 'rohan',
    name: 'Rohan Sir',
    role: 'Physics',
    category: 'academic',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    visualType: 'physics',
    desc: 'Clear concepts via cycle brakes, swings & optics.'
  },
  {
    id: 'kavita',
    name: 'Dr. Kavita Ma\'am',
    role: 'Chemistry',
    category: 'academic',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    visualType: 'chem',
    desc: 'Equations & bonding explained through real reactions.'
  },
  {
    id: 'siddharth',
    name: 'Siddharth Sir',
    role: 'Biology',
    category: 'academic',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    visualType: 'bio',
    desc: 'Dense NCERT diagrams turned into memorable stories.'
  },
  {
    id: 'meera',
    name: 'Meera Ma\'am',
    role: 'History, Civics & Geo',
    category: 'academic',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    visualType: 'sst',
    desc: 'Cause-effect timelines built for full exam marks.'
  },
  {
    id: 'vikram',
    name: 'Vikram Sir',
    role: 'English & Comp. Science',
    category: 'academic',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    visualType: 'cs',
    desc: 'Crisp essay structure, grammar & clean coding logic.'
  },
  {
    id: 'arjun',
    name: 'Arjun Sir',
    role: 'AI & Future Tech',
    category: 'skills',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    visualType: 'ai',
    desc: 'How algorithms, AI & smart apps actually work.'
  },
  {
    id: 'nidhi',
    name: 'Nidhi Ma\'am',
    role: 'Finance & Money',
    category: 'skills',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    visualType: 'finance',
    desc: 'Saving, compounding & smart digital rupee habits.'
  },
  {
    id: 'kabir',
    name: 'Kabir Sir',
    role: 'Business & Startups',
    category: 'skills',
    cardBg: 'bg-[#EFFBF7] border-[#BDE8D9]',
    visualType: 'biz',
    desc: 'Customer thinking, pricing & structured pitching.'
  },
  {
    id: 'vedant',
    name: 'Acharya Vedant',
    role: 'Gita & Mind Clarity',
    category: 'skills',
    cardBg: 'bg-[#FAF5E8] border-[#E6D7B2]',
    visualType: 'gita',
    desc: 'Calm exam focus, consistency & steady discipline.'
  },
  {
    id: 'devraj',
    name: 'Coach Devraj',
    role: 'Sports & Fitness',
    category: 'skills',
    cardBg: 'bg-[#FDF0F5] border-[#ECC5D5]',
    visualType: 'sports',
    desc: 'Stamina, nutrition, recovery & match temperament.'
  },
  {
    id: 'priya',
    name: 'Priya Ma\'am',
    role: 'Career Architect',
    category: 'skills',
    cardBg: 'bg-[#EFF2FC] border-[#CBD3F2]',
    visualType: 'career',
    desc: 'Stream choices & roadmaps from Grade 6 to college.'
  }
];

const CLASSROOM_CHIPS = {
  simpler: {
    label: 'Simpler Example',
    reply: 'Think of roots x = 1 and x = 3 as two boundary cones — the exact center sits at x = 2.'
  },
  hint: {
    label: 'Small Hint',
    reply: 'Step 1: Find midpoint (1 + 3) ÷ 2 = 2, then substitute x = 2 back into (x - 1)(x - 3).'
  },
  check: {
    label: 'Quick Check',
    reply: 'Quick check: if a parabola crosses x = 2 and x = 6, where is its vertex x-value?'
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
      'Growtopper 1-1 AI Mentor for Grades 6–12 (CBSE, ICSE, NCERT). Live voice tutoring, notebook camera help, auto whiteboard, and chapter quizzes.',
    canonicalPath: '/aimentor',
    ogImage: '/og-aimentor.png'
  });

  const [activeBoardTab, setActiveBoardTab] = useState('maths');
  const [boardPaused, setBoardPaused] = useState(false);
  const [mentorCategory, setMentorCategory] = useState('academic');
  const [activeChip, setActiveChip] = useState('simpler');
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (boardPaused) return;
    const timer = setInterval(() => {
      setActiveBoardTab((prev) => {
        const idx = BOARD_ORDER.indexOf(prev);
        return BOARD_ORDER[(idx + 1) % BOARD_ORDER.length];
      });
    }, BOARD_CYCLE_MS);
    return () => clearInterval(timer);
  }, [boardPaused]);

  const board = WHITEBOARD_TABS[activeBoardTab];
  const visibleMentors = MENTORS.filter((m) => m.category === mentorCategory);

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#111827] font-['Plus_Jakarta_Sans','Outfit',sans-serif] allow-select flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-28">
        {/* 1. PREMIUM EDITORIAL HERO + CENTERED MOBILE CLASSROOM FRAME */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-16 md:pb-24 relative">
          {/* Refined Pastel Ambient Halo */}
          <div
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[92%] max-w-4xl h-80 rounded-full opacity-55 blur-[100px]"
            style={{
              background:
                'radial-gradient(circle at 28% 38%, #A7F3D0 0%, transparent 55%), radial-gradient(circle at 75% 50%, #C7D2FE 0%, transparent 55%)'
            }}
          />

          <div className="relative z-10 text-center max-w-3xl mx-auto mb-9 sm:mb-11">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#B4E0D8] shadow-sm mb-5">
              <span className="w-2 h-2 rounded-full bg-[#1CC84C] animate-pulse" />
              <span className="font-['Outfit',sans-serif] text-[10.5px] sm:text-[11px] font-extrabold tracking-[0.18em] uppercase text-[#0F5132]">
                Grades 6–12 • CBSE • ICSE • NCERT
              </span>
            </div>

            <h1 className="font-['Outfit',sans-serif] text-[36px] sm:text-[52px] lg:text-[60px] font-extrabold text-[#111827] leading-[1.03] tracking-[-0.03em] mb-4">
              Personal{' '}
              <span className="font-['Instrument_Serif',Georgia,serif] italic font-normal text-[#0F7A3A] tracking-normal">
                1-on-1
              </span>{' '}
              AI Tutoring for Indian Students.
            </h1>

            <p className="text-[15px] sm:text-[17px] font-medium text-[#4B5563] max-w-xl mx-auto leading-relaxed">
              Voice explanations, notebook camera scanning &amp; live step-by-step whiteboards—built cleanly so parents get total peace of mind.
            </p>
          </div>

          {/* Floating Student Workspace Frame — Cleanly Centered on Mobile, Rich Split on Desktop */}
          <div
            onMouseEnter={() => setBoardPaused(true)}
            onMouseLeave={() => setBoardPaused(false)}
            className="relative z-10 max-w-5xl mx-auto rounded-[28px] sm:rounded-[34px] bg-white border border-slate-200/90 shadow-[0_28px_78px_rgba(17,24,39,0.1)] overflow-hidden"
          >
            {/* Classroom Top Bar — Centered cleanly on mobile, left/right on tablet+desktop */}
            <div className="px-4 sm:px-6 py-3.5 bg-[#F8FAFC] border-b border-slate-200/80 flex flex-col items-center text-center md:flex-row md:justify-between md:text-left gap-3">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <span className="inline-flex items-center gap-2 font-['Outfit',sans-serif] text-[13px] font-extrabold text-[#111827]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1CC84C] animate-pulse shrink-0" />
                  Growtopper AI Classroom
                </span>
                <span className="inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0F5132]">
                  3-Day Free Trial
                </span>
              </div>

              <div className="inline-flex items-center justify-center gap-1 bg-white p-1 rounded-full border border-slate-200 shadow-sm">
                {BOARD_ORDER.map((key) => {
                  const tab = WHITEBOARD_TABS[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveBoardTab(key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all duration-300 ${
                        activeBoardTab === key
                          ? 'bg-[#111827] text-white shadow-sm'
                          : 'text-[#374151] hover:text-[#111827]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split Body */}
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left 7 cols: Auto-Animating Live Whiteboard */}
              <div
                key={activeBoardTab}
                className="lg:col-span-7 min-w-0 overflow-hidden rounded-2xl bg-[#F8FAFC] border border-slate-200 p-3.5 sm:p-4 flex flex-col justify-between gt-board-animate"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2 mb-3">
                    <span className="inline-block max-w-full px-2.5 sm:px-3 py-1 rounded-lg bg-white border border-slate-200 font-mono text-[11px] sm:text-[13px] font-bold text-[#111827] break-words">
                      {board.equation}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-wider text-[#0F5132]">
                      {board.stepTag}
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

              {/* Right 5 cols: 3 Crisp Live Product Highlights */}
              <div className="lg:col-span-5 min-w-0 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
                <div className="rounded-2xl bg-[#EEFBF7] border border-[#BDE8D9] p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#BDE8D9] text-[#0F5132] flex items-center justify-center shrink-0">
                    <Mic className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-['Outfit',sans-serif] font-extrabold text-sm text-[#111827]">Ask by Voice</div>
                    <p className="text-xs font-medium text-[#374151] mt-0.5 leading-snug">
                      Talk naturally — board draws every step live.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#FAF5E8] border border-[#E6D7B2] p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#E6D7B2] text-[#7C4A03] flex items-center justify-center shrink-0">
                    <Camera className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-['Outfit',sans-serif] font-extrabold text-sm text-[#111827]">Scan Notebook</div>
                    <p className="text-xs font-medium text-[#374151] mt-0.5 leading-snug">
                      Show any sum or PDF chapter for instant hints.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#EFF2FC] border border-[#CBD3F2] p-4 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#CBD3F2] text-[#1E3A8A] flex items-center justify-center shrink-0">
                    <ClipboardCheck className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-['Outfit',sans-serif] font-extrabold text-sm text-[#111827]">5-Sec Chapter Quiz</div>
                    <p className="text-xs font-medium text-[#374151] mt-0.5 leading-snug">
                      Practice weak topics before unit &amp; board exams.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. STRATEGIC 3-STEP SESSION FLOW (Clean Visual Loop) */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16 sm:pb-20 lg:pb-24">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="font-['Outfit',sans-serif] text-[26px] sm:text-[36px] font-extrabold text-[#111827] tracking-[-0.02em] leading-tight mb-2">
              How a{' '}
              <span className="font-['Instrument_Serif',Georgia,serif] italic font-normal text-[#0F7A3A]">
                20-Minute Session
              </span>{' '}
              Works
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4B5563] font-medium">
              A calm three-step rhythm built for daily consistency after school.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {SESSION_FLOW.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.step}
                  className={`rounded-[24px] border p-6 shadow-sm flex flex-col justify-between ${item.bg}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-extrabold ${item.badge}`}
                      >
                        <Icon className="w-3.5 h-3.5" /> {item.step}
                      </span>
                    </div>
                    <h3 className="font-['Outfit',sans-serif] text-[19px] font-extrabold text-[#111827] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-[#374151] font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. INTERACTIVE DOUBT CONTROLS (Hands-On Parent & Student Proof) */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16 sm:pb-20 lg:pb-24">
          <div className="rounded-[28px] bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Guided Logic — Zero Copying
              </div>
              <h2 className="font-['Outfit',sans-serif] text-[22px] sm:text-[26px] font-extrabold text-[#111827] leading-tight mb-2">
                Teaches your child how to think—never gives away shortcuts.
              </h2>
              <p className="text-sm text-[#4B5563] font-medium leading-relaxed mb-4">
                Tap a classroom control to see how mentors respond when a student gets stuck:
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                {Object.entries(CLASSROOM_CHIPS).map(([key, chip]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActiveChip(key)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold border transition-all ${
                      activeChip === key
                        ? 'bg-[#111827] text-white border-[#111827]'
                        : 'bg-slate-50 text-[#111827] border-slate-300 hover:border-[#111827]'
                    }`}
                  >
                    <Lightbulb className="w-3.5 h-3.5" /> {chip.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#0F5132] mb-1.5">
                Live Mentor Guidance Preview
              </div>
              <p className="text-[14.5px] font-semibold text-[#111827] leading-relaxed mb-4">
                {CLASSROOM_CHIPS[activeChip].reply}
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-bold text-[#374151]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200">
                  <FileText className="w-3.5 h-3.5 text-[#0F5132]" /> NCERT / Board PDF Upload
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200">
                  <Camera className="w-3.5 h-3.5 text-[#0F5132]" /> Notebook Camera Scan
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3B. PARENT STUDY LOG PREVIEW & CHILD SAFETY GUARDRAILS */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16 sm:pb-20 lg:pb-24">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" /> Built for Parent Peace of Mind
            </div>
            <h2 className="font-['Outfit',sans-serif] text-[26px] sm:text-[36px] font-extrabold text-[#111827] tracking-[-0.02em] leading-tight mb-2">
              See What Your Child{' '}
              <span className="font-['Instrument_Serif',Georgia,serif] italic font-normal text-[#0F7A3A]">
                Actually Learned
              </span>
            </h2>
            <p className="text-sm sm:text-[15px] text-[#4B5563] font-medium">
              Every session updates a clear Parent Study Log—backed by strict child-safety and DPDP Act 2023 guardrails.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Left 6 cols: Tangible Parent Study Log UI Preview */}
            <div className="lg:col-span-6 rounded-[26px] bg-white border border-slate-200/90 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200/80">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#0F5132] font-['Outfit',sans-serif] font-extrabold text-sm">
                      A
                    </div>
                    <div>
                      <div className="font-['Outfit',sans-serif] font-extrabold text-sm text-[#111827]">
                        Sample Parent Study Log
                      </div>
                      <div className="text-[11px] font-semibold text-[#6B7280]">
                        Aarav · Class 9 CBSE · Evening Revision
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#0F5132] text-[10.5px] font-extrabold">
                    Safe Mode Active
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5 my-4">
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3 text-center">
                    <div className="inline-flex items-center justify-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280] mb-0.5">
                      <Clock className="w-3 h-3 text-[#0F7A3A]" /> Time
                    </div>
                    <div className="font-['Outfit',sans-serif] font-black text-lg text-[#111827]">24 min</div>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3 text-center">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280] mb-0.5">
                      Quick Check
                    </div>
                    <div className="font-['Outfit',sans-serif] font-black text-lg text-[#0F7A3A]">4 / 5</div>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-3 text-center">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280] mb-0.5">
                      Hints Used
                    </div>
                    <div className="font-['Outfit',sans-serif] font-black text-lg text-[#1E3A8A]">2 Steps</div>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="rounded-xl bg-[#EEFBF7] border border-[#BDE8D9] px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <span className="font-bold text-[#111827]">Chapter: Quadratic Equations</span>
                    <span className="font-extrabold text-[#0F5132] shrink-0">Concept Solid</span>
                  </div>
                  <div className="rounded-xl bg-[#FAF5E8] border border-[#E6D7B2] px-3.5 py-2.5 flex items-center justify-between gap-2">
                    <span className="font-bold text-[#111827]">Flagged for Tomorrow: Sign Convention</span>
                    <span className="font-extrabold text-[#7C4A03] shrink-0">Review Ready</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-bold text-[#4B5563]">
                <span>Guided logic verified — zero answer copying</span>
                <Link to="/privacy-rights" className="text-[#0F7A3A] hover:underline">
                  Manage Child Data →
                </Link>
              </div>
            </div>

            {/* Right 6 cols: 4 Child-Safety & DPDP Guardrails */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SAFETY_GUARDRAILS.map((item) => {
                const Icon = item.Icon;
                return (
                  <div
                    key={item.title}
                    className={`rounded-[22px] border p-5 flex flex-col justify-between shadow-sm ${item.bg}`}
                  >
                    <div>
                      <div className="w-9 h-9 rounded-xl bg-white/90 border border-current/15 flex items-center justify-center mb-3">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <h3 className="font-['Outfit',sans-serif] font-extrabold text-[15.5px] text-[#111827] mb-1.5 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[12.5px] text-[#374151] font-medium leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. CRYSTAL-CLEAR PARENT COMPARISON TABLE */}
        <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16 sm:pb-20 lg:pb-24">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5" /> Parent Decision Clarity
            </div>
            <h2 className="font-['Outfit',sans-serif] text-[26px] sm:text-[36px] font-extrabold text-[#111827] tracking-[-0.02em] leading-tight mb-2">
              Real Study Problems.{' '}
              <span className="font-['Instrument_Serif',Georgia,serif] italic font-normal text-[#0F7A3A]">
                Clear Solutions.
              </span>
            </h2>
          </div>

          <div className="rounded-[28px] bg-white border border-slate-200/90 shadow-sm overflow-hidden">
            <div className="hidden md:grid grid-cols-12 bg-[#111827] text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3.5">
              <div className="col-span-3">Daily Challenge</div>
              <div className="col-span-4 text-rose-200">1-1 Human Tutors &amp; Apps</div>
              <div className="col-span-5 text-[#4ADE80]">Growtopper AI Mentor</div>
            </div>

            <div className="divide-y divide-slate-200/80">
              {PARENT_COMPARISON.map((row) => (
                <div
                  key={row.topic}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 px-5 sm:px-6 py-3.5 sm:py-4 items-center"
                >
                  <div className="md:col-span-3 font-['Outfit',sans-serif] font-extrabold text-[15px] text-[#111827]">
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
        </section>

        {/* 5. TABBED 12-MENTOR TRACK EXPLORER (Clean 6-Card Grid — Zero Bloat) */}
        <section id="mentors-grid" className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-16 sm:pb-20 lg:pb-24">
          <div className="flex flex-col items-center text-center md:flex-row md:items-end md:justify-between md:text-left gap-4 mb-8 sm:mb-9">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-2.5 shadow-sm">
                <BookOpen className="w-3.5 h-3.5" /> Included in Your 3-Day Free Trial
              </div>
              <h2 className="font-['Outfit',sans-serif] text-[26px] sm:text-[34px] font-extrabold text-[#111827] tracking-[-0.02em] leading-tight">
                12 Mentors Across{' '}
                <span className="font-['Instrument_Serif',Georgia,serif] italic font-normal text-[#0F7A3A]">
                  School &amp; Life
                </span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-white p-1.5 rounded-full border border-slate-200 shadow-sm">
              {[
                { id: 'academic', label: '6 School Subjects' },
                { id: 'skills', label: '6 Life & Future Skills' }
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setMentorCategory(pill.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                    mentorCategory === pill.id
                      ? 'bg-[#111827] text-white shadow-sm'
                      : 'text-[#374151] hover:text-[#111827]'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
            {visibleMentors.map((mentor) => (
              <div
                key={mentor.id}
                className={`rounded-[22px] border p-5 flex flex-col justify-between shadow-sm ${mentor.cardBg}`}
              >
                <div>
                  <div className="mb-3.5">
                    <SubjectVisual type={mentor.visualType} />
                  </div>
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <h3 className="font-['Outfit',sans-serif] font-extrabold text-[16px] text-[#111827]">
                      {mentor.name}
                    </h3>
                    <BadgeCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
                  </div>
                  <div className="text-xs font-extrabold text-[#0F5132] mb-1.5">{mentor.role}</div>
                  <p className="text-[13px] text-[#374151] font-medium leading-snug">
                    {mentor.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5B: FAMILY TRUST, RATINGS & HUMAN MENTOR BRIDGE */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-2.5 shadow-sm">
                <Users className="w-3.5 h-3.5" /> Trusted Across India (Grades 6–12)
              </div>
              <h2 className="font-['Outfit',sans-serif] text-[26px] sm:text-[34px] font-extrabold text-[#111827] tracking-[-0.02em] leading-tight">
                Loved by Students.{' '}
                <span className="font-['Instrument_Serif',Georgia,serif] italic font-normal text-[#0F7A3A]">
                  Verified by Parents.
                </span>
              </h2>
            </div>

            <div className="flex items-center justify-center gap-4 bg-white rounded-2xl border border-slate-200/90 px-4 py-2.5 shadow-xs shrink-0">
              <div className="text-center px-2">
                <div className="flex items-center justify-center gap-1 font-['Outfit',sans-serif] font-black text-lg text-[#111827]">
                  4.8<span className="text-xs font-bold text-[#6B7280]">/5</span>
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280]">Parent Review</div>
              </div>
              <div className="w-px h-7 bg-slate-200" />
              <div className="text-center px-2">
                <div className="flex items-center justify-center gap-1 font-['Outfit',sans-serif] font-black text-lg text-[#111827]">
                  4.7<span className="text-xs font-bold text-[#6B7280]">/5</span>
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                </div>
                <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#6B7280]">Student Review</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {FAMILY_STORIES.map((story) => (
              <div
                key={story.name}
                className={`rounded-[24px] border p-5 sm:p-6 shadow-sm flex flex-col justify-between ${story.cardBg}`}
              >
                <div>
                  <span
                    className={`inline-block px-3 py-1 rounded-full bg-white border text-[10px] font-extrabold uppercase tracking-wider mb-3.5 ${story.tagCls}`}
                  >
                    {story.tag}
                  </span>
                  <p className="font-['Outfit',sans-serif] font-bold text-[15px] sm:text-[15.5px] text-[#111827] leading-snug mb-4">
                    {story.quote}
                  </p>
                </div>
                <div className="pt-3.5 border-t border-black/10">
                  <div className="font-['Outfit',sans-serif] font-extrabold text-sm text-[#111827]">{story.name}</div>
                  <div className="text-[11.5px] font-semibold text-[#4B5563]">{story.note}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Human Mentor Escalation Bridge */}
          <div className="rounded-2xl bg-white/95 border border-[#B4E0D8] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="text-xs sm:text-[13px] font-semibold text-[#374151]">
              <span className="font-extrabold text-[#0F5132]">Backed by Real Mentors:</span> Want weekly 1-on-1 human guidance alongside AI Classroom?
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0 text-xs font-extrabold">
              <Link to="/1-1-clarity-session-call" className="text-[#111827] hover:text-[#0F7A3A] underline underline-offset-4">
                Book 1-1 Clarity Session
              </Link>
              <span className="text-slate-300">•</span>
              <Link to="/30-days-growth-challenge" className="text-[#0F7A3A] hover:underline underline-offset-4">
                Explore 30-Day Challenge →
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 5C: PARENT & STUDENT FAQ ACCORDION */}
        <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0F5132] text-[11px] font-extrabold uppercase tracking-wider mb-3 shadow-sm">
              <HelpCircle className="w-3.5 h-3.5" /> Common Parent Questions
            </div>
            <h2 className="font-['Outfit',sans-serif] text-[26px] sm:text-[34px] font-extrabold text-[#111827] tracking-[-0.02em] leading-tight">
              Clear Answers Before{' '}
              <span className="font-['Instrument_Serif',Georgia,serif] italic font-normal text-[#0F7A3A]">
                You Begin
              </span>
            </h2>
          </div>

          <div className="space-y-3">
            {AIMENTOR_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-xs overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left"
                  >
                    <span className="font-['Outfit',sans-serif] font-extrabold text-[14.5px] sm:text-[15.5px] text-[#111827] leading-snug">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4.5 h-4.5 text-[#4B5563] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0F7A3A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-4 pt-0 text-[13.5px] text-[#4B5563] font-medium leading-relaxed border-t border-slate-100">
                      <div className="pt-3">{item.a}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: PARENT GUARANTEE & 3-STEP FREE TRIAL CLOSING CTA */}
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="rounded-[28px] sm:rounded-[34px] border border-emerald-200 bg-gradient-to-br from-[#ECFDF5] via-white to-[#F3EEFF] p-6 sm:p-10 shadow-[0_18px_48px_rgba(17,24,39,0.06)]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-emerald-200 text-[#065F46] text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.08em] sm:tracking-[0.14em] mb-3 shadow-xs whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-[#1CC84C] shrink-0" />
                  3-Day Free Trial • No Card Needed
                </div>
                <h2 className="font-['Outfit',sans-serif] text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111827] leading-tight">
                  Start in 30 seconds.{' '}
                  <span className="font-['Instrument_Serif',serif] italic font-normal text-[#047857]">
                    See the difference tonight.
                  </span>
                </h2>
                <p className="mt-2 text-sm sm:text-[15px] text-[#374151] font-medium leading-relaxed">
                  Designed for Indian Grades 6–12 families: safe school-aligned answers, transparent parent study logs, and zero pressure to continue after 3 days.
                </p>
              </div>

              <div className="shrink-0 w-full sm:w-auto flex flex-col items-center sm:items-end gap-2">
                <a
                  href={AI_APP_URL}
                  onClick={(e) => {
                    e.preventDefault();
                    requestParentConsent({
                      flow: 'ai-mentor-classroom',
                      targetUrl: AI_APP_URL,
                      newTab: false,
                      label: 'Give Consent & Open AI Classroom'
                    });
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#111827] hover:bg-black text-white font-['Outfit',sans-serif] font-extrabold text-[14px] sm:text-[14.5px] shadow-[0_12px_28px_rgba(17,24,39,0.18)] hover:scale-[1.02] active:scale-[0.98] transition-all text-center"
                >
                  Open AI Classroom Free
                  <ArrowRight className="w-4 h-4 text-[#4ADE80]" />
                </a>
                <div className="text-[11px] font-bold text-[#4B5563] text-center sm:text-right">
                  Zero auto-charge on Day 4 ·{' '}
                  <Link to="/pricing" className="text-[#047857] hover:underline">
                    View Pricing Plans
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  step: '01',
                  title: 'Pick Class 6–12 & Subject',
                  desc: 'Sign in with Google and select CBSE, ICSE, or NCERT.'
                },
                {
                  step: '02',
                  title: 'Speak or Show Notebook',
                  desc: 'Get live voice help and step-by-step whiteboard visuals.'
                },
                {
                  step: '03',
                  title: 'Parents Review Study Log',
                  desc: 'Clear scores, weak chapters, and time spent every day.'
                }
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-white/95 border border-slate-200/80 px-4 py-4 shadow-xs"
                >
                  <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#059669] mb-1">
                    Step {item.step}
                  </div>
                  <div className="font-['Outfit',sans-serif] font-extrabold text-[14.5px] text-[#111827] mb-1">
                    {item.title}
                  </div>
                  <p className="text-[12.5px] text-[#4B5563] font-medium leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* SINGLE FLOATING CTA PILL BELOW */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 w-full max-w-max pointer-events-none">
        <a
          href={AI_APP_URL}
          onClick={(e) => {
            e.preventDefault();
            requestParentConsent({
              flow: 'ai-mentor-classroom',
              targetUrl: AI_APP_URL,
              newTab: false,
              label: 'Give Consent & Start 3-Day Free Trial'
            });
          }}
          className="pointer-events-auto inline-flex items-center justify-center gap-3 px-7 sm:px-9 py-3.5 sm:py-4 rounded-full bg-[#111827] hover:bg-black text-white font-['Outfit',sans-serif] font-extrabold text-[14.5px] sm:text-[15.5px] tracking-tight shadow-[0_16px_42px_rgba(17,24,39,0.36)] ring-4 ring-white/85 hover:scale-[1.02] active:scale-[0.98] transition-all whitespace-nowrap"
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
