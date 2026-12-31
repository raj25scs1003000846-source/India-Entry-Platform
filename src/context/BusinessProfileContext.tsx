import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  AssessmentInput,
  AssessmentVersionEntry,
  MockAuthUser,
} from '../types/assessment';
import { INDUSTRY_PROFILES } from '../data/intelligenceData';
import {
  clearDraftAssessment,
  createDefaultAssessmentInput,
  getPreviewAuthUser,
  loadCentralBusinessProfile,
  mergeWithDefaults,
  saveCentralBusinessProfile,
  setPreviewAuthUser,
} from '../services/assessmentService';

interface BusinessProfileContextValue {
  profile: AssessmentInput;
  authUser: MockAuthUser | null;
  lastSavedAt: string | null;
  updateProfile: (patch: Partial<AssessmentInput> | ((prev: AssessmentInput) => AssessmentInput)) => void;
  replaceProfile: (next: AssessmentInput) => void;
  saveVersionSnapshot: (label: string, recommendedStrategy?: 'import' | 'manufacture' | 'hybrid') => void;
  markSectionCompleted: (sectionId: string) => void;
  setOverrideStateId: (stateId: string | null) => void;
  resetProfile: () => void;
  syncFromAuthUser: (user: MockAuthUser | null) => void;
}

const BusinessProfileContext = createContext<BusinessProfileContextValue | null>(null);

/**
 * Single centralized Business Profile shared across Overview, Dashboard,
 * Continue Business Assessment (/diagnostic), AI Feasibility Report,
 * Professionals Marketplace, and Document Checklist.
 *
 * Production migration note: swap `saveCentralBusinessProfile` /
 * `loadCentralBusinessProfile` with Supabase Postgres + RLS calls.
 */
export const BusinessProfileProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [profile, setProfile] = useState<AssessmentInput>(() => {
    return loadCentralBusinessProfile() || createDefaultAssessmentInput('headphones-audio');
  });
  const [authUser, setAuthUser] = useState<MockAuthUser | null>(() => getPreviewAuthUser());
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() => profile.updatedAt);

  useEffect(() => {
    saveCentralBusinessProfile(profile);
    setLastSavedAt(new Date().toISOString());
  }, [profile]);

  const updateProfile = useCallback(
    (patch: Partial<AssessmentInput> | ((prev: AssessmentInput) => AssessmentInput)) => {
      setProfile((prev) => {
        const next =
          typeof patch === 'function'
            ? patch(prev)
            : { ...prev, ...patch };
        return { ...next, updatedAt: new Date().toISOString() };
      });
    },
    []
  );

  const replaceProfile = useCallback((next: AssessmentInput) => {
    setProfile(mergeWithDefaults(next));
  }, []);

  const markSectionCompleted = useCallback((sectionId: string) => {
    setProfile((prev) => {
      if (prev.completedSections.includes(sectionId)) return prev;
      return {
        ...prev,
        completedSections: [...prev.completedSections, sectionId],
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const setOverrideStateId = useCallback((stateId: string | null) => {
    setProfile((prev) => ({
      ...prev,
      locationPreferences: {
        ...prev.locationPreferences,
        selectedOverrideStateId: stateId,
      },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const saveVersionSnapshot = useCallback(
    (label: string, recommendedStrategy: 'import' | 'manufacture' | 'hybrid' = 'import') => {
      setProfile((prev) => {
        const ind =
          INDUSTRY_PROFILES.find((p) => p.id === prev.product.industryId)?.name ||
          prev.product.productCategory;
        const entry: AssessmentVersionEntry = {
          version: prev.versions.length + 1,
          savedAt: new Date().toISOString(),
          label,
          originCountry: prev.company.originCountry,
          industryName: ind,
          modelsCount: prev.selectedBusinessModels.length,
          recommendedStrategy,
          selectedStateId: prev.locationPreferences.selectedOverrideStateId,
        };
        return {
          ...prev,
          versions: [entry, ...prev.versions].slice(0, 12),
          updatedAt: new Date().toISOString(),
        };
      });
    },
    []
  );

  const resetProfile = useCallback(() => {
    clearDraftAssessment();
    setProfile(createDefaultAssessmentInput('headphones-audio'));
  }, []);

  const syncFromAuthUser = useCallback((user: MockAuthUser | null) => {
    setPreviewAuthUser(user);
    setAuthUser(user);
    if (user && user.organization && user.organization !== 'Foreign Enterprise') {
      setProfile((prev) => ({
        ...prev,
        company: {
          ...prev.company,
          companyName: prev.company.companyName || user.organization,
        },
        extendedCompany: {
          ...prev.extendedCompany,
          legalCompanyName: prev.extendedCompany.legalCompanyName || user.organization,
        },
      }));
    }
  }, []);

  return (
    <BusinessProfileContext.Provider
      value={{
        profile,
        authUser,
        lastSavedAt,
        updateProfile,
        replaceProfile,
        saveVersionSnapshot,
        markSectionCompleted,
        setOverrideStateId,
        resetProfile,
        syncFromAuthUser,
      }}
    >
      {children}
    </BusinessProfileContext.Provider>
  );
};

export function useBusinessProfile(): BusinessProfileContextValue {
  const ctx = useContext(BusinessProfileContext);
  if (!ctx) {
    throw new Error('useBusinessProfile must be used inside BusinessProfileProvider');
  }
  return ctx;
}
