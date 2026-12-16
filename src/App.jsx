import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Analytics from './components/utils/Analytics';
import ScrollToTop from './components/utils/ScrollToTop';
import Navbar from './components/layout/Navbar';
const Footer = React.lazy(() => import('./components/layout/Footer'));
const ApplicationModal = React.lazy(() => import('./components/ui/ApplicationModal'));
const LiveNotification = React.lazy(() => import('./components/ui/LiveNotification'));
const SyllabusPage = React.lazy(() => import('./pages/SyllabusPage'));
const PrivacyPolicy = React.lazy(() => import('./pages/PrivacyPolicy'));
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

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const timerRef = React.useRef(null);

  const openModal = React.useCallback(() => {
    setIsModalOpen(true);
    setHasOpened(true);
  }, []);

  const schedulePopup = React.useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);

    // Using sessionStorage so it resets if they close the browser/tab, 
    // but survives all page reloads and navigation within the same session.
    const count = parseInt(sessionStorage.getItem('gt_popup_count') || '0', 10);
    if (count >= 3) return; // Max 3 times per session

    const lastClosed = parseInt(sessionStorage.getItem('gt_last_closed') || '0', 10);
    
    let delay;
    if (count === 0) delay = 60000; // 60s for 1st
    else if (count === 1) delay = 150000; // 2.5m for 2nd
    else delay = 180000; // 3m for 3rd

    let timeToWait = delay;

    if (count > 0 && lastClosed > 0) {
       // If it's the 2nd or 3rd popup, calculate remaining time based on when it was last closed
       const timePassed = Date.now() - lastClosed;
       timeToWait = Math.max(0, delay - timePassed);
    } else if (count === 0) {
       // For the 1st popup, track session start to prevent reset on refresh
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
  }, []);

  const closeModal = React.useCallback(() => {
    setIsModalOpen(false);
    sessionStorage.setItem('gt_last_closed', Date.now().toString());
    schedulePopup(); // Schedule the next popup in the sequence
  }, [schedulePopup]);

  useEffect(() => {
    schedulePopup();

    // Background prefetch: loads modal & popular routes during browser idle time for instant navigation
    const prefetchRoutes = () => {
      import('./components/ui/ApplicationModal');
      import('./pages/OldHomePage');
      import('./pages/PricingPage');
      import('./pages/ClaritySession');
      import('./pages/ExamsScholarshipsPage');
      import('./pages/BlogList');
      import('./components/layout/Footer');
    };

    if (typeof window !== 'undefined') {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(prefetchRoutes);
      } else {
        setTimeout(prefetchRoutes, 500);
      }
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [schedulePopup]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Analytics />
      <React.Suspense fallback={
        <div className="min-h-[50vh] w-full flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-brand-purple/20 border-t-brand-purple animate-spin"></div>
        </div>
      }>
        <Routes>
          {/* Home is now the default homepage */}
          <Route path="/" element={<Home openModal={openModal} />} />

          {/* Old landing page moved to /30-days-growth-challenge */}
          <Route path="/30-days-growth-challenge" element={<OldHomePage openModal={openModal} />} />

          <Route path="/syllabus" element={<SyllabusPage onRequestInvite={openModal} />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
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
        </Routes>
      </React.Suspense>
      {hasOpened && <React.Suspense fallback={null}><ApplicationModal isOpen={isModalOpen} onClose={closeModal} /></React.Suspense>}
      <React.Suspense fallback={null}><LiveNotification /></React.Suspense>
    </BrowserRouter>
  );
}

export default App;
