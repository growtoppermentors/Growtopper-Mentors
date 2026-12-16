import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import CohortSection from '../components/sections/CohortSection';
import FinalCTA from '../components/sections/FinalCTA';
import { allGuidesById } from '../data/examsAndScholarshipsData';
import usePageMeta from '../utils/usePageMeta';
import {
  ArrowLeft,
  Calendar,
  CheckCircle,
  ExternalLink,
  Shield,
  Users,
  BookOpen,
  Award,
  FileText,
  Clock,
  Sparkles,
  CheckSquare,
  ListChecks,
  ArrowRight
} from 'lucide-react';

const getThemeTokens = (color) => {
  switch (color) {
    case 'green':
      return {
        hero: 'from-[#FFFFFF] via-[#F2FCF8] to-[#D5EFEA]',
        border: 'border-[#B4E0D8]',
        pill: 'bg-[#ECFDF5] text-[#138F36] border-[#8AE3B2]',
        accent: 'text-[#138F36]',
        dot: 'border-[#1CC84C]',
        card: 'from-[#ECFDF5]/60 to-white border-[#CBECE3]'
      };
    case 'orange':
      return {
        hero: 'from-[#FFFFFF] via-[#FFFBF0] to-[#F2EAD0]',
        border: 'border-[#E3D6AD]',
        pill: 'bg-[#FFF9EC] text-[#B45309] border-[#F6E8CC]',
        accent: 'text-[#B45309]',
        dot: 'border-[#F59E0B]',
        card: 'from-[#FFF9EC]/70 to-white border-[#EEDDB9]'
      };
    case 'purple':
      return {
        hero: 'from-[#FFFFFF] via-[#F5F6FD] to-[#E8ECFA]',
        border: 'border-[#CCD4F3]',
        pill: 'bg-[#EEF2FF] text-[#3B5BDB] border-[#CCD4F3]',
        accent: 'text-[#3B5BDB]',
        dot: 'border-[#5B45FF]',
        card: 'from-[#EEF2FF]/60 to-white border-[#D7D2F5]'
      };
    default:
      return {
        hero: 'from-[#FFFFFF] via-[#F0FAF9] to-[#D6F8F3]',
        border: 'border-[#ACECE2]',
        pill: 'bg-[#E6FAF6] text-[#0D9488] border-[#ACECE2]',
        accent: 'text-[#0D9488]',
        dot: 'border-[#0EA5E9]',
        card: 'from-[#EFF8FF]/60 to-white border-[#C7E2FA]'
      };
  }
};

