import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { blogs } from '../data/blogs';
import { ArrowUpRight } from 'lucide-react';
import usePageMeta from '../utils/usePageMeta';

const FILTER_BUCKETS = [
  { id: 'all', label: 'All Updates' },
  { id: 'boards', label: 'Board Exams', match: ['Board Exams', 'Board Updates'] },
  { id: 'curriculum', label: 'Curriculum & AI', match: ['Curriculum Update', 'Curriculum Updates', 'AI & Education', 'Policy & Tech', 'Technology'] },
  { id: 'exams', label: 'Exams & Scholarships', match: ['Competitive Exams', 'Scholarships', 'College Admissions'] },
  { id: 'news', label: 'K–12 Education News', match: ['Education News', 'Indian Education', 'Mentorship', 'Mental Wellness'] },
  { id: 'global', label: 'Global Education', match: ['Global Education', 'Global Education News', 'Global Opportunities'] },
];

const cardPastels = [
  { bg: 'bg-white border-[#B4E0D8] hover:border-[#1CC84C]', chip: 'bg-[#D5EFEA] text-[#1D1E1C] border-[#B4E0D8]', time: 'text-[#138F36]' },
  { bg: 'bg-white border-[#CCD4F3] hover:border-[#3B5BDB]', chip: 'bg-[#E8ECFA] text-[#1D1E1C] border-[#CCD4F3]', time: 'text-[#3B5BDB]' },
  { bg: 'bg-white border-[#E3D6AD] hover:border-[#D97706]', chip: 'bg-[#F2EAD0] text-[#1D1E1C] border-[#E3D6AD]', time: 'text-[#B45309]' },
  { bg: 'bg-white border-[#E4C0D1] hover:border-[#BE185D]', chip: 'bg-[#F3DCE7] text-[#1D1E1C] border-[#E4C0D1]', time: 'text-[#BE185D]' },
  { bg: 'bg-white border-[#ACECE2] hover:border-[#0D9488]', chip: 'bg-[#D6F8F3] text-[#1D1E1C] border-[#ACECE2]', time: 'text-[#0D9488]' },
  { bg: 'bg-white border-[#C7EA56] hover:border-[#15803D]', chip: 'bg-[#F7FAD4] text-[#1D1E1C] border-[#C7EA56]', time: 'text-[#15803D]' },
];

