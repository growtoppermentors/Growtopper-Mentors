import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Twitter, Youtube, Mail, Phone, Linkedin } from 'lucide-react';

export default function Footer({ onRequestInvite }) {
  return (
    <footer className="bg-transparent">

      {/* Pre-footer CTA card — Screen-1 Mint + White Split Aesthetic */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-14 pb-12 md:pb-16">
        <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#F2FAF8] to-[#D5EFEA] border border-[#B4E0D8] shadow-[0_18px_45px_rgba(29,30,28,0.06)] px-6 sm:px-10 md:px-14 py-10 md:py-14 flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Soft Pastel Glow */}
          <div className="absolute -top-12 -right-12 w-72 h-72 bg-[#E8ECFA]/80 rounded-full blur-[70px] pointer-events-none"></div>
          <div className="absolute -bottom-16 left-1/3 w-64 h-64 bg-[#F3DCE7]/60 rounded-full blur-[70px] pointer-events-none"></div>

          <div className="relative z-10 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bubble-prompt text-[10px] font-black uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#1CC84C] animate-pulse"></span>
              Limited Seats Per Cohort
            </div>
            <h2 className="font-display text-[26px] sm:text-[32px] md:text-[38px] font-black text-[#1D1E1C] leading-[1.15] tracking-tight mb-3 text-balance">
              Ready to transform your child's growth?
            </h2>
            <p className="text-[#4B504C] font-medium text-[14px] sm:text-[15px] leading-relaxed">
              30 days. 6 skills. One mentor. Invite-only — apply before seats fill up.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={onRequestInvite}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full pill-btn-ink font-bold text-[14px] sm:text-[15px] active:scale-[0.97]"
            >
              Request Invite Only Access
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link to="/syllabus"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white border border-[#1D1E1C]/15 text-[#1D1E1C] font-bold text-[14px] sm:text-[15px] hover:bg-[#E8ECFA] transition-colors shadow-sm"
            >
              View Full Syllabus
            </Link>
          </div>
        </div>
      </div>

      {/* Subtle separator */}
      <div className="w-full h-px bg-[#1D1E1C]/10"></div>

      {/* Footer Body */}
      <div className="bg-white/75 backdrop-blur-md relative overflow-hidden">

        {/* Massive Watermark & Pattern Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none flex flex-col items-center justify-end md:justify-center">
          {/* Subtle Dotted Grid */}
          <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(#138F36 1.5px, transparent 1.5px)', backgroundSize: '32px 32px' }}></div>
          {/* Giant Text */}
          <div className="font-display font-black text-[18vw] md:text-[15vw] xl:text-[220px] text-[#1CC84C]/[0.05] tracking-tighter select-none whitespace-nowrap mb-[108px] md:mb-0 md:-mt-10 leading-none">
            growtopper
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-12 pb-6 md:pb-8 relative z-10">

          {/* Top row — Balanced 1-col Mobile, 2x2 Grid Tablet, 4-col Desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-10 md:mb-14 text-center sm:text-left">

            {/* Brand */}
            <div className="flex flex-col items-center sm:items-start">
              <div className="flex items-center justify-center sm:justify-start gap-2.5 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#1CC84C] flex items-center justify-center text-white shadow-[0_6px_16px_rgba(28,200,76,0.3)]">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
                </div>
                <span className="font-display font-black text-[22px] tracking-tight text-[#1D1E1C]">growtopper</span>
              </div>
              <p className="text-[#5A5E5B] text-[13px] font-medium leading-relaxed mb-5 max-w-[240px]">
                India's first invite-only 30-day student growth program for Grades 6—12.
              </p>
              <Link to="/" className="text-[13px] text-[#138F36] font-bold tracking-wide hover:underline">
                growtopper.app
              </Link>
            </div>

            {/* Explore */}
            <div className="flex flex-col items-center sm:items-start">
              <h2 className="font-display font-black text-[#1D1E1C] text-[13px] uppercase tracking-widest mb-5">Explore</h2>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-3 max-w-[280px] text-center sm:text-left">
                {[
                  { label: '1-1 AI Mentor', href: '/aimentor' },
                  { label: '30 Days Growth Challenge', href: '/30-days-growth-challenge' },
                  { label: '1-1 Clarity Session Call',  href: '/1-1-clarity-session-call' },
                  { label: 'Exams & Scholarships', href: '/exams-scholarships' },
                  { label: 'Blog',             href: '/blog' },
                  { label: 'Syllabus',         href: '/syllabus' },
                  { label: 'Pricing',          href: '/pricing', className: 'col-span-2 sm:col-span-1' },
                ].map(l => (
                  <li key={l.label} className={l.className || ''}>
                    <Link to={l.href} className="text-[13px] font-bold text-[#5A5E5B] hover:text-[#138F36] transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div className="flex flex-col items-center sm:items-start">
              <h2 className="font-display font-black text-[#1D1E1C] text-[13px] uppercase tracking-widest mb-5">Legal</h2>
              <ul className="flex flex-col sm:grid sm:grid-cols-2 gap-x-5 gap-y-3 max-w-[280px] text-center sm:text-left">
                {[
                  { label: 'Privacy Policy', href: '/privacy-policy' },
                  { label: 'Terms of Service', href: '/terms-of-service' },
                  { label: 'DPDP Parent Rights', href: '/privacy-rights' },
                ].map(l => (
                  <li key={l.label}>
                    <Link to={l.href} className="text-[13px] font-bold text-[#5A5E5B] hover:text-[#138F36] transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="flex flex-col items-center sm:items-start">
              <h2 className="font-display font-black text-[#1D1E1C] text-[13px] uppercase tracking-widest mb-5">Contact</h2>
              <ul className="space-y-3 flex flex-col items-center sm:items-start">
                <li className="flex items-center gap-2.5 text-[13px] text-[#5A5E5B] font-bold">
                  <Mail className="w-4 h-4 shrink-0 text-[#138F36]" />
                  Support@growtopper.app
                </li>
                <li className="flex items-center gap-2.5 text-[13px] text-[#5A5E5B] font-bold">
                  <Phone className="w-4 h-4 shrink-0 text-[#138F36]" />
                  +91 78539 88799
                </li>
              </ul>
              <div className="flex items-center justify-center sm:justify-start gap-3 mt-6">
                {[
                  { Icon: Linkedin, href: 'https://linkedin.com/company/growtopper', label: 'Follow us on LinkedIn' },
                  { Icon: Instagram, href: 'https://instagram.com/growtopper', label: 'Follow us on Instagram' },
                  { Icon: Twitter, href: 'https://twitter.com/growtopper', label: 'Follow us on Twitter' },
                  { Icon: Youtube, href: 'https://youtube.com/@growtopper', label: 'Subscribe to our YouTube channel' },
                ].map(({ Icon, href, label }, i) => (
                  <a key={i} href={href} aria-label={label}
                    className="w-9 h-9 rounded-xl bg-white border border-[#1D1E1C]/10 flex items-center justify-center text-[#5A5E5B] hover:text-[#138F36] hover:border-[#1CC84C]/50 hover:shadow-md transition-all shadow-sm relative z-20">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom statutory trust & copyright bar */}
          <div className="pt-6 border-t border-[#1D1E1C]/10 flex flex-col gap-3 relative z-20">
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[11px] font-bold text-[#0F5132] bg-[#F3FBF7] border border-emerald-200/80 rounded-2xl px-4 py-2.5">
              <span>DPDP Act 2023 Compliant • Verifiable Parental Consent • 3-Day Fair Refund Policy</span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link to="/privacy-rights" className="underline hover:text-[#111827]">Parent Rights &amp; Receipt Portal</Link>
                <a href="/.well-known/dpdp-compliance.json" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#111827]">Compliance Manifest</a>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
              <p className="text-[12px] font-medium text-[#5A5E5B]">
                © {new Date().getFullYear()} Growtopper Education. All rights reserved. | growtopper.app
              </p>
              <p className="text-[11px] text-[#5A5E5B] font-medium">
                Grievance Officer: Support@growtopper.app • Bhubaneswar, Odisha, India
              </p>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
