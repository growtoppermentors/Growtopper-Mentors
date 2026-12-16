import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, ChevronRight, ChevronDown, Zap, Coins, BookOpen, Flame, GraduationCap, Bot, LogIn } from 'lucide-react';
import { requestParentConsent } from '../../utils/parentConsent';

const AI_APP_URL = 'https://ai.growtopper.app';

export default function Navbar() {
  const { pathname } = useLocation();
  const isAiMentorPage = pathname.replace(/\/+$/, '') === '/aimentor';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 4);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close on resize to desktop
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 1024) setMobileMenuOpen(false); };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: '30 Days Growth Challenge', href: '/30-days-growth-challenge', Icon: Flame },
    { name: '1-1 Clarity Session Call',  href: '/1-1-clarity-session-call', Icon: Zap },
    { name: 'Pricing',          href: '/pricing', Icon: Coins },
    { 
      name: 'Explore',
      isDropdown: true,
      children: [
        { name: 'Blog & Resources', href: '/blog', Icon: BookOpen, desc: 'Insights for students & parents' },
        { name: 'Exams & Scholarships', href: '/exams-scholarships', Icon: GraduationCap, desc: 'Track OAV, JNV & more' },
      ]
    },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setMobileExploreOpen(false);
  };

  const prefetchTarget = (href) => {
    switch (href) {
      case '/30-days-growth-challenge':
        import('../../pages/OldHomePage');
        break;
      case '/1-1-clarity-session-call':
        import('../../pages/ClaritySession');
        break;
      case '/pricing':
        import('../../pages/PricingPage');
        break;
      case '/blog':
        import('../../pages/BlogList');
        break;
      case '/exams-scholarships':
        import('../../pages/ExamsScholarshipsPage');
        break;
      case '/aimentor':
        import('../../pages/AiMentorPage');
        break;
      default:
        break;
    }
  };

  return (
    <div ref={menuRef} className="fixed top-0 left-0 right-0 z-50">

      {/* 🔮 Navbar Bar 🔮 */}
      <header
        className={`site-navbar transition-all duration-200 ${
          scrolled || mobileMenuOpen
            ? 'bg-white shadow-[0_6px_28px_rgba(29,30,28,0.06)] border-b border-[#1D1E1C]/8 py-3'
            : 'bg-[#F6FBFA]/95 border-b border-[#1D1E1C]/5 py-4'
        }`}
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-1.5 sm:gap-3">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 sm:gap-2.5 shrink-0 z-10 group" onClick={handleNavClick}>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#1CC84C] flex items-center justify-center text-white shadow-[0_4px_12px_rgba(28,200,76,0.35)] group-hover:scale-105 transition-transform">
              <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <span className="navbar-logo-text font-display font-black text-[15.5px] sm:text-[19px] tracking-tight text-[#1D1E1C]">Growtopper</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8">
            {navLinks.map((link) => link.isDropdown ? (
              <div className="relative group" key={link.name}>
                <button className="flex items-center gap-1 text-[14px] font-bold text-[#4B504C] hover:text-[#1D1E1C] transition-colors py-2 whitespace-nowrap">
                  {link.name} <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                </button>
                {/* Dropdown Panel */}
                <div className="navbar-desktop-dropdown absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[320px] bg-white/98 backdrop-blur-xl rounded-2xl shadow-[0_18px_40px_rgba(29,30,28,0.1)] border border-[#1D1E1C]/10 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top translate-y-2 group-hover:translate-y-0 p-2.5 flex flex-col gap-1.5">
                  {link.children.map((child, ci) => {
                    const styles = [
                      { row: 'hover:bg-[#D5EFEA] hover:border-[#B4E0D8]', icon: 'bg-[#D5EFEA] border-[#B4E0D8] text-[#127A30]' },
                      { row: 'hover:bg-[#E8ECFA] hover:border-[#CCD4F3]', icon: 'bg-[#E8ECFA] border-[#CCD4F3] text-[#3B5BDB]' },
                      { row: 'hover:bg-[#F2EAD0] hover:border-[#E3D6AD]', icon: 'bg-[#F2EAD0] border-[#E3D6AD] text-[#9A5B13]' }
                    ];
                    const st = styles[ci % styles.length];
                    return (
                    <Link
                      key={child.name}
                      to={child.href}
                      onMouseEnter={() => prefetchTarget(child.href)}
                      onTouchStart={() => prefetchTarget(child.href)}
                      className={`flex items-start gap-3 p-3 rounded-xl transition-all group/item border border-transparent ${st.row}`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${st.icon}`}>
                        <child.Icon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <div className="text-[14px] font-bold text-[#1D1E1C]">{child.name}</div>
                        <div className="text-[12px] font-medium text-[#5A5E5B] mt-0.5">{child.desc}</div>
                      </div>
                    </Link>
                    );
                  })}
                </div>
              </div>
            ) : (
              <Link
                key={link.name}
                to={link.href}
                onMouseEnter={() => prefetchTarget(link.href)}
                onTouchStart={() => prefetchTarget(link.href)}
                className="text-[14px] font-bold text-[#4B504C] hover:text-[#1D1E1C] transition-colors px-2 py-1 rounded-lg hover:bg-white/60 whitespace-nowrap"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Unique Navbar CTA: On /aimentor shows Login + 3-Day Trial -> ai.growtopper.app; elsewhere shows AI Mentor [New] */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isAiMentorPage ? (
              <a
                href={AI_APP_URL}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick();
                  requestParentConsent({
                    flow: 'ai-mentor-classroom',
                    targetUrl: AI_APP_URL,
                    newTab: false,
                    label: 'Give Consent & Log in'
                  });
                }}
                className="nav-aimentor-glow inline-flex items-center gap-1 sm:gap-1.5 lg:gap-2 px-2 sm:px-3 lg:px-5 py-1.5 lg:py-2.5 rounded-full text-[11px] sm:text-[12px] lg:text-[13.5px] font-extrabold whitespace-nowrap border border-emerald-400/50"
              >
                <LogIn className="w-3 sm:w-3.5 lg:w-4 h-3 sm:h-3.5 lg:h-4 text-[#86EFAC] shrink-0" />
                <span>Log in</span>
                <span className="px-1 sm:px-1.5 lg:px-2 py-0.5 rounded-full bg-[#D9F99D] text-[#14532D] text-[8px] sm:text-[9px] lg:text-[9.5px] font-black uppercase tracking-wider leading-none">
                  3-Day Trial
                </span>
                <ArrowRight className="hidden lg:inline w-4 h-4 text-[#86EFAC] shrink-0" />
              </a>
            ) : (
              <Link
                to="/aimentor"
                onClick={handleNavClick}
                onMouseEnter={() => prefetchTarget('/aimentor')}
                onTouchStart={() => prefetchTarget('/aimentor')}
                className="nav-aimentor-glow inline-flex items-center gap-1 sm:gap-1.5 lg:gap-2 px-2.5 sm:px-3 lg:px-5 py-1.5 lg:py-2.5 rounded-full text-[11px] sm:text-[12px] lg:text-[13.5px] font-extrabold whitespace-nowrap border border-emerald-400/50"
              >
                <Bot className="w-3 sm:w-3.5 lg:w-4 h-3 sm:h-3.5 lg:h-4 text-[#86EFAC] shrink-0" />
                <span>AI Mentor</span>
                <span className="px-1 sm:px-1.5 py-0.5 rounded-full bg-[#D9F99D] text-[#14532D] text-[8px] sm:text-[9px] lg:text-[9.5px] font-black uppercase tracking-wider leading-none">
                  New
                </span>
                <ArrowRight className="hidden lg:inline w-4 h-4 text-[#86EFAC] shrink-0" />
              </Link>
            )}

            {/* Mobile Hamburger */}
            <button
              className="navbar-toggle-btn lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white/80 border border-[#1D1E1C]/10 hover:bg-white flex items-center justify-center transition-colors active:scale-95 shadow-sm shrink-0"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`transition-all duration-200 ${mobileMenuOpen ? 'rotate-90' : 'rotate-0'}`}>
                {mobileMenuOpen
                  ? <X className="w-4 h-4 text-[#1D1E1C]" />
                  : <Menu className="w-4 h-4 text-[#1D1E1C]" />
                }
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* 🔮 Mobile Dropdown - slides top-to-bottom 🔮 */}
      <div
        className={`lg:hidden transition-all duration-300 ease-out overflow-y-auto ${
          mobileMenuOpen ? 'max-h-[85vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        {/* Frosted dropdown panel */}
        <div className="navbar-mobile-drawer bg-white/95 backdrop-blur-xl border-b border-[#1D1E1C]/10 shadow-xl shadow-black/[0.06] mx-0">
          
          {/* Nav Links Grid — Screen 3 pastel horizontal tiles */}
          <div className="px-4 pt-4 pb-4 flex flex-col gap-2.5">
            {isAiMentorPage ? (
              <a
                href={AI_APP_URL}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick();
                  requestParentConsent({
                    flow: 'ai-mentor-classroom',
                    targetUrl: AI_APP_URL,
                    newTab: false,
                    label: 'Give Consent & Log in'
                  });
                }}
                className="nav-aimentor-glow flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border border-emerald-400/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <LogIn className="w-4.5 h-4.5 text-[#86EFAC]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-[15px] text-white tracking-tight">Log in to Classroom</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#D9F99D] text-[#14532D] text-[10px] font-black uppercase tracking-wider">
                        3-Day Trial
                      </span>
                    </div>
                    <div className="text-[12px] text-emerald-100 font-medium">Start Free • Grades 6–12</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#86EFAC] shrink-0" />
              </a>
            ) : (
              <Link
                to="/aimentor"
                onClick={handleNavClick}
                className="nav-aimentor-glow flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl border border-emerald-400/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
                    <Bot className="w-4.5 h-4.5 text-[#86EFAC]" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-[15px] text-white tracking-tight">1-1 AI Mentor</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#D9F99D] text-[#14532D] text-[10px] font-black uppercase tracking-wider">
                        New Launch
                      </span>
                    </div>
                    <div className="text-[12px] text-emerald-100 font-medium">3-Day Free Trial • Grades 6–12</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#86EFAC] shrink-0" />
              </Link>
            )}
            {navLinks.map((link, idx) => {
              const rowTints = [
                'bg-[#D5EFEA]/75 border-[#B4E0D8]',
                'bg-[#E8ECFA]/85 border-[#CCD4F3]',
                'bg-[#F2EAD0]/75 border-[#E3D6AD]',
                'bg-[#F3DCE7]/75 border-[#E4C0D1]',
              ];
              const tint = rowTints[idx % rowTints.length];

              return link.isDropdown ? (
                <div key={link.name} className="flex flex-col gap-2">
                  <button
                    onClick={() => setMobileExploreOpen(!mobileExploreOpen)}
                    className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl border transition-all w-full text-left ${tint}`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-white border border-[#1D1E1C]/8 flex items-center justify-center shadow-sm shrink-0">
                      <BookOpen className="w-4 h-4 text-[#1D1E1C]" />
                    </div>
                    <span className="font-bold text-[15px] text-[#1D1E1C] tracking-tight flex-1">{link.name}</span>
                    <ChevronDown className={`w-4 h-4 text-[#5A5E5B] transition-transform ${mobileExploreOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {/* Mobile Accordion Children */}
                  <div className={`flex flex-col gap-2 pl-3 transition-all duration-200 overflow-hidden ${mobileExploreOpen ? 'max-h-[400px] opacity-100 mt-0.5' : 'max-h-0 opacity-0'}`}>
                    {link.children.map(child => (
                      <Link
                        key={child.name}
                        to={child.href}
                        onClick={handleNavClick}
                        onTouchStart={() => prefetchTarget(child.href)}
                        className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#F7FAD4]/80 border border-[#C7EA56] transition-all active:scale-[0.98]"
                      >
                         <div className="w-8 h-8 rounded-lg bg-white border border-[#1D1E1C]/8 flex items-center justify-center shrink-0">
                            <child.Icon className="w-3.5 h-3.5 text-[#138F36]" />
                         </div>
                         <span className="font-bold text-[14px] text-[#1D1E1C]">{child.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={handleNavClick}
                  onTouchStart={() => prefetchTarget(link.href)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl border active:scale-[0.98] transition-all group ${tint}`}
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-[#1D1E1C]/8 flex items-center justify-center shadow-sm shrink-0">
                    <link.Icon className="w-4 h-4 text-[#1D1E1C]" />
                  </div>
                  <span className="font-bold text-[15px] text-[#1D1E1C] tracking-tight">{link.name}</span>
                  <ChevronRight className="w-4 h-4 text-[#5A5E5B] ml-auto" />
                </Link>
              );
            })}
          </div>

        </div>
      </div>

    </div>
  );
}
