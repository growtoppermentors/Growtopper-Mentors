import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import Pillars from '../components/sections/Pillars';
import Journey from '../components/sections/Journey';
import ProblemSection from '../components/sections/ProblemSection';
import DifferenceSection from '../components/sections/DifferenceSection';
import CohortSection from '../components/sections/CohortSection';
import PricingSection from '../components/sections/PricingSection';
import FAQ from '../components/sections/FAQ';
import FinalCTA from '../components/sections/FinalCTA';
import usePageMeta from '../utils/usePageMeta';

export default function OldHomePage({ openModal }) {
  usePageMeta({
    title: '30 Days Growth Challenge | Growtopper Mentors',
    description: 'Master Math, Science, AI, and Business in just 30 days. Join the #1 mentor-led student growth program in India.',
    canonicalPath: '/30-days-growth-challenge',
    ogImage: '/og-30-days.png'
  });

  return (
    <div className="min-h-[100dvh] bg-transparent text-[#1D1E1C] font-sans flex flex-col">
      <Navbar onRequestInvite={openModal} />
      <main className="flex-1 w-full flex flex-col">
        <Hero onRequestInvite={openModal} />
        <Pillars />
        <Journey />
        <ProblemSection />
        <DifferenceSection />
        <CohortSection onRequestInvite={openModal} />
        <PricingSection onRequestInvite={openModal} />
        <FAQ />
        <FinalCTA onRequestInvite={openModal} />
      </main>
      <Footer onRequestInvite={openModal} />
    </div>
  );
}
