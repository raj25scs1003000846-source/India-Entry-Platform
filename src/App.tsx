import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { BusinessProfileProvider } from './context/BusinessProfileContext';
import { IntroExperience } from './components/intro/IntroExperience';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProfessionalsPage } from './pages/ProfessionalsPage';
import { JoinProfessionalPage } from './pages/JoinProfessionalPage';
import { DiagnosticPage } from './pages/DiagnosticPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DashboardPage } from './pages/DashboardPage';
import {
  PrivacyPolicyPage,
  TermsPage,
  DisclaimerPage,
} from './pages/LegalPages';

const INTRO_SESSION_KEY = 'india_entry_intro_seen_v8';

export const App: React.FC = () => {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      const seen = sessionStorage.getItem(INTRO_SESSION_KEY);
      if (seen === '1') return false;
      // Show intro only on initial entry to homepage in a fresh session
      const path = window.location.pathname;
      return path === '/' || path === '';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (showIntro) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  const handleCompleteIntro = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }
    setShowIntro(false);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  };

  return (
    <BusinessProfileProvider>
      <BrowserRouter>
        <IntroExperience visible={showIntro} onComplete={handleCompleteIntro} />

        <MainLayout onReplayIntro={handleReplayIntro}>
          <Routes>
            <Route path="/" element={<HomePage introVisible={showIntro} />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/professionals" element={<ProfessionalsPage />} />
            <Route path="/join-professional" element={<JoinProfessionalPage />} />
            <Route path="/diagnostic" element={<DiagnosticPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </BusinessProfileProvider>
  );
};

export default App;
