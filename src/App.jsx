import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Analytics from './components/utils/Analytics';
import ScrollToTop from './components/utils/ScrollToTop';
const ApplicationModal = React.lazy(() => import('./components/ui/ApplicationModal'));
const ParentConsentModal = React.lazy(() => import('./components/ui/ParentConsentModal'));
const LiveNotification = React.lazy(() => import('./components/ui/LiveNotification'));
const SyllabusPage = React.lazy(() => import('./pages/SyllabusPage'));
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));
const DpdpRightsPage = React.lazy(() => import('./pages/DpdpRightsPage'));
const ExamsScholarshipsPage = React.lazy(() => import('./pages/ExamsScholarshipsPage'));
const Aissee2027Page = React.lazy(() => import('./pages/Aissee2027Page'));
const Shreshta2027Page = React.lazy(() => import('./pages/Shreshta2027Page'));
const TermsOfService = React.lazy(() => import('./pages/TermsOfService'));
import Home from './pages/Home';
const OldHomePage = React.lazy(() => import('./pages/OldHomePage'));
const PricingPage = React.lazy(() => import('./pages/PricingPage'));
const ClaritySession = React.lazy(() => import('./pages/ClaritySession'));
const BlogList = React.lazy(() => import('./pages/BlogList'));
const BlogPost = React.lazy(() => import('./pages/BlogPost'));
const Oav2027Page = React.lazy(() => import('./pages/Oav2027Page'));
const Jnv2027Page = React.lazy(() => import('./pages/Jnv2027Page'));
const GuideDetailPage = React.lazy(() => import('./pages/GuideDetailPage'));
const CertificateGate = React.lazy(() => import('./pages/CertificateGate'));
const VerifyCertificate = React.lazy(() => import('./pages/VerifyCertificate'));
const AiMentorPage = React.lazy(() => import('./pages/AiMentorPage'));
const PitchDeckPage = React.lazy(() => import('./pages/PitchDeckPage'));
const NotFound = React.lazy(() => import('./pages/NotFound'));

function AppRoutes() {
  const location = useLocation();
  const isUtilityPortal =
    location.pathname.startsWith('/certificate') || location.pathname.startsWith('/verify');
  const isPitchDeck = location.pathname.startsWith('/pitchdeck');
  const hideLiveToast = isUtilityPortal || location.pathname === '/aimentor' || isPitchDeck;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [consentRequest, setConsentRequest] = useState(null);
  const [consentOpen, setConsentOpen] = useState(false);
  const timerRef = React.useRef(null);

  useEffect(() => {
    const onOpenConsent = (e) => {
      if (e?.detail) {
        setConsentRequest(e.detail);
        setConsentOpen(true);
      }
    };
    window.addEventListener('gt:open-parent-consent', onOpenConsent);
    return () => window.removeEventListener('gt:open-parent-consent', onOpenConsent);
  }, []);

  const openModal = React.useCallback(() => {
    setIsModalOpen(true);
    setHasOpened(true);
  }, []);

  const schedulePopup = React.useCallback(() => {
    if (isUtilityPortal || isPitchDeck) return;
    if (timerRef.current) clearTimeout(timerRef.current);

    const count = parseInt(sessionStorage.getItem('gt_popup_count') || '0', 10);
    if (count >= 3) return;

    const lastClosed = parseInt(sessionStorage.getItem('gt_last_closed') || '0', 10);

    let delay;
    if (count === 0) delay = 60000;
    else if (count === 1) delay = 150000;
    else delay = 180000;

    let timeToWait = delay;

    if (count > 0 && lastClosed > 0) {
      const timePassed = Date.now() - lastClosed;
      timeToWait = Math.max(0, delay - timePassed);
    } else if (count === 0) {
      const sessionStart = parseInt(sessionStorage.getItem('gt_session_start') || '0', 10);
      if (!sessionStart) {
        sessionStorage.setItem('gt_session_start', Date.now().toString());
        timeToWait = delay;
      } else {
        const timePassed = Date.now() - sessionStart;
        timeToWait = Math.max(0, delay - timePassed);
      }
    }

    timerRef.current = setTimeout(() => {
      setIsModalOpen(true);
      setHasOpened(true);
      sessionStorage.setItem('gt_popup_count', (count + 1).toString());
    }, timeToWait);
  }, [isUtilityPortal, isPitchDeck]);

  const closeModal = React.useCallback(() => {
    setIsModalOpen(false);
    sessionStorage.setItem('gt_last_closed', Date.now().toString());
    schedulePopup();
  }, [schedulePopup]);

  useEffect(() => {
    if (isUtilityPortal || isPitchDeck) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    schedulePopup();

    const prefetchRoutes = () => {
      import('./components/layout/Footer');
    };

    if (typeof window !== 'undefined') {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(prefetchRoutes, { timeout: 2500 });
      } else {
        setTimeout(prefetchRoutes, 1500);
      }
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [schedulePopup, isUtilityPortal, isPitchDeck]);

  return (
    <>
      <ScrollToTop />
      {!isUtilityPortal && <Analytics />}
      <React.Suspense
        fallback={
          <div className="min-h-[50vh] w-full flex items-center justify-center">
            <div className="w-8 h-8 rounded-full border-2 border-brand-purple/20 border-t-brand-purple animate-spin"></div>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home openModal={openModal} />} />
          <Route path="/30-days-growth-challenge" element={<OldHomePage openModal={openModal} />} />
          <Route path="/syllabus" element={<SyllabusPage onRequestInvite={openModal} />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/privacy-rights" element={<DpdpRightsPage onRequestInvite={openModal} />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/pricing" element={<PricingPage onRequestInvite={openModal} />} />
          <Route path="/blog" element={<BlogList onRequestInvite={openModal} />} />
          <Route path="/blog/:slug" element={<BlogPost onRequestInvite={openModal} />} />
          <Route path="/1-1-clarity-session-call" element={<ClaritySession />} />
          <Route path="/oav2027" element={<Oav2027Page onRequestInvite={openModal} />} />
          <Route path="/jnv2027" element={<Jnv2027Page onRequestInvite={openModal} />} />
          <Route path="/exams-scholarships" element={<ExamsScholarshipsPage onRequestInvite={openModal} />} />
          <Route path="/exams-scholarships/guide/:id" element={<GuideDetailPage onRequestInvite={openModal} />} />
          <Route path="/aissee2027" element={<Aissee2027Page onRequestInvite={openModal} />} />
          <Route path="/shreshta2027" element={<Shreshta2027Page onRequestInvite={openModal} />} />
          <Route path="/aimentor" element={<AiMentorPage onRequestInvite={openModal} />} />
          <Route path="/pitchdeck" element={<PitchDeckPage onRequestInvite={openModal} />} />
          <Route path="/certificate" element={<CertificateGate />} />
          <Route path="/verify" element={<VerifyCertificate />} />
          <Route path="*" element={<NotFound onRequestInvite={openModal} />} />
        </Routes>
      </React.Suspense>
      {!isUtilityPortal && hasOpened && (
        <React.Suspense fallback={null}>
          <ApplicationModal isOpen={isModalOpen} onClose={closeModal} />
        </React.Suspense>
      )}
      {consentRequest && (
        <React.Suspense fallback={null}>
          <ParentConsentModal
            isOpen={consentOpen}
            onClose={() => setConsentOpen(false)}
            request={consentRequest}
          />
        </React.Suspense>
      )}
      {!hideLiveToast && (
        <React.Suspense fallback={null}>
          <LiveNotification />
        </React.Suspense>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
