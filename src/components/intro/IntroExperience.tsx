import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import type { IntroCityId, OpportunityCategory } from '../../data/introData';
import { IntroHeader } from './IntroHeader';
import { InvestorAssessment } from '../assessment/InvestorAssessment';
import { UnifiedHeroSection } from './UnifiedHeroSection';
import { MetroCitiesSection } from './MetroCitiesSection';
import { BusinessExplorerSection } from './BusinessExplorerSection';
import { WindingJourneyScene } from './WindingJourneyScene';
import { ClosingScene } from './ClosingScene';
import { AuthModal, type AuthMode } from '../common/AuthModal';
import type { AssessmentInput, MockAuthUser } from '../../types/assessment';
import { saveAuthenticatedAssessmentPreview } from '../../services/assessmentService';
import { useBusinessProfile } from '../../context/BusinessProfileContext';

interface IntroExperienceProps {
  visible: boolean;
  onComplete: () => void;
}

export const IntroExperience: React.FC<IntroExperienceProps> = ({
  visible,
  onComplete,
}) => {
  const navigate = useNavigate();
  const { syncFromAuthUser } = useBusinessProfile();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const exitTimerRef = useRef<number | null>(null);

  const [selectedCityId, setSelectedCityId] = useState<IntroCityId>('mumbai');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | OpportunityCategory>('All');
  const [selectedCityFilter, setSelectedCityFilter] = useState<'All' | IntroCityId>('All');
  const [isExiting, setIsExiting] = useState(false);

  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [pendingSave, setPendingSave] = useState<{
    input: AssessmentInput;
    recommendedStrategy: 'import' | 'manufacture' | 'hybrid';
    recommendedHubs: string[];
    lastCompletedStep: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (visible) {
      setIsExiting(false);
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  }, [visible]);

  const scrollToSection = useCallback((sectionId: string) => {
    const container = scrollContainerRef.current;
    const target = container?.querySelector<HTMLElement>(`#${sectionId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleExit = useCallback(
    (targetPath?: string) => {
      if (isExiting) return;
      setAuthOpen(false);
      setIsExiting(true);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      exitTimerRef.current = window.setTimeout(() => {
        onComplete();
        if (targetPath) {
          navigate(targetPath);
        }
      }, 280);
    },
    [isExiting, onComplete, navigate]
  );

  const handleSelectCityAndScroll = useCallback(
    (cityId: IntroCityId) => {
      setSelectedCityId(cityId);
      scrollToSection('metro-cities');
    },
    [scrollToSection]
  );

  const handleHeroSearchSubmit = useCallback(
    (explicitQuery?: string) => {
      if (explicitQuery !== undefined) {
        setSearchQuery(explicitQuery);
      }
      setSelectedCategory('All');
      setSelectedCityFilter('All');
      scrollToSection('business-explorer');
    },
    [scrollToSection]
  );

  const handleFilterOpportunitiesByCity = useCallback(
    (cityId: IntroCityId) => {
      setSelectedCityId(cityId);
      setSelectedCityFilter(cityId);
      setSelectedCategory('All');
      setSearchQuery('');
      scrollToSection('business-explorer');
    },
    [scrollToSection]
  );

  const handleOpenAuth = useCallback((mode: AuthMode) => {
    setAuthMode(mode);
    setAuthOpen(true);
  }, []);

  const handleStartJourneyWithAuth = useCallback(
    (
      assessmentInput: AssessmentInput,
      recommendedStrategy: 'import' | 'manufacture' | 'hybrid',
      recommendedHubs: string[],
      lastCompletedStep: number
    ) => {
      setPendingSave({
        input: assessmentInput,
        recommendedStrategy,
        recommendedHubs,
        lastCompletedStep,
      });
      setAuthMode('signup');
      setAuthOpen(true);
    },
    []
  );

  const handleAuthenticated = useCallback(
    (user: MockAuthUser) => {
      syncFromAuthUser(user);
      if (pendingSave) {
        saveAuthenticatedAssessmentPreview({
          assessmentId: pendingSave.input.assessmentId,
          investorId: user.investorId,
          savedAt: new Date().toISOString(),
          input: pendingSave.input,
          recommendedStrategy: pendingSave.recommendedStrategy,
          recommendedHubs: pendingSave.recommendedHubs,
          lastCompletedStep: pendingSave.lastCompletedStep,
        });
        setPendingSave(null);
        handleExit('/dashboard');
      }
    },
    [pendingSave, handleExit, syncFromAuthUser]
  );

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="unified-india-landing"
            ref={scrollContainerRef}
            initial={{ opacity: 1 }}
            animate={{ opacity: isExiting ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] overflow-y-auto overflow-x-clip intro-ivory-grid text-[#102B46]"
            role="region"
            aria-label="Unified Interactive India Landing Page"
          >
            {/* Unified Top Navigation Bar */}
            <IntroHeader
              onSkip={() => handleExit()}
              onJumpToSection={scrollToSection}
              onOpenAuth={handleOpenAuth}
              showSkip
            />

            {/* Main Unified Single-Page Content */}
            <main>
              {/* PRIMARY SECTION — Dynamic Business Assessment & Feasibility Intelligence */}
              <InvestorAssessment
                onStartJourneyWithAuth={handleStartJourneyWithAuth}
                onFindProfessional={() => handleExit('/professionals')}
                onExploreIndustries={() => scrollToSection('business-explorer')}
              />

              {/* Supporting Section A — Main Hero Overview with Search & Interactive India Map */}
              <div className="border-t border-[#102B46]/12 bg-[#FAF8F3]/60">
                <UnifiedHeroSection
                  selectedCityId={selectedCityId}
                  searchQuery={searchQuery}
                  onSearchQueryChange={setSearchQuery}
                  onSearchSubmit={handleHeroSearchSubmit}
                  onSelectCityFromMap={handleSelectCityAndScroll}
                  onScrollToCities={() => scrollToSection('metro-cities')}
                  onEnterPlatform={() => handleExit()}
                />
              </div>

              {/* B. All 5 Metropolitan Cities Together + Dynamic Detail Panel */}
              <MetroCitiesSection
                selectedCityId={selectedCityId}
                onSelectCity={setSelectedCityId}
                onFilterOpportunitiesByCity={handleFilterOpportunitiesByCity}
                onNavigateRoute={(path) => handleExit(path)}
              />

              {/* C. Product, Industry & Manufacturing Exploration Section */}
              <BusinessExplorerSection
                searchQuery={searchQuery}
                onSearchQueryChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                selectedCityFilter={selectedCityFilter}
                onSelectCityFilter={setSelectedCityFilter}
                onInspectCity={handleSelectCityAndScroll}
                onNavigateRoute={(path) => handleExit(path)}
              />

              {/* D. Reused Interactive 7-Stage Journey Path */}
              <div className="bg-[#FAF8F3]/65">
                <WindingJourneyScene onNextScene={() => handleExit('/diagnostic')} />
              </div>

              {/* E. Closing CTA Section */}
              <ClosingScene
                onEnterWebsite={() => handleExit()}
                onExploreJourney={() => handleExit('/diagnostic')}
                onExploreMarketplace={() => handleExit('/professionals')}
                onRestart={() => scrollToSection('unified-hero')}
              />
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Shared Frontend-Only Sign In / Sign Up Modal */}
      <AuthModal
        open={authOpen}
        initialMode={authMode}
        onClose={() => setAuthOpen(false)}
        onAuthenticated={handleAuthenticated}
      />
    </>
  );
};