export default function GuideDetailPage({ onRequestInvite }) {
  const { id } = useParams();
  const guide = allGuidesById[id];

  usePageMeta({
    title: guide ? `${guide.title} 2027 Guide | Growtopper` : 'Guide Not Found | Growtopper',
    description: guide?.tagline || 'Verified 2026–2027 entrance exam & scholarship guide on Growtopper.',
    canonicalPath: guide?.link || '/exams-scholarships',
    ogImage: '/images/exams-preview.jpg',
    robots: guide ? undefined : 'noindex, nofollow'
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!guide) {
    return (
      <div className="min-h-[100dvh] bg-transparent font-sans flex flex-col">
        <Navbar onRequestInvite={onRequestInvite} />
        <main className="flex-1 flex flex-col items-center justify-center px-4 pt-28 pb-20 text-center">
          <div className="bg-white rounded-[32px] border border-[#1D1E1C]/10 p-8 sm:p-12 max-w-lg shadow-sm">
            <h1 className="font-display text-2xl sm:text-3xl font-black text-[#1D1E1C] mb-3">
              Guide Not Found
            </h1>
            <p className="text-[#4B504C] text-sm sm:text-base mb-6 font-medium">
              The exam or scholarship guide you looked for may have moved. Browse all 25+ Exams and 115+ Scholarships cleanly from our hub.
            </p>
            <Link
              to="/exams-scholarships"
              className="inline-flex items-center gap-2 pill-btn-ink px-6 py-3 rounded-full font-bold text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Exams & Scholarships
            </Link>
          </div>
        </main>
        <Footer onRequestInvite={onRequestInvite} />
      </div>
    );
  }

  const isExam = guide.categoryKind === 'exam';
  const theme = getThemeTokens(guide.color);
  const officialUrl = guide.website.startsWith('http')
    ? guide.website
    : `https://${guide.website}`;

  return (
    <div className="min-h-[100dvh] bg-transparent font-sans allow-select flex flex-col">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="flex-1">
        {/* Hero Card */}
        <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="mb-4">
            <Link
              to="/exams-scholarships"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#4B504C] hover:text-[#138F36] transition-colors bg-white px-3.5 py-2 rounded-full border border-[#1D1E1C]/10 shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Exams & Scholarships Hub
            </Link>
          </div>

          <div
            className={`bg-gradient-to-br ${theme.hero} rounded-[28px] sm:rounded-[34px] border ${theme.border} shadow-[0_14px_40px_rgba(29,30,28,0.06)] p-6 sm:p-10 text-center relative overflow-hidden`}
          >
            <div className="relative z-10 max-w-4xl mx-auto">
              <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bubble-prompt font-black text-[11px] uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5 text-[#138F36]" />
                  {guide.type} · 2026–2027 Guide
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-black border ${
                    guide.status === 'Active'
                      ? 'bg-[#ECFDF5] text-[#138F36] border-[#8AE3B2]'
                      : 'bg-[#FFF9EC] text-[#B45309] border-[#F6E8CC]'
                  }`}
                >
                  {guide.status === 'Active' ? (
                    <CheckCircle className="w-3 h-3" />
                  ) : (
                    <Calendar className="w-3 h-3" />
                  )}
                  {guide.status === 'Active' ? 'Active / Open Cycle' : 'Upcoming 2027 Cycle'}
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-4xl lg:text-[44px] font-black text-[#1D1E1C] mb-3.5 leading-[1.12] tracking-tight">
                {guide.title}
              </h1>

              <p className="text-sm sm:text-base text-[#4B504C] mb-6 max-w-2xl mx-auto font-medium leading-relaxed">
                {guide.tagline}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 pill-btn-ink px-6 py-3.5 rounded-full font-bold text-[13.5px] shadow-sm active:scale-95"
                >
                  Visit Official Portal ({guide.website.split('/')[0]})
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  onClick={onRequestInvite}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#1D1E1C]/15 text-[#1D1E1C] hover:border-[#1CC84C] hover:text-[#138F36] font-bold text-[13.5px] transition-all shadow-sm"
                >
                  Get Mentor Guidance <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Sections */}
        <section className="pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-8 sm:space-y-12">
          {/* 4-Tile Quick Summary Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-[#1D1E1C]/10 shadow-sm flex items-start gap-3.5">
              <div className={`p-2.5 rounded-xl border shrink-0 ${theme.pill}`}>
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-[#6C726E] uppercase tracking-wider mb-1">
                  {isExam ? 'Conducted By' : 'Provided By'}
                </p>
                <p className="text-sm font-bold text-[#1D1E1C] leading-snug">{guide.conductedBy}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#1D1E1C]/10 shadow-sm flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl border bg-[#EEF2FF] text-[#3B5BDB] border-[#CCD4F3] shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-[#6C726E] uppercase tracking-wider mb-1">
                  {isExam ? 'Schools / Scope' : 'Target Audience'}
                </p>
                <p className="text-sm font-bold text-[#1D1E1C] leading-snug">{guide.totalSchools}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#1D1E1C]/10 shadow-sm flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl border bg-[#FFF9EC] text-[#B45309] border-[#F6E8CC] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-[#6C726E] uppercase tracking-wider mb-1">
                  {isExam ? 'Application Fee' : 'Grant / Benefit'}
                </p>
                <p className="text-sm font-bold text-[#1D1E1C] leading-snug">{guide.fee}</p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-[#1D1E1C]/10 shadow-sm flex items-start gap-3.5">
              <div className="p-2.5 rounded-xl border bg-[#ECFDF5] text-[#138F36] border-[#8AE3B2] shrink-0">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-black text-[#6C726E] uppercase tracking-wider mb-1">
                  {isExam ? '2026–2027 Window' : 'Deadline / Cycle'}
                </p>
                <p className="text-sm font-bold text-[#1D1E1C] leading-snug">{guide.examFreq}</p>
              </div>
            </div>
          </div>

          {/* Overview & Key Highlights */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className={`bg-gradient-to-b ${theme.card} rounded-[28px] p-6 sm:p-8 border shadow-sm flex flex-col`}>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${theme.pill}`}>
                  <BookOpen className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-[#1D1E1C]">
                  Program Overview
                </h2>
              </div>
              <p className="text-sm sm:text-[15px] text-[#4B504C] leading-relaxed font-medium mb-6">
                {guide.overview}
              </p>
              <div className="mt-auto pt-4 border-t border-[#1D1E1C]/8 flex flex-wrap gap-2">
                {guide.features.map((feat, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-white border border-[#1D1E1C]/10 text-[11px] font-bold text-[#1D1E1C] shadow-sm"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#1D1E1C]/10 shadow-sm flex flex-col">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#8AE3B2] text-[#138F36] flex items-center justify-center">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-[#1D1E1C]">
                  Key Benefits & Highlights
                </h2>
              </div>
              <ul className="space-y-4">
                {(guide.highlights || []).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#1CC84C] shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-[14.5px] text-[#4B504C] font-medium leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Eligibility & Selection / Exam Pattern */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#1D1E1C]/10 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] border border-[#CCD4F3] text-[#3B5BDB] flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-[#1D1E1C]">
                  Eligibility Criteria
                </h2>
              </div>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-[#F6FBFA] border border-[#CBECE3]">
                  <div className="text-[10px] font-black uppercase tracking-wider text-[#138F36] mb-1">
                    Academic Qualification
                  </div>
                  <p className="text-sm font-medium text-[#1D1E1C] leading-relaxed">
                    {guide.eligibility?.academic}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#FFF9EC] border border-[#F6E8CC]">
                  <div className="text-[10px] font-black uppercase tracking-wider text-[#B45309] mb-1">
                    Age / Cohort Requirement
                  </div>
                  <p className="text-sm font-medium text-[#1D1E1C] leading-relaxed">
                    {guide.eligibility?.ageLimit}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-[#EEF2FF] border border-[#D7D2F5]">
                  <div className="text-[10px] font-black uppercase tracking-wider text-[#3B5BDB] mb-1">
                    {isExam ? 'Quota / Domicile Rules' : 'Income Limit / Category Rules'}
                  </div>
                  <p className="text-sm font-medium text-[#1D1E1C] leading-relaxed">
                    {guide.eligibility?.incomeOrQuota}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#1D1E1C]/10 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#FFF9EC] border border-[#F6E8CC] text-[#B45309] flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-[#1D1E1C]">
                  {isExam ? 'Exam Pattern & Syllabus Overview' : 'Selection & Verification Process'}
                </h2>
              </div>
              <div className="space-y-3.5">
                {(guide.pattern || []).map((stage, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#1D1E1C]/8 flex items-start gap-3.5"
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#242422] text-white font-display font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="font-bold text-[14.5px] text-[#1D1E1C] mb-1">
                        {stage.label}
                      </h3>
                      <p className="text-[13px] text-[#4B504C] font-medium leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2027 Timeline & Documents Checklist */}
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#1D1E1C]/10 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] border border-[#8AE3B2] text-[#138F36] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-[#1D1E1C]">
                  2026–2027 Important Dates
                </h2>
              </div>
              <div className="space-y-0">
                {(guide.timeline || []).map((step, idx) => (
                  <div
                    key={idx}
                    className="relative pl-6 pb-6 border-l-2 border-[#CBECE3] last:border-0 last:pb-0"
                  >
                    <div
                      className={`absolute left-[-9px] top-0.5 w-4 h-4 bg-white border-2 ${theme.dot} rounded-full`}
                    />
                    <h3 className="font-bold text-[#1D1E1C] text-sm sm:text-base">{step.title}</h3>
                    <p className={`${theme.accent} font-bold text-sm mt-1`}>
                      {step.date}
                      {step.expected && (
                        <span className="text-[11px] text-[#6C726E] font-medium ml-1.5">
                          (Tentative / Cycle Window)
                        </span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#1D1E1C]/10 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-[#F3DCE7] border border-[#E4C0D1] text-[#BE185D] flex items-center justify-center">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-black text-[#1D1E1C]">
                  Required Documents Checklist
                </h2>
              </div>
              <ul className="space-y-3">
                {(guide.documents || []).map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#4B504C] font-medium">
                    <CheckCircle className="w-4 h-4 text-[#1CC84C] shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Step-by-Step How to Apply */}
          <div className="bg-gradient-to-br from-white via-[#F6FBFA] to-[#EEF2FF]/60 rounded-[28px] p-6 sm:p-8 border border-[#CCD4F3] shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#242422] text-white flex items-center justify-center shrink-0">
                  <ListChecks className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-black text-[#1D1E1C]">
                    How to Apply Step-by-Step
                  </h2>
                  <p className="text-xs sm:text-sm text-[#4B504C] font-medium">
                    Always submit directly on verified official portals ({guide.website}) — never pay third-party agents.
                  </p>
                </div>
              </div>
              <a
                href={officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 pill-btn-ink px-5 py-3 rounded-full font-bold text-[13px] shrink-0"
              >
                Open Official Portal <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(guide.howToApply || []).map((stepText, idx) => (
                <div key={idx} className="bg-white rounded-2xl p-4 border border-[#1D1E1C]/10 shadow-sm">
                  <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#ECFDF5] border border-[#8AE3B2] text-[#138F36] font-display font-black text-xs mb-3">
                    {idx + 1}
                  </div>
                  <p className="text-[13px] text-[#4B504C] font-medium leading-relaxed">{stepText}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CohortSection />
        <FinalCTA onRequestInvite={onRequestInvite} />
      </main>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
