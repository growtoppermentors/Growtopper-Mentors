import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Lock, Shield, ShieldCheck } from 'lucide-react';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';

export default function PrivacyPolicy() {
  usePageMeta({
    title: 'Privacy Policy | Growtopper Mentors',
    description:
      'DPDP Act 2023 compliant Privacy Policy & Verifiable Parental Consent framework for Growtopper Education across Mentorship, 1-1 Clarity Call, AI Classroom, Exams & Verification Registry.',
    canonicalPath: '/privacy-policy',
    ogImage: '/og-home.png?v=3'
  });

  const sections = [
    {
      title: '1. Scope & Services Covered',
      content: `This Privacy Policy governs all digital properties, mentorship programs, and educational tools operated by Growtopper Education ("Growtopper", "we", "our") across growtopper.app and ai.growtopper.app, including:
• 1-on-1 Mentorship & 30 Days Growth Challenge (/ and /30-days-growth-challenge)
• 1-1 Clarity Session Call & AI SWOT Analysis (/1-1-clarity-session-call)
• 1-1 AI Mentor Classroom (/aimentor and ai.growtopper.app — live voice tutoring, notebook scanning, whiteboards, mock tests, and Parent Study Logs)
• Exams, Scholarships & K–12 Blog Guides (/exams-scholarships and /blog)
• Digital Certificates & Public QR Verification Registry (/verify)`
    },
    {
      title: '2. Information We Collect (Strict Data Minimization)',
      content: `We collect only the minimum personal information required to deliver safe, parent-supervised educational services:
• Application & Onboarding Details: Parent/legal guardian full name, mobile number (+91), verified email address (via OTP), student first/full name, class/grade (Grades 6–12), school name, education board (CBSE/ICSE/State/Other), city, and preferred mentorship call date/time.
• Verifiable Parental Consent Audit Log: Consent confirmation status, parent/guardian name, timestamp (ISO-8601), consent policy version (2026-12-DPDP-v1), and onboarding flow identifier stored in our database.
• 1-1 AI Mentor Classroom Activity (ai.growtopper.app): Google Sign-In profile identifier, selected class/board, live voice/text academic doubts, uploaded homework photos or NCERT chapter PDFs, practice test responses, and daily Parent Study Log summaries.
• Certificate & Registry Records: Recipient name, class/board, school/city, program/award title, unique Reference ID, issue date, and cryptographically signed verification tokens.
• Payments: Paid sessions (including ₹1 Clarity Session & mentorship plans) are processed securely via PCI-DSS compliant partner Razorpay. Growtopper does not collect or store card numbers, CVV, net-banking credentials, or UPI PINs.`
    },
    {
      title: '3. Children’s Data & Verifiable Parental Consent (DPDP Act 2023, Sec. 9)',
      content: `Growtopper serves students in Grades 6–12, who are minors under 18 years of age under Indian law. We strictly uphold Section 9 of the Digital Personal Data Protection Act, 2023:
• Mandatory Parental Consent Pop-up: Every student data-collection form, clarity-call checkout, or AI Classroom launch displays a Verifiable Parental Consent gate requiring affirmative confirmation from a parent or lawful guardian before any minor student details are accepted or stored.
• Database Consent Audit Trail & Non-Repudiation: Every confirmed consent generates a server-stamped UTC timestamp, privacy-safe network/device digest, consent statement hash, and HMAC-SHA256 signed Receipt Token logged into our append-only consent ledger so parental authorization is verifiable and protected against repudiation.
• Zero Behavioral Tracking or Targeted Ads for Minors: We strictly prohibit profiling, behavioral monitoring, or targeted commercial advertising directed at children under 18.
• Right to Immediate Revocation: Any parent/guardian may revoke consent and demand complete erasure of their child's records at any time via /privacy-rights or Support@growtopper.app.`
    },
    {
      title: '4. AI Classroom Voice, Camera & Content Safeguards',
      content: `When using Growtopper's 1-1 AI Mentor Classroom (ai.growtopper.app):
• Explicit Hardware Permission Only: Microphone and camera access are activated solely when the user explicitly triggers voice calls or notebook scanning. Growtopper never records audio or video silently in the background.
• Educational-Only Processing: Questions, uploaded notebook snapshots, and uploaded chapter PDFs are processed strictly to explain concepts step-by-step, draw whiteboard visuals, generate quizzes, and populate the Parent Study Log.
• No Resale or Third-Party Ad Training: Student voices, camera captures, and academic profiles are never sold, rented, or disclosed to advertisers or data brokers.`
    },
    {
      title: '5. How We Use Information (Purpose Limitation)',
      content: `Collected personal data is used fairly and solely for lawful educational delivery:
• Conducting OTP email verification and preventing duplicate/fraudulent bookings
• Scheduling and conducting 1-on-1 clarity calls, SWOT diagnostics, and mentorship cohorts
• Sharing attendance, progress summaries, and AI Study Logs with verified parents/guardians via email or WhatsApp
• Issuing authentic digital certificates and enabling public tamper-evident verification at /verify
• Providing transparent customer support, processing refunds under Consumer Protection rules, and complying with statutory obligations under Indian law`
    },
    {
      title: '6. Public Certificate Verification Registry (/verify)',
      content: `When a Growtopper certificate QR link is scanned on /verify?c=...&s=..., the verification endpoint validates a cryptographic HMAC signature and displays only the minimum credential fields printed on that official certificate (recipient name, class/board context, program title, honor badge, Reference ID, issue date, and issuing signatory). No phone numbers, emails, addresses, or payment details are ever exposed on /verify, and /verify is marked noindex, nofollow to keep student credentials out of search engine indexes.`
    },
    {
      title: '7. Cookies, Analytics & Third-Party Service Providers',
      content: `• Strictly Necessary & Analytics Tools: Public pages use lightweight analytics (Google Analytics / Meta Pixel) to measure aggregated website health and campaign effectiveness. Analytics and marketing scripts are automatically suppressed on utility portals (/certificate and /verify) and never used for targeted advertising to children.
• Trusted Processors: We partner with reputable, contractually bound service providers solely for core infrastructure—including Supabase (authentication, OTP & database hosting), Vercel (web hosting & edge security), and Razorpay (checkout processing)—under strict confidentiality and data protection safeguards.
• You may restrict or clear cookies at any time via your browser settings.`
    },
    {
      title: '8. Security Practices & Data Retention',
      content: `• Technical Safeguards: All traffic is enforced over HTTPS/TLS with HSTS, Content-Security-Policy (CSP), X-Frame-Options: DENY, secure HTTP-only administrative cookies, server-side HMAC cryptographic verification, and database Row-Level Security (RLS).
• Fair Retention: Personal data is retained only as long as active mentorship/AI access continues or as required under Indian tax/accounting statutes. Verified deletion requests are honored within 30 calendar days, and consent audit logs are retained solely to demonstrate legal compliance.`
    },
    {
      title: '9. Fair Rights of Parents & Users (DPDP Act 2023)',
      content: `Every parent/guardian and user has the legal right to:
• Request a clear summary of personal data held and processing activities performed
• Correct, complete, or update inaccurate student or parent details
• Withdraw consent at any time and request permanent erasure of non-statutory personal data
• Nominate another authorized guardian in the event of incapacity
• Lodge a grievance directly with our Grievance Officer prior to approaching the Data Protection Board of India`
    },
    {
      title: '10. Data Breach Notification & Cross-Border Safeguards',
      content: `• Security Incident & CERT-In / DPDP Sec. 8(6) Protocol: In the unlikely event of any personal data breach, Growtopper Education commits to prompt incident containment under CERT-In Cyber Security Directions (2022) and timely statutory notification to the Data Protection Board of India and affected parents/guardians.
• Data Localization & Cross-Border Rules (DPDP Act Sec. 16): Personal data is hosted on encrypted servers with strict contractual and technical safeguards, strictly compliant with Indian government notifications on cross-border data transfers.`
    },
    {
      title: '11. Grievance Officer, Fiduciary Identity & Public Manifest',
      content: `In compliance with the Digital Personal Data Protection Act, 2023, Information Technology Act, 2000 & IT Rules, 2021, and Consumer Protection (E-Commerce) Rules, 2020:

Data Fiduciary: Growtopper Education (Founder: Subhasis Swain)
Grievance & Data Protection Officer: Support@growtopper.app
Contact Telephone: +91 78539 88799
Registered Office: Bhubaneswar, Odisha, India
Compliance Manifest: https://www.growtopper.app/.well-known/dpdp-compliance.json

Response Standard: Every valid parent or user request submitted via /privacy-rights or Support@growtopper.app is acknowledged within 48 hours and resolved fairly within 15 calendar days.`
    }
  ];

  return (
    <>
      <div className="min-h-[100dvh] bg-transparent overflow-x-hidden">
        {/* Top Bar */}
        <div className="bg-white/95 border-b border-[#1D1E1C]/8 sticky top-0 z-50 shadow-sm">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-[#1D1E1C] font-display font-black text-[18px]">
              <div className="w-8 h-8 rounded-xl bg-[#1CC84C] flex items-center justify-center text-white">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              Growtopper
            </Link>
            <Link
              to="/"
              className="flex items-center gap-1.5 text-[#4B504C] hover:text-[#138F36] text-[14px] font-bold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          {/* Header */}
          <div className="mb-10">
            <div className="w-14 h-14 bg-[#ECFDF5] border border-emerald-200 rounded-2xl flex items-center justify-center mb-5">
              <Shield className="w-7 h-7 text-[#0F5132]" />
            </div>
            <h1 className="text-[32px] sm:text-[44px] font-black text-[#111827] leading-tight tracking-tight mb-2.5">
              Privacy Policy
            </h1>
            <p className="text-slate-500 font-semibold text-[14px] sm:text-[15px]">
              Last Updated: December 2026 &nbsp;•&nbsp; Consent Version: 2026-12-DPDP-v1 &nbsp;•&nbsp; growtopper.app &amp; ai.growtopper.app
            </p>

            {/* Quick Parent & Fairness Summary Box */}
            <div className="mt-5 p-5 sm:p-6 bg-gradient-to-br from-[#ECFDF5] to-white border border-emerald-200 rounded-2xl shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-[#0F5132] font-extrabold text-[13px] uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#1CC84C]" />
                Parent &amp; Student Privacy Promise (DPDP Act 2023)
              </div>
              <p className="text-[#1D1E1C] font-semibold text-[14px] leading-relaxed">
                Growtopper Education is built on mutual fairness and child safety. We never collect student data without verifiable parental/guardian consent, never show behavioral ads to minors, never sell family information, and honor parent access or deletion requests cleanly.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[12px] font-bold text-[#0F5132]">
                <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-xl border border-emerald-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1CC84C] shrink-0" />
                  <span>Parental Consent Logged</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-xl border border-emerald-100">
                  <Lock className="w-3.5 h-3.5 text-[#1CC84C] shrink-0" />
                  <span>Zero Ad Tracking on Kids</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-xl border border-emerald-100">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1CC84C] shrink-0" />
                  <span>30-Day Data Deletion Right</span>
                </div>
              </div>
              <div className="pt-1">
                <Link
                  to="/privacy-rights"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111827] hover:bg-black text-white text-xs font-extrabold transition-colors"
                >
                  Open DPDP Parent Rights &amp; Consent Receipt Portal →
                </Link>
              </div>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-5 sm:space-y-6">
            {sections.map((sec, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-8 shadow-sm">
                <h2 className="text-[17px] sm:text-[18.5px] font-black text-[#111827] mb-3">{sec.title}</h2>
                <p className="text-slate-600 text-[14px] sm:text-[15px] font-medium leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>
              </div>
            ))}
          </div>

          <p className="text-center text-slate-500 text-[13px] mt-12">
            © {new Date().getFullYear()} Growtopper Education. All rights reserved.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}
