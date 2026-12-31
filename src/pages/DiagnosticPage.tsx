import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Compass, FileCheck2 } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ProvisionalBadge } from '../components/common/SectionHeader';
import { DocumentChecklistWidget } from '../components/diagnostics/DocumentChecklistWidget';
import { FullAssessmentWizard } from '../components/assessment/FullAssessmentWizard';
import { useBusinessProfile } from '../context/BusinessProfileContext';

export const DiagnosticPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { profile } = useBusinessProfile();
  const initialTab = searchParams.get('tab') === 'documents' ? 'documents' : 'diagnostic';
  const initialSection = searchParams.get('section') || 'company';

  const [viewMode, setViewMode] = useState<'diagnostic' | 'documents'>(initialTab);

  return (
    <div>
      <PageHeader
        eyebrow="Centralized Business Intelligence Questionnaire (Sections A–I)"
        title="India Business Feasibility Study & FDI Diagnostic"
        description={`Auto-populated from your Business Profile (${profile.company.originCountry} • ${profile.product.productCategory} • ${profile.selectedBusinessModels.length} model${profile.selectedBusinessModels.length === 1 ? '' : 's'}). Compare Indian states, model import vs manufacturing costs, and check FDI eligibility in one view.`}
        breadcrumb="Business Assessment"
        badge={
          <ProvisionalBadge
            label="Prototype Intelligence Engine — Illustrative Benchmarks"
            className="bg-white/10 text-[#F3DFB8] border-[#C69A55]/45"
          />
        }
      >
        <div className="inline-flex rounded-lg border border-white/15 bg-white/5 p-1 gap-1">
          <button
            type="button"
            onClick={() => setViewMode('diagnostic')}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition ${
              viewMode === 'diagnostic'
                ? 'bg-[#C69A55] text-[#0A1B2E]'
                : 'text-white/85 hover:text-white'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            Full Assessment (A–I)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('documents')}
            className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-xs font-semibold transition ${
              viewMode === 'documents'
                ? 'bg-[#C69A55] text-[#0A1B2E]'
                : 'text-white/85 hover:text-white'
            }`}
          >
            <FileCheck2 className="h-3.5 w-3.5" />
            Document Checklist
          </button>
        </div>
      </PageHeader>

      <section className="py-10 sm:py-14 bg-[#F8FAFC] min-h-[60vh]">
        <div className="mx-auto max-w-[1260px] px-5 sm:px-8">
          {viewMode === 'documents' ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#C69A55]/40 bg-[#F7F4ED] px-5 py-3.5 text-xs text-[#475467]">
                <strong className="text-[#102B46]">Tailored to your Business Profile:</strong>{' '}
                {profile.company.originCountry} parent •{' '}
                {profile.selectedBusinessModels.join(', ')} •{' '}
                {profile.legalCompliance.entityPreference}
              </div>
              <DocumentChecklistWidget />
            </div>
          ) : (
            <FullAssessmentWizard initialSection={initialSection} />
          )}
        </div>
      </section>
    </div>
  );
};
