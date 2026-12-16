import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, FileText, Scale } from 'lucide-react';
import Footer from '../components/layout/Footer';
import usePageMeta from '../utils/usePageMeta';

export default function TermsOfService() {
  usePageMeta({
    title: 'Terms of Service | Growtopper Mentors',
    description:
      'Fair, transparent Terms of Service for parents, students & Growtopper Education across Mentorship, 1-1 Clarity Call, AI Classroom, Exams Guides, Pricing & Refunds.',
    canonicalPath: '/terms-of-service',
    ogImage: '/og-home.png?v=3'
  });

  const sections = [
    {
      title: '1. Acceptance & Platforms Covered',
      content: `These Terms of Service ("Terms") form a fair, balanced agreement between Growtopper Education ("Growtopper", "we", "us") and you ("Parent", "Legal Guardian", "Customer", "User") governing access to all services across growtopper.app and ai.growtopper.app, including:
• 1-on-1 Mentorship & 30 Days Growth Challenge (/ and /30-days-growth-challenge)
• 1-1 Clarity Session Call & AI SWOT Analysis (/1-1-clarity-session-call)
• 1-1 AI Mentor Classroom (/aimentor and ai.growtopper.app)
• Pricing Plans, Syllabus, Exams & Scholarships Guides (/pricing, /syllabus, /exams-scholarships) and Blog Guides (/blog)
• Official Digital Certificates & Verification Registry (/verify)

By submitting an application, booking a call, granting parental consent, or accessing any portal, you agree to these Terms and our Privacy Policy.`
    },
    {
      title: '2. Eligibility & Verifiable Parental Authority',
      content: `• Our mentorship programs and AI Classroom are crafted for school students in Grades 6–12 residing in India.
• Because users are minors under 18, only a parent or legal guardian may register, provide payment, or consent on a student's behalf.
• By checking the Verifiable Parental Consent confirmation across any onboarding or checkout pop-up, you represent that you are the child's lawful parent/guardian, all information submitted is accurate, and you accept responsibility for supervising your child's participation.`
    },
    {
      title: '3. Services Scope, AI Assistance & Exam Information Disclaimer',
      content: `• Mentorship & 1-1 AI Classroom: Our 30-Day Challenge, 1-1 Clarity Sessions, and 1-1 AI Mentor Classroom (live voice tutoring, interactive whiteboards, notebook scanning, quizzes, and study logs) are supplemental learning & habit-mentorship tools. They support—but do not replace—accredited school instruction.
• Responsible AI Use: The 1-1 AI Mentor explains CBSE, ICSE, and NCERT concepts step-by-step and must not be misused for academic dishonesty in school exams, generating harmful content, or relying on outputs for medical, legal, or financial decisions.
• Exams, Scholarships & Blog Guides Disclaimer: Guides published on /exams-scholarships (including JNVST, AISSEE, OAV, SHRESHTA, private scholarships) and /blog are researched and updated in good faith for educational awareness. Official exam dates, eligibility rules, syllabi, fees, and results remain solely governed by respective official authorities (NTA, NVS, CBSE, CISCE, state boards, and scholarship trusts). Families must verify final deadlines on official authority portals before submitting applications.`
    },
    {
      title: '4. Pricing, 3-Day Free Trial, Razorpay & Fair Refund Policy',
      content: `We follow the Consumer Protection (E-Commerce) Rules, 2020 with complete pricing transparency and zero hidden auto-debits:
• Upfront Pricing: Applicable fees (including the ₹1 Clarity Session Setup Call and cohort/monthly/annual mentorship plans displayed on /pricing) are clearly stated before checkout. Payments are processed securely through Razorpay.
• 3-Day Free Trial (AI Mentor): No hidden automatic subscription charge occurs without explicit plan selection and parent checkout confirmation.
• Fair 3-Day Refund Guarantee: If a parent is unsatisfied with a paid cohort or mentorship plan, a full refund request may be raised within 3 calendar days of program start, provided less than 20% of scheduled sessions/mentorship content have been delivered. Approved refunds are credited back to the original payment method via Razorpay within 5–7 business days.
• Fair Mentor Reassignment & Rescheduling: Parents may reschedule a 1-on-1 call free of charge with at least 12 hours' prior notice, or request a complimentary mentor change if the initial match is not ideal. If Growtopper cancels a paid session and cannot provide an acceptable reschedule, a pro-rata refund applies.`
    },
    {
      title: '5. Digital Certificates & Anti-Tampering Integrity',
      content: `Official certificates issued by Growtopper carry unique Reference IDs and cryptographic QR signatures verifiable at /verify.
• Only authentic, unedited certificates validated by /verify?c=...&s=... are recognized by Growtopper Education.
• Altering, forging, transferring, scraping, or misrepresenting certificates or verification links is strictly prohibited and will result in immediate credential revocation and applicable legal remedies.`
    },
    {
      title: '6. Mutual Conduct & Fair Acceptable Use',
      content: `To keep our learning space safe and respectful for everyone:
• What Parents & Students Can Expect from Us: Courteous mentor behavior, timely scheduled sessions, honest communication, zero unsolicited spam, and responsive grievance handling.
• What Growtopper Expects from Users: Accurate application details, respectful behavior toward mentors and staff, no sharing/reselling/recording-for-redistribution of proprietary study materials, and no automated bots, scraping, reverse-engineering, credential stuffing, or attempts to bypass platform security or access controls.
• Termination for Cause: Either party may end participation fairly. Growtopper reserves the right to suspend or terminate access without refund only in verified cases of fraud, abusive conduct toward staff/mentors, unauthorized commercial redistribution, or security abuse.`
    },
    {
      title: '7. Intellectual Property Rights',
      content: `All website design, curriculum frameworks, AI whiteboard workflows, mentor playbooks, 10-parameter SWOT rubrics, guides, graphics, certificates, and trademarks ("growtopper") remain the exclusive intellectual property of Growtopper Education. Enrolled families receive a limited, non-transferable, non-commercial personal license for their child's educational study only.`
    },
    {
      title: '8. Results Fairness & Limitation of Liability',
      content: `• No Unverified Rank Guarantees: While our mentorship structure builds consistency, study clarity, and discipline, academic marks and competitive exam selections depend on each student's effort, aptitude, and official examination performance. Individual testimonials do not guarantee identical outcomes.
• Balanced Liability Cap: Nothing in these Terms excludes non-waivable statutory rights under the Consumer Protection Act, 2019. Subject thereto and to the fullest extent permitted by Indian law, neither party shall be liable for indirect, special, or consequential damages, and Growtopper's aggregate liability arising from any claim shall not exceed the total fees actually paid by the User for the specific service giving rise to the claim (or ₹1,000 in the case of free/trial services).
• Force Majeure: Neither party is liable for delays caused by events beyond reasonable control (telecom/power outages, third-party cloud downtime, natural disasters, or government directives).`
    },
    {
      title: '9. Governing Law & Amicable Dispute Resolution',
      content: `These Terms are governed by the laws of India. In keeping with our commitment to fairness, any concern or dispute shall first be addressed through good-faith written resolution via our Grievance Officer within 30 calendar days. Should an issue remain unresolved, it shall be subject to the exclusive jurisdiction of competent courts in Bhubaneswar, Odisha, India.`
    },
    {
      title: '10. Consumer Protection, Anti-Dark-Pattern & Grievance Disclosure',
      content: `In strict compliance with the Consumer Protection (E-Commerce) Rules, 2020 and CCPA Guidelines for Prevention and Regulation of Dark Patterns, 2023:
• Zero Dark Patterns Guarantee: Growtopper never uses false urgency timers tied to fake expirations, hidden basket additions, forced subscription continuity traps, or disguised advertisements.
• Mandatory Service Provider Identity:
  Service Provider: Growtopper Education (Founder: Subhasis Swain)
  Country of Origin of Service: India
  Place of Business: Bhubaneswar, Odisha, India
  Grievance Officer & Customer Care: Support@growtopper.app | +91 78539 88799
  Parent Rights Portal: https://www.growtopper.app/privacy-rights
  Compliance Manifest: https://www.growtopper.app/.well-known/dpdp-compliance.json

We may update these Terms periodically to reflect new platform services or statutory guidance. Continued use after notice indicates acceptance.`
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
              growtopper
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
            <div className="w-14 h-14 bg-[#EEF2FF] border border-[#CCD4F3] rounded-2xl flex items-center justify-center mb-5">
              <FileText className="w-7 h-7 text-[#3B5BDB]" />
            </div>
            <h1 className="text-[32px] sm:text-[44px] font-black text-[#111827] leading-tight tracking-tight mb-2.5">
              Terms of Service
            </h1>
            <p className="text-slate-500 font-semibold text-[14px] sm:text-[15px]">
              Last Updated: December 2026 &nbsp;•&nbsp; Applies to: growtopper.app &amp; ai.growtopper.app
            </p>

            {/* Balanced Mutual Fairness Summary */}
            <div className="mt-5 p-5 sm:p-6 bg-gradient-to-br from-[#EEF2FF] via-white to-[#ECFDF5] border border-[#CCD4F3] rounded-2xl shadow-xs space-y-3">
              <div className="flex items-center gap-2 text-[#1E3A8A] font-extrabold text-[13px] uppercase tracking-wider">
                <Scale className="w-4 h-4 text-[#3B5BDB]" />
                Mutual Fairness Charter — Built for Parents, Students &amp; Growtopper
              </div>
              <p className="text-[#1D1E1C] font-semibold text-[14px] leading-relaxed">
                These Terms protect both families and Growtopper fairly under Indian law (Consumer Protection Act 2019, IT Act 2000 &amp; DPDP Act 2023): transparent pricing with zero forced renewals, fair 3-day refunds, honest AI/exam disclosures, and mutual respect.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-[12px] font-bold text-[#111827]">
                <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1CC84C] shrink-0" />
                  <span>3-Day Fair Refund Window</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1CC84C] shrink-0" />
                  <span>Free 12h Call Reschedule</span>
                </div>
                <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1CC84C] shrink-0" />
                  <span>No Auto-Debit Traps</span>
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