export default function BlogList({ onRequestInvite }) {
  usePageMeta({
    title: 'Blog & Resources | Growtopper Mentors',
    description: 'Insights, tips, and strategies for students and parents on education, career building, and holistic growth.',
    canonicalPath: '/blog',
    ogImage: '/og-blog.png'
  });

  const [activeBucket, setActiveBucket] = useState('all');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredBlogs = useMemo(() => {
    if (activeBucket === 'all') return blogs;
    const bucket = FILTER_BUCKETS.find((b) => b.id === activeBucket);
    if (!bucket?.match) return blogs;
    return blogs.filter((b) => bucket.match.includes(b.category));
  }, [activeBucket]);

  const featuredBlog = filteredBlogs[0] || blogs[0];
  const remainingBlogs = filteredBlogs.slice(1);

  return (
    <div className="min-h-[100dvh] bg-transparent font-sans allow-select">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center md:text-left mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bubble-prompt text-[10.5px] font-black tracking-widest uppercase mb-4">
            Growtopper Journal
          </div>
          <h1 className="font-display text-[32px] md:text-[42px] lg:text-[48px] font-black text-[#1D1E1C] tracking-tight leading-[1.08] mb-3.5">
            Insights for the <br className="hidden md:block" />
            <span className="brand-shimmer-hero font-black">future of education.</span>
          </h1>
          <p className="text-[15px] md:text-[16px] font-medium text-[#4B504C] max-w-2xl">
            Expert strategies, current education news, and actionable advice to help your child navigate the modern academic landscape and build essential life skills.
          </p>

          {/* Clean Structured Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-6">
            {FILTER_BUCKETS.map((bucket) => {
              const isActive = activeBucket === bucket.id;
              return (
                <button
                  key={bucket.id}
                  type="button"
                  onClick={() => setActiveBucket(bucket.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
                    isActive
                      ? 'bg-[#1D1E1C] text-white border-[#1D1E1C] shadow-sm'
                      : 'bg-white text-[#4B504C] border-[#1D1E1C]/12 hover:border-[#1CC84C] hover:text-[#138F36]'
                  }`}
                >
                  {bucket.label}
                </button>
              );
            })}
            <span className="text-xs font-bold text-[#6C726E] ml-1">
              ({filteredBlogs.length} {filteredBlogs.length === 1 ? 'article' : 'articles'})
            </span>
          </div>
        </div>

        {/* Featured Blog (Large Card — Mint + White Split) */}
        <Link to={`/blog/${featuredBlog.slug}`} className="group block mb-12 md:mb-16">
            <div className="bg-gradient-to-br from-white via-[#F6FBFA] to-[#D5EFEA]/70 rounded-[32px] p-4 md:p-5 lg:p-6 shadow-[0_14px_40px_rgba(29,30,28,0.06)] border border-[#B4E0D8] flex flex-col md:flex-row gap-5 md:gap-8 hover:shadow-xl transition-all duration-500 relative overflow-hidden items-center">
              <div className="w-full md:w-1/2 aspect-[1200/630] rounded-[24px] overflow-hidden relative bg-white border border-[#CBECE3]">
                <img src={featuredBlog.image} alt={featuredBlog.title} className="w-full h-full object-cover absolute inset-0 transform group-hover:scale-105 transition-transform duration-700 ease-out" />
              </div>
              
              <div className="w-full md:w-1/2 flex flex-col justify-center py-2 md:py-6 lg:py-8 md:pr-6 lg:pr-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bento-lemon border text-[#1D1E1C] text-[11px] font-black uppercase tracking-widest">{featuredBlog.category}</span>
                <span className="text-[13px] font-bold text-[#4B504C]">{featuredBlog.readTime}</span>
              </div>
              <h2 className="font-display text-[28px] md:text-[36px] font-black text-[#1D1E1C] leading-[1.15] tracking-tight mb-4 group-hover:text-[#138F36] transition-colors">
                {featuredBlog.title}
              </h2>
              <p className="text-[15px] text-[#4B504C] leading-relaxed font-medium mb-8 line-clamp-3">
                {featuredBlog.excerpt}
              </p>
              
              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center border border-[#B4E0D8] shadow-sm">
                    <img src={featuredBlog.authorAvatar} alt={featuredBlog.author} className="w-8 h-8 object-cover" />
                  </div>
                  <div>
                    <div className="text-[13px] font-bold text-[#1D1E1C] leading-tight">{featuredBlog.author}</div>
                    <div className="text-[12px] font-medium text-[#5A5E5B]">{featuredBlog.date}</div>
                  </div>
                </div>
                <div className="w-11 h-11 rounded-full bg-[#242422] text-white flex items-center justify-center group-hover:bg-[#1CC84C] transition-colors shadow-sm">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        </Link>

        {/* 3-Column Grid for Remaining Blogs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {remainingBlogs.map((blog, idx) => {
            const p = cardPastels[idx % cardPastels.length];
            return (
              <Link key={blog.id} to={`/blog/${blog.slug}`} className={`group flex flex-col rounded-[28px] p-3 md:p-4 shadow-sm border ${p.bg} hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full`}>
                <div className="w-full aspect-[1200/630] rounded-[20px] overflow-hidden mb-4 relative flex-shrink-0 bg-white border border-[#1D1E1C]/8">
                  <img src={blog.image} alt={blog.title} loading="lazy" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out absolute inset-0" />
                </div>
                
                <div className="px-2 pb-3 flex flex-col flex-grow">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className={`px-2.5 py-1 rounded-full border ${p.chip} text-[9.5px] font-black uppercase tracking-wider`}>
                      {blog.category}
                    </span>
                    <span className={`text-[12px] font-bold ${p.time}`}>{blog.readTime}</span>
                  </div>
                  <h3 className="font-display text-[18px] md:text-[20px] font-black text-[#1D1E1C] leading-[1.25] tracking-tight mb-3 group-hover:text-[#138F36] transition-colors line-clamp-3">
                    {blog.title}
                  </h3>
                  <p className="text-[14px] text-[#4B504C] leading-relaxed font-medium mb-6 line-clamp-2 mt-auto">
                    {blog.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-[#1D1E1C]/8 mt-auto">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-[#F6FBFA] overflow-hidden flex items-center justify-center border border-[#1D1E1C]/10">
                        <img src={blog.authorAvatar} alt={blog.author} className="w-6 h-6 object-cover" />
                      </div>
                      <div>
                        <div className="text-[12px] font-bold text-[#1D1E1C]">{blog.author}</div>
                        <div className="text-[11px] font-medium text-[#5A5E5B]">{blog.date}</div>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#6C726E] group-hover:text-[#138F36] transition-colors" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

      </main>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
