import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { examsData, scholarshipsData } from '../data/examsAndScholarshipsData';
import usePageMeta from '../utils/usePageMeta';
import {
  GraduationCap,
  Award,
  BookOpen,
  Building,
  Calculator,
  Shield,
  Star,
  Calendar,
  CheckCircle,
  ArrowRight,
  Zap,
  Sparkles,
  Filter,
  ExternalLink,
  Search,
  X
} from 'lucide-react';

const ICON_MAP = {
  Building,
  Shield,
  Award,
  Star,
  GraduationCap,
  BookOpen,
  Calculator
};

const ExamsScholarshipsPage = ({ onRequestInvite }) => {
  const [activeTab, setActiveTab] = useState('exams');
  const [examFilter, setExamFilter] = useState('All');
  const [scholarshipFilter, setScholarshipFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  usePageMeta({
    title: 'Top Exams & Scholarships 2027 | Growtopper',
    description: 'Discover and track the best school-level entrance exams (OAV, JNV, Sainik School) and government scholarships (NMMS, PMST, NTSE).',
    canonicalPath: '/exams-scholarships',
    ogImage: '/images/exams-preview.jpg'
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const examFilters = ['All', 'National Level', 'Defence School', 'State (Odisha)', 'State (AP/TS)', 'State (Others)'];
  const scholarshipFilters = ['All', 'National Scholarship', 'State Scholarship', 'Private Scholarship'];

  const activeData = activeTab === 'exams' ? examsData : scholarshipsData;
  const activeFilters = activeTab === 'exams' ? examFilters : scholarshipFilters;
  const currentFilter = activeTab === 'exams' ? examFilter : scholarshipFilter;
  const setCurrentFilter = activeTab === 'exams' ? setExamFilter : setScholarshipFilter;

  const displayedData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeData.filter((item) => {
      const matchesFilter = currentFilter === 'All' || item.type === currentFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      const hay = `${item.title} ${item.conductedBy} ${item.type} ${item.classes} ${item.totalSchools} ${(item.features || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [activeData, currentFilter, searchQuery]);

  const getFilterCount = (filter) => {
    if (filter === 'All') return activeData.length;
    return activeData.filter((item) => item.type === filter).length;
  };

  const getColorStyles = (color) => {
    switch (color) {
      case 'purple':
        return { bg: 'bg-gradient-to-b from-[#E8ECFA] to-white', iconBg: 'bg-white', text: 'text-[#3B5BDB]', border: 'border-[#CCD4F3]', hoverBorder: 'hover:border-[#3B5BDB]/50' };
      case 'blue':
        return { bg: 'bg-gradient-to-b from-[#D6F8F3] to-white', iconBg: 'bg-white', text: 'text-[#0D9488]', border: 'border-[#ACECE2]', hoverBorder: 'hover:border-[#0D9488]/50' };
      case 'green':
        return { bg: 'bg-gradient-to-b from-[#D5EFEA] to-white', iconBg: 'bg-white', text: 'text-[#138F36]', border: 'border-[#B4E0D8]', hoverBorder: 'hover:border-[#1CC84C]/60' };
      case 'orange':
        return { bg: 'bg-gradient-to-b from-[#F2EAD0] to-white', iconBg: 'bg-white', text: 'text-[#B45309]', border: 'border-[#E3D6AD]', hoverBorder: 'hover:border-[#B45309]/50' };
      default:
        return { bg: 'bg-gradient-to-b from-[#F3DCE7] to-white', iconBg: 'bg-white', text: 'text-[#BE185D]', border: 'border-[#E4C0D1]', hoverBorder: 'hover:border-[#BE185D]/40' };
    }
  };

  const getStatusBadge = (status) => {
    if (status === 'Active') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#138F36] text-[10px] font-black border border-[#8AE3B2] shrink-0">
          <CheckCircle className="w-2.5 h-2.5" /> Active / Open
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFF9EC] text-[#B45309] text-[10px] font-black border border-[#F6E8CC] shrink-0">
        <Calendar className="w-2.5 h-2.5" /> Upcoming 2027
      </span>
    );
  };

  return (
    <div className="min-h-[100dvh] bg-transparent font-sans allow-select flex flex-col">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          <div className="bg-gradient-to-br from-[#FFFFFF] via-[#F6FBFA] to-[#D5EFEA] rounded-[28px] sm:rounded-[34px] border border-[#B4E0D8] shadow-[0_14px_40px_rgba(29,30,28,0.06)] p-6 sm:p-10 relative overflow-hidden text-center max-w-4xl mx-auto">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bubble-prompt font-black text-[11px] uppercase tracking-wider mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#138F36]" /> Hub 2026–2027 · {examsData.length} Exams · {scholarshipsData.length} Scholarships
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-black text-[#1D1E1C] tracking-tight mb-4 leading-tight">
                Exam &amp; Scholarship <br className="hidden sm:block" />
                <span className="brand-shimmer-hero font-black">for Student Growth</span>
              </h1>

              <p className="text-[14px] sm:text-[15px] text-[#4B504C] max-w-2xl mx-auto mb-7 font-medium leading-relaxed">
                Explore complete eligibility, 2026–2027 deadlines, exam patterns, and official portals across India’s top school entrance exams plus National, State &amp; Private Scholarships.
              </p>

              {/* Premium Sliding Toggle */}
              <div className="relative w-full max-w-[360px] mx-auto bg-white p-1.5 rounded-full flex items-center justify-between border border-[#1D1E1C]/12 shadow-sm">
                <div
                  className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-[#242422] rounded-full shadow-sm transition-all duration-300 ${
                    activeTab === 'exams' ? 'left-1.5' : 'left-[calc(50%+4.5px)]'
                  }`}
                />
                <button
                  onClick={() => {
                    setActiveTab('exams');
                    setExamFilter('All');
                    setSearchQuery('');
                  }}
                  className={`relative z-10 flex-1 py-2.5 text-[13px] font-black transition-colors flex justify-center items-center gap-1.5 whitespace-nowrap ${
                    activeTab === 'exams' ? 'text-white' : 'text-[#4B504C] hover:text-[#1D1E1C]'
                  }`}
                >
                  <BookOpen className={`w-3.5 h-3.5 ${activeTab === 'exams' ? 'text-white' : 'text-[#4B504C]'}`} />
                  Exams ({examsData.length})
                </button>
                <button
                  onClick={() => {
                    setActiveTab('scholarships');
                    setScholarshipFilter('All');
                    setSearchQuery('');
                  }}
                  className={`relative z-10 flex-1 py-2.5 text-[13px] font-black transition-colors flex justify-center items-center gap-1 whitespace-nowrap ${
                    activeTab === 'scholarships' ? 'text-white' : 'text-[#4B504C] hover:text-[#1D1E1C]'
                  }`}
                >
                  <Award className={`w-3.5 h-3.5 ${activeTab === 'scholarships' ? 'text-white' : 'text-[#4B504C]'}`} />
                  Scholarships
                  <Zap className="w-3 h-3 text-[#1CC84C] fill-[#1CC84C]" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Search, Filter & Content Section */}
        <section className="pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          {/* Quick Search Bar */}
          <div className="max-w-lg mx-auto mb-5 relative">
            <Search className="w-4 h-4 text-[#6C726E] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                activeTab === 'exams'
                  ? 'Search exams by name, state, class (e.g. Odisha, Class 6, Defence)...'
                  : 'Search scholarships (e.g. NMMS, Girls, B.Tech, Tata, Infosys, Class 11)...'
              }
              className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#1D1E1C]/15 text-[13.5px] font-medium text-[#1D1E1C] placeholder:text-[#6C726E] focus:outline-none focus:border-[#1CC84C] shadow-sm transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-[#4B504C]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Dynamic Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pb-4 mb-5 justify-center px-1">
            <div className="hidden sm:flex items-center gap-1.5 text-[#5A5E5B] mr-1 shrink-0">
              <Filter className="w-3.5 h-3.5" />
              <span className="text-[11px] font-bold uppercase tracking-wider">Filter:</span>
            </div>
            {activeFilters.map((filter) => {
              const isActive = currentFilter === filter;
              const count = getFilterCount(filter);
              return (
                <button
                  key={filter}
                  onClick={() => setCurrentFilter(filter)}
                  className={`whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full font-bold text-[11px] sm:text-[12px] transition-all duration-200 border ${
                    isActive
                      ? 'bg-[#242422] text-white border-[#242422] shadow-sm'
                      : 'bg-white text-[#4B504C] border-[#1D1E1C]/12 hover:border-[#1CC84C] hover:text-[#1D1E1C]'
                  }`}
                >
                  {filter}
                  <span
                    className={`inline-flex items-center justify-center min-w-[22px] h-[20px] px-1.5 rounded-full text-[10px] font-black ${
                      isActive ? 'bg-white/20 text-white' : 'bg-[#F3F4F6] text-[#4B504C]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {displayedData.length > 0 ? (
              displayedData.map((item) => {
                const Icon = ICON_MAP[item.iconName] || Award;
                const colors = getColorStyles(item.color);

                return (
                  <div
                    key={item.id}
                    className={`rounded-[24px] border ${colors.border} ${colors.hoverBorder} ${colors.bg} shadow-sm hover:shadow-md transition-all duration-300 flex flex-col p-6 group relative hover:-translate-y-1`}
                  >
                    {/* Header Area */}
                    <div className="flex justify-between items-start mb-4 gap-2">
                      <div
                        className={`w-11 h-11 rounded-xl ${colors.iconBg} flex items-center justify-center border ${colors.border} shadow-sm group-hover:scale-105 transition-transform shrink-0`}
                      >
                        <Icon className={`w-5 h-5 ${colors.text}`} />
                      </div>
                      {getStatusBadge(item.status)}
                    </div>

                    {/* Title Area */}
                    <div className="text-[10px] font-black uppercase tracking-widest text-[#5A5E5B] mb-1.5">
                      {item.type}
                    </div>
                    <h2 className="font-display text-[17.5px] leading-snug font-black text-[#1D1E1C] mb-4 group-hover:text-[#138F36] transition-colors line-clamp-2 min-h-[46px]">
                      {item.title}
                    </h2>

                    {/* Dense Data Grid */}
                    <div className="grid grid-cols-2 gap-y-3.5 gap-x-3 mb-5 p-4 bg-white/85 rounded-xl border border-[#1D1E1C]/8 flex-1">
                      <div>
                        <span className="text-[#6C726E] block text-[9px] uppercase font-bold tracking-wider mb-1">
                          {activeTab === 'exams' ? 'Conducted By' : 'Provided By'}
                        </span>
                        <span className="text-[#1D1E1C] text-[12px] font-bold line-clamp-2 leading-tight" title={item.conductedBy}>
                          {item.conductedBy}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6C726E] block text-[9px] uppercase font-bold tracking-wider mb-1">
                          {activeTab === 'exams' ? 'Total Schools' : 'Target Audience'}
                        </span>
                        <span className="text-[#1D1E1C] text-[12px] font-bold line-clamp-2 leading-tight">
                          {item.totalSchools}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6C726E] block text-[9px] uppercase font-bold tracking-wider mb-1">
                          {activeTab === 'exams' ? 'Classes' : 'Eligibility'}
                        </span>
                        <span className="text-[#1D1E1C] text-[12px] font-bold leading-snug block" title={item.classes}>
                          {item.classes}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#6C726E] block text-[9px] uppercase font-bold tracking-wider mb-1">
                          {activeTab === 'exams' ? 'App Fee' : 'Grant Amount'}
                        </span>
                        <span className="text-[#1D1E1C] text-[12px] font-bold leading-snug block" title={item.fee}>
                          {item.fee}
                        </span>
                      </div>
                      <div className="col-span-2 flex items-center justify-between gap-2 border-t border-[#1D1E1C]/8 pt-3 mt-0.5">
                        <div className="min-w-0">
                          <span className="text-[#6C726E] block text-[9px] uppercase font-bold tracking-wider mb-0.5">
                            {activeTab === 'exams' ? '2026–27 Window' : 'Application Cycle'}
                          </span>
                          <span className="text-[#1D1E1C] text-[11.5px] font-bold block truncate" title={item.examFreq}>
                            {item.examFreq}
                          </span>
                        </div>
                        <a
                          href={item.website.startsWith('http') ? item.website : `https://${item.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-[11px] font-bold text-[#0D9488] hover:text-[#138F36] bg-[#ECFDF5] hover:bg-[#D5EFEA] px-2.5 py-1.5 rounded-lg transition-colors shrink-0 border border-[#B4E0D8]"
                        >
                          {item.website.replace(/^https?:\/\//, '').split('/')[0]} <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    {/* Feature Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {item.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-white border border-[#1D1E1C]/10 text-[#4B504C] text-[11px] font-bold rounded-lg whitespace-nowrap shadow-sm"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Action Button — Active Full Page Guide for Every Card */}
                    <Link
                      to={item.link}
                      className="w-full py-3.5 rounded-full bg-white border border-[#1D1E1C]/15 text-[#1D1E1C] hover:bg-[#242422] hover:text-white hover:border-[#242422] font-black text-[13.5px] transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-sm"
                    >
                      View Full Guide
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                );
              })
            ) : (
              <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-[#1D1E1C]/10 shadow-sm">
                <div className="w-16 h-16 bg-[#F6FBFA] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#CBECE3]">
                  <Filter className="w-6 h-6 text-[#138F36]" />
                </div>
                <h3 className="font-display text-lg font-black text-[#1D1E1C] mb-1">No matches found</h3>
                <p className="text-[#4B504C] text-[14px] mb-4">
                  Try clearing your search or selecting a different category filter.
                </p>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="pill-btn-ink px-5 py-2.5 rounded-full text-xs font-bold"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
};

export default ExamsScholarshipsPage;
