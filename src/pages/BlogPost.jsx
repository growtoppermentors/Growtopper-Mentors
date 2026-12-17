import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { blogs } from '../data/blogs';

function sanitizeArticleHtml(rawHtml) {
  if (!rawHtml || typeof rawHtml !== 'string') return '';
  return rawHtml
    .replace(/<\s*(script|iframe|object|embed|form|meta|link)\b[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi, '')
    .replace(/<\s*(script|iframe|object|embed|form|meta|link)\b[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\b(href|src)\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi, '$1="#"');
}

export default function BlogPost({ onRequestInvite }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  const blog = blogs.find((b) => b.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!blog) return;

    const fullTitle = `${blog.title} | Growtopper Mentors`;
    document.title = fullTitle;

    const origin = 'https://www.growtopper.app';
    const canonicalUrl = `${origin}/blog/${blog.slug}`;
    const imgUrl = blog.image.startsWith('http') ? blog.image : `${origin}${blog.image}`;

    const setMeta = (attr, key, val) => {
      const el = document.querySelector(`meta[${attr}="${key}"]`);
      if (el) el.setAttribute('content', val);
    };

    setMeta('name', 'description', blog.excerpt);
    setMeta('property', 'og:type', 'article');
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', blog.excerpt);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', imgUrl);
    setMeta('property', 'og:image:secure_url', imgUrl);
    setMeta('property', 'og:image:alt', fullTitle);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', blog.excerpt);
    setMeta('name', 'twitter:image', imgUrl);

    const canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', canonicalUrl);
  }, [slug, blog]);

  if (!blog) {
    return (
      <div className="min-h-[100dvh] bg-transparent flex flex-col items-center justify-center font-sans">
        <h1 className="font-display text-4xl font-black text-[#1D1E1C] mb-4">Post Not Found</h1>
        <button onClick={() => navigate('/blog')} className="text-[#138F36] font-bold hover:underline">
          &larr; Back to Blog
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-transparent font-sans allow-select selection:bg-[#D5EFEA] selection:text-[#1D1E1C]">
      <Navbar onRequestInvite={onRequestInvite} />

      <main className="pt-28 md:pt-32 pb-24">
        
        {/* Article Header */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-16">
          <Link to="/blog" className="inline-flex items-center gap-2 text-[13px] font-bold text-[#4B504C] hover:text-[#138F36] transition-colors mb-8 md:mb-10 bg-white/80 px-4 py-2 rounded-full border border-[#1D1E1C]/10 shadow-sm">
            <ArrowLeft className="w-4 h-4" /> Back to all posts
          </Link>
          
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3.5 py-1 rounded-full bubble-prompt text-[11px] font-black uppercase tracking-widest">{blog.category}</span>
            <span className="text-[13px] font-bold text-[#5A5E5B]">{blog.readTime}</span>
          </div>
          
          <h1 className="font-display text-[34px] md:text-[48px] lg:text-[54px] font-black text-[#1D1E1C] leading-[1.1] tracking-tight mb-8">
            {blog.title}
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between py-6 border-y border-[#1D1E1C]/10 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white overflow-hidden flex items-center justify-center border border-[#B4E0D8] shadow-sm">
                <img src={blog.authorAvatar} alt={blog.author} className="w-9 h-9 object-cover" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-[#1D1E1C]">{blog.author}</div>
                <div className="text-[13px] font-medium text-[#5A5E5B]">Published on {blog.date}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-bold text-[#5A5E5B] mr-2 uppercase tracking-widest hidden md:inline-block">Share</span>
              
              <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-[#1D1E1C]/10 flex items-center justify-center text-[#4B504C] hover:bg-[#0A66C2] hover:text-white transition-colors" title="Share on LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>

              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-[#1D1E1C]/10 flex items-center justify-center text-[#4B504C] hover:bg-[#1877F2] hover:text-white transition-colors" title="Share on Facebook">
                <Facebook className="w-4 h-4" />
              </a>

              <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(blog.title)}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-[#1D1E1C]/10 flex items-center justify-center text-[#4B504C] hover:bg-[#242422] hover:text-white transition-colors" title="Share on Twitter">
                <Twitter className="w-4 h-4" />
              </a>

              <button 
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Link copied to clipboard! You can now paste it on Instagram.');
                }}
                className="w-9 h-9 rounded-full bg-white border border-[#1D1E1C]/10 flex items-center justify-center text-[#4B504C] hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white transition-colors" 
                title="Share on Instagram (Copies Link)"
              >
                <Instagram className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Hero Image (Strict aspect-[1200/630] preserved per rule) */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 md:mb-16">
          <div className="w-full aspect-[1200/630] rounded-[24px] md:rounded-[36px] overflow-hidden shadow-xl border border-[#1D1E1C]/10 flex items-center justify-center bg-white">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Article Body inside crisp reading sheet */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/95 rounded-[32px] border border-[#1D1E1C]/10 shadow-sm p-6 sm:p-10 md:p-12">
            <article 
              className="prose-custom text-[17px] md:text-[18.5px] leading-[1.8] text-[#1D1E1C]"
              dangerouslySetInnerHTML={{ __html: sanitizeArticleHtml(blog.content) }}
            />
          </div>

          <style dangerouslySetInnerHTML={{__html: `
            .prose-custom h2 {
              font-family: 'Outfit', 'Satoshi', system-ui, sans-serif;
              font-size: 1.75rem;
              line-height: 1.2;
              font-weight: 900;
              color: #1D1E1C;
              margin-top: 2.5rem;
              margin-bottom: 1.1rem;
              letter-spacing: -0.025em;
            }
            @media (min-width: 768px) {
              .prose-custom h2 { font-size: 2.15rem; }
            }
            .prose-custom h3 {
              font-family: 'Outfit', 'Satoshi', system-ui, sans-serif;
              font-size: 1.4rem;
              line-height: 1.3;
              font-weight: 800;
              color: #1D1E1C;
              margin-top: 2.2rem;
              margin-bottom: 0.9rem;
              letter-spacing: -0.015em;
            }
            .prose-custom p {
              margin-bottom: 1.6rem;
              color: #3D413E;
              font-weight: 500;
            }
            .prose-custom ul, .prose-custom ol {
              margin-top: 1.2rem;
              margin-bottom: 1.6rem;
              padding-left: 1.5rem;
              color: #3D413E;
              font-weight: 500;
            }
            .prose-custom li {
              margin-bottom: 0.65rem;
            }
            .prose-custom ul {
              list-style-type: disc;
            }
            .prose-custom ol {
              list-style-type: decimal;
            }
            .prose-custom blockquote {
              border-left: 4px solid #1CC84C;
              padding-left: 1.5rem;
              font-style: italic;
              font-size: 1.2rem;
              line-height: 1.6;
              color: #1D1E1C;
              font-weight: 700;
              margin-top: 2.2rem;
              margin-bottom: 2.2rem;
              background: #D5EFEA;
              padding: 1.1rem 1.4rem;
              border-radius: 1rem;
            }
            .prose-custom strong {
              color: #1D1E1C;
              font-weight: 800;
            }
            .prose-custom em {
              color: #138F36;
            }
            .prose-custom a {
              color: #138F36;
              font-weight: 700;
              text-decoration: none;
              border-bottom: 2px solid rgba(28,200,76,0.35);
              transition: all 0.2s ease;
              padding-bottom: 1px;
            }
            .prose-custom a:hover {
              border-bottom-color: #1CC84C;
              background-color: #D5EFEA;
            }
            .prose-custom table {
              width: 100%;
              border-collapse: collapse;
              margin: 1.5rem 0;
              font-size: 0.875rem;
            }
            .prose-custom th,
            .prose-custom td {
              padding: 0.625rem 0.75rem;
              border: 1px solid rgba(29, 30, 28, 0.12);
              text-align: left;
              vertical-align: top;
              overflow-wrap: anywhere;
            }
            .prose-custom th {
              background: #F3FBF7;
              font-weight: 800;
              color: #1D1E1C;
            }
            .prose-custom .gt-summary-box {
              background: linear-gradient(135deg, #EEFBF7 0%, #F7FAD4 100%);
              border: 1.5px solid #B4E0D8;
              border-radius: 1.25rem;
              padding: 1.25rem 1.4rem;
              margin-bottom: 2rem;
            }
            .prose-custom .gt-summary-title {
              font-family: 'Outfit', 'Satoshi', system-ui, sans-serif;
              font-size: 0.85rem;
              font-weight: 900;
              text-transform: uppercase;
              letter-spacing: 0.08em;
              color: #0F5132;
              margin-bottom: 0.65rem;
            }
            .prose-custom .gt-summary-box ul {
              margin-top: 0;
              margin-bottom: 0;
              font-size: 0.95rem;
            }
            .prose-custom .gt-action-card {
              background: #F8FAFC;
              border: 1.5px solid #CBD3F2;
              border-radius: 1.25rem;
              padding: 1.25rem 1.4rem;
              margin-top: 2rem;
            }
            .prose-custom .gt-action-card h3 {
              margin-top: 0 !important;
              color: #1E3A8A;
              font-size: 1.15rem;
            }
            .prose-custom .gt-action-card ol,
            .prose-custom .gt-action-card ul {
              margin-bottom: 0;
              font-size: 0.95rem;
            }
            @media (max-width: 640px) {
              .prose-custom { font-size: 16px; }
              .prose-custom h2 { font-size: 1.5rem; }
              .prose-custom h3 { font-size: 1.25rem; }
              .prose-custom blockquote { font-size: 1.05rem; padding: 0.9rem 1rem; }
              .prose-custom table { font-size: 0.76rem; table-layout: auto; width: 100%; }
              .prose-custom th, .prose-custom td {
                padding: 0.45rem 0.4rem !important;
                white-space: normal !important;
                overflow-wrap: break-word !important;
                word-break: normal !important;
              }
            }
          `}} />

          {/* Bottom CTA within Article */}
          <div className="mt-14 bg-gradient-to-br from-white via-[#F2FAF8] to-[#D5EFEA] rounded-[28px] p-8 md:p-10 border border-[#B4E0D8] text-center shadow-sm">
            <h3 className="font-display text-[24px] font-black text-[#1D1E1C] mb-3">Ready to accelerate your growth?</h3>
            <p className="text-[15px] font-medium text-[#4B504C] mb-6 max-w-md mx-auto">Join the exclusive 30-day challenge and let our mentors guide you to your true potential.</p>
            <button onClick={onRequestInvite} className="pill-btn-ink px-8 py-3.5 rounded-full font-bold text-[14px] active:scale-95">
              Request Invite Only Access
            </button>
          </div>

          {/* Related K-12 Updates */}
          {(() => {
            const related = blogs
              .filter((b) => b.slug !== blog.slug)
              .sort((a, b) => (a.category === blog.category ? -1 : b.category === blog.category ? 1 : 0))
              .slice(0, 3);
            if (!related.length) return null;
            return (
              <section className="mt-14">
                <div className="flex items-center justify-between gap-3 mb-5">
                  <h2 className="font-display text-xl sm:text-2xl font-black text-[#1D1E1C]">
                    More K–12 Updates
                  </h2>
                  <Link to="/blog" className="text-xs font-extrabold text-[#138F36] hover:underline">
                    View All →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/blog/${item.slug}`}
                      className="group bg-white rounded-2xl border border-[#1D1E1C]/10 p-3 shadow-xs hover:shadow-md hover:border-[#1CC84C] transition-all flex flex-col"
                    >
                      <div className="w-full aspect-[1200/630] rounded-xl overflow-hidden bg-slate-50 border border-[#1D1E1C]/8 mb-3">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-[#138F36] mb-1">
                        {item.category}
                      </span>
                      <h3 className="font-display font-extrabold text-sm text-[#1D1E1C] leading-snug line-clamp-2 group-hover:text-[#138F36]">
                        {item.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })()}

        </div>
      </main>

      <Footer onRequestInvite={onRequestInvite} />
    </div>
  );
}
