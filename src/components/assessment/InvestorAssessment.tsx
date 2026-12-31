import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Cpu,
  Factory,
  Globe2,
  Landmark,
  Layers,
  PackageSearch,
  Plus,
  RotateCcw,
  Search,
  Ship,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { AssessmentInput, BusinessObjectiveId } from '../../types/assessment';
import {
  BUSINESS_MODEL_OPTIONS,
  BUSINESS_OBJECTIVE_OPTIONS,
  INDUSTRY_PROFILES,
} from '../../data/intelligenceData';
import {
  applyIndustryDefaults,
  createProductEntryFromIndustry,
} from '../../services/assessmentService';
import { useBusinessProfile } from '../../context/BusinessProfileContext';
import { SearchableCountrySelect } from './SearchableCountrySelect';
import { AssessmentReportView } from '../intelligence/AssessmentReportView';
import { Button } from '../common/Button';

const OBJ_ICONS: Partial<Record<BusinessObjectiveId, React.ComponentType<{ className?: string }>>> = {
  'export-to-india': Ship,
  'import-from-india': PackageSearch,
  'manufacture-in-india': Factory,
  'invest-in-india': Landmark,
  'establish-subsidiary': Building2,
  'rd-centre': Cpu,
  'hybrid-strategy': Layers,
};

interface InvestorAssessmentProps {
  onStartJourneyWithAuth: (
    input: AssessmentInput,
    recommendedStrategy: 'import' | 'manufacture' | 'hybrid',
    recommendedHubs: string[],
    lastCompletedStep: number
  ) => void;
  onFindProfessional: () => void;
  onExploreIndustries?: () => void;
}

/**
 * Frictionless 3-step zero-PII Overview screening experience synced live
 * with the Centralized Business Profile (so Continue Business Assessment
 * automatically inherits every selection — zero duplicate data entry!).
 *
 * Step 3 supports MULTI-SELECT business models & multiple product entries.
 */
export const InvestorAssessment: React.FC<InvestorAssessmentProps> = ({
  onStartJourneyWithAuth,
  onFindProfessional,
  onExploreIndustries,
}) => {
  const { profile: input, updateProfile, resetProfile } = useBusinessProfile();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [industryQuery, setIndustryQuery] = useState('');
  const [newProductText, setNewProductText] = useState('');
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const overviewObjectives = BUSINESS_OBJECTIVE_OPTIONS.slice(0, 7);

  const filteredIndustries = useMemo(() => {
    const q = industryQuery.trim().toLowerCase();
    if (!q) return INDUSTRY_PROFILES;
    return INDUSTRY_PROFILES.filter(
      (i) =>
        i.name.toLowerCase().includes(q) ||
        i.productSuggestions.some((ps) => ps.toLowerCase().includes(q))
    );
  }, [industryQuery]);

  const selectedIndustry =
    INDUSTRY_PROFILES.find((p) => p.id === input.product.industryId) ||
    INDUSTRY_PROFILES[0];

  const handleToggleObjective = (id: BusinessObjectiveId) => {
    updateProfile((prev) => {
      const exists = prev.objectives.includes(id);
      if (exists && prev.objectives.length === 1) return prev;
      return {
        ...prev,
        objectives: exists
          ? prev.objectives.filter((o) => o !== id)
          : [...prev.objectives, id],
      };
    });
  };

  const handleSelectIndustry = (industryId: string) => {
    updateProfile((prev) => applyIndustryDefaults(prev, industryId));
  };

  const handleToggleBusinessModel = (modelLabel: string) => {
    updateProfile((prev) => {
      const exists = prev.selectedBusinessModels.includes(modelLabel);
      if (exists && prev.selectedBusinessModels.length === 1) return prev;
      return {
        ...prev,
        selectedBusinessModels: exists
          ? prev.selectedBusinessModels.filter((m) => m !== modelLabel)
          : [...prev.selectedBusinessModels, modelLabel],
      };
    });
  };

  const handleAddProduct = (customName?: string) => {
    const trimmed = (customName ?? newProductText).trim();
    if (!trimmed) return;
    updateProfile((prev) => {
      if (prev.products.some((p) => p.name.toLowerCase() === trimmed.toLowerCase())) {
        return prev;
      }
      const base = createProductEntryFromIndustry(prev.product.industryId);
      const nextProducts = [...prev.products, { ...base, name: trimmed, subcategory: trimmed }];
      return {
        ...prev,
        products: nextProducts,
        product: { ...prev.product, productName: prev.product.productName || trimmed },
      };
    });
    if (customName === undefined) setNewProductText('');
  };

  const handleRemoveProduct = (id: string) => {
    updateProfile((prev) => {
      if (prev.products.length <= 1) return prev;
      const nextProducts = prev.products.filter((p) => p.id !== id);
      return {
        ...prev,
        products: nextProducts,
        product: { ...prev.product, productName: nextProducts[0].name },
      };
    });
  };

  const handleReset = () => {
    resetProfile();
    setIndustryQuery('');
    setNewProductText('');
    setIsAdvancedOpen(false);
    setStep(1);
  };

  return (
    <section
      id="business-assessment"
      aria-labelledby="business-assessment-heading"
      className="relative mx-auto w-full max-w-[1340px] px-5 pt-7 pb-14 sm:px-8 sm:pt-10 sm:pb-16 lg:px-12"
    >
      {/* Minimal Conversion-Focused Hero Header */}
      <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl space-y-2.5">
          <div className="inline-flex items-center gap-2.5">
            <span className="h-[1px] w-7 bg-[#C69A55]" aria-hidden="true" />
            <span className="font-label-mono text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#9E783B]">
              No Sign-Up • Saved Automatically to Your Business Profile
            </span>
          </div>
          <h2
            id="business-assessment-heading"
            className="font-editorial text-[34px] sm:text-[44px] lg:text-[50px] font-medium leading-[1.06] tracking-[0.01em] text-[#102B46]"
          >
            India Market Entry Assessment &amp; Business Feasibility Study
          </h2>
          <p className="text-[14.5px] sm:text-[15.5px] leading-[1.62] text-[#4A5568] max-w-2xl">
            Evaluate foreign company registration, India vs China manufacturing costs,
            best Indian states for manufacturing, FDI regulations, import-export duties
            (IEC), and ROI before expanding into India.
          </p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 pt-1 text-[11.5px] font-medium text-[#244D73]">
            {[
              'Foreign Company Registration',
              'Wholly Owned Subsidiary Setup',
              'India vs China Manufacturing',
              'FDI & FEMA Compliance',
              'Import Export Code (IEC)',
              'Indian CA & CS Marketplace',
            ].map((topic) => (
              <span
                key={topic}
                className="rounded-md border border-[#C69A55]/35 bg-white/85 px-2.5 py-0.5 text-[#102B46]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {step !== 4 && (
            <Button variant="gold" size="sm" onClick={() => setStep(4)}>
              <Sparkles className="h-3.5 w-3.5" />
              <span>Start Free Business Assessment</span>
            </Button>
          )}
          {onExploreIndustries && (
            <Button variant="secondary" size="sm" onClick={onExploreIndustries}>
              Explore Indian Industries
            </Button>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#102B46]/20 bg-white px-3 py-2 text-xs font-medium text-[#475467] transition hover:border-[#102B46] hover:text-[#102B46]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Assessment / Preliminary Report Surface */}
      <div className="overflow-hidden rounded-2xl border border-[#102B46]/15 bg-white shadow-[0_12px_40px_rgba(16,43,70,0.07)]">
        {/* Clean 3-Selection + Instant Report Stepper */}
        <div className="border-b border-[#E4E7EC] bg-[#FAF8F3] px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 1 as const, label: '1. Origin Country' },
                { id: 2 as const, label: '2. Business Objective' },
                { id: 3 as const, label: '3. Industry, Products & Models' },
                { id: 4 as const, label: 'Preliminary Report' },
              ].map((s) => {
                const isActive = step === s.id;
                const isDone = step > s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStep(s.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                      isActive
                        ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                        : isDone
                        ? 'border-[#C69A55]/45 bg-white text-[#102B46]'
                        : 'border-[#E4E7EC] bg-white text-[#466A9A] hover:border-[#102B46]/40'
                    }`}
                  >
                    {isDone && <Check className="h-3 w-3 text-[#027A48]" />}
                    <span>{s.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-label-mono text-[10px] uppercase tracking-[0.14em] text-[#667085]">
              {input.company.originCountry} • {selectedIndustry.name} •{' '}
              {input.selectedBusinessModels.length} model
              {input.selectedBusinessModels.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-8 space-y-6">
          {/* STEP 1 — Origin Country (Zero PII!) */}
          {step === 1 && (
            <div className="space-y-6 max-w-2xl">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9E783B]">
                  <Globe2 className="h-4 w-4" />
                  <span>Step 1 of 3</span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#102B46]">
                  Where is your business based?
                </h2>
                <p className="text-sm text-[#667085]">
                  Used solely to identify applicable trade agreements (such as India–Japan
                  CEPA), apostille guidance, and origin-country documentation.
                </p>
              </div>

              <div className="max-w-md">
                <SearchableCountrySelect
                  id="origin-country-select"
                  value={input.company.originCountry}
                  onChange={(originCountry) =>
                    updateProfile((prev) => ({
                      ...prev,
                      company: { ...prev.company, originCountry },
                      importExport: { ...prev.importExport, importSourcingCountry: originCountry },
                    }))
                  }
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {['Japan', 'United States', 'Singapore', 'United Kingdom', 'Germany', 'South Korea', 'UAE', 'Mauritius'].map(
                  (quick) => {
                    const label = quick === 'UAE' ? 'United Arab Emirates' : quick;
                    const active = input.company.originCountry === label;
                    return (
                      <button
                        key={quick}
                        type="button"
                        onClick={() =>
                          updateProfile((prev) => ({
                            ...prev,
                            company: { ...prev.company, originCountry: label },
                            importExport: { ...prev.importExport, importSourcingCountry: label },
                          }))
                        }
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                          active
                            ? 'border-[#102B46] bg-[#102B46] text-white'
                            : 'border-[#E4E7EC] bg-[#FAFBFD] text-[#475467] hover:border-[#C69A55]'
                        }`}
                      >
                        {quick}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          )}

          {/* STEP 2 — Business Objective (Multi-Select) */}
          {step === 2 && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="font-label-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9E783B]">
                  Step 2 of 3 • Multi-Select Enabled
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#102B46]">
                  What would you like to achieve in the Indian market?
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {overviewObjectives.map((opt) => {
                  const Icon = OBJ_ICONS[opt.id] || Layers;
                  const selected = input.objectives.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleToggleObjective(opt.id)}
                      aria-pressed={selected}
                      className={`flex h-full flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                        selected
                          ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                          : 'border-[#E4E7EC] bg-white text-[#172536] hover:border-[#C69A55]'
                      }`}
                    >
                      <div className="flex w-full items-start justify-between">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                            selected ? 'bg-[#C69A55]/25 text-[#E7C88D]' : 'bg-[#F7F4ED] text-[#102B46]'
                          }`}
                        >
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#C69A55] bg-[#C69A55] text-[#0A1B2E]'
                              : 'border-[#D0D5DD]'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                      <span className="mt-3 font-display text-[14.5px] font-bold leading-snug">
                        {opt.title}
                      </span>
                      <span
                        className={`mt-1 text-xs leading-relaxed ${
                          selected ? 'text-[#CBD5E1]' : 'text-[#667085]'
                        }`}
                      >
                        {opt.shortDesc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3 — Industry, Multiple Products & MULTI-SELECT Business Models */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <div className="font-label-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9E783B]">
                  Step 3 of 3 • Multi-Select Business Models &amp; Products
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[#102B46]">
                  Which industry, products &amp; business models fit your plan?
                </h2>
              </div>

              <div className="relative max-w-md">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
                <input
                  type="text"
                  value={industryQuery}
                  onChange={(e) => setIndustryQuery(e.target.value)}
                  placeholder="Search headphones, EV, PCB, pharma, SaaS..."
                  aria-label="Search industry or product"
                  className="w-full rounded-lg border border-[#D0D5DD] pl-9 pr-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {filteredIndustries.map((ind) => {
                  const active = ind.id === input.product.industryId;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => handleSelectIndustry(ind.id)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                          : 'border-[#E4E7EC] bg-white text-[#344054] hover:border-[#C69A55]'
                      }`}
                    >
                      {ind.name}
                    </button>
                  );
                })}
              </div>

              {/* MULTI-SELECT Business Models */}
              <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#102B46]">
                      Select One or More Business Models (Multi-Select)
                    </div>
                    <p className="text-[11px] text-[#667085]">
                      Combine multiple models simultaneously — e.g., Flagship B2B Unit +
                      Contract Manufacturing + D2C.
                    </p>
                  </div>
                  <span className="rounded-full bg-[#102B46] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#D9B67A]">
                    {input.selectedBusinessModels.length} selected
                  </span>
                </div>

                {/* Selected Chips (Removable) */}
                <div className="flex flex-wrap gap-1.5">
                  {input.selectedBusinessModels.map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#102B46] px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      <span>{label}</span>
                      {input.selectedBusinessModels.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleToggleBusinessModel(label)}
                          aria-label={`Remove ${label}`}
                          className="rounded-full hover:bg-white/20 p-0.5"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>

                {/* Selectable Multi-Select Cards */}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {BUSINESS_MODEL_OPTIONS.map((opt) => {
                    const active = input.selectedBusinessModels.includes(opt.label);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleToggleBusinessModel(opt.label)}
                        aria-pressed={active}
                        className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                          active
                            ? 'border-[#102B46] bg-white ring-1 ring-[#102B46] text-[#102B46]'
                            : 'border-[#E5DFD3] bg-white/75 text-[#344054] hover:border-[#C69A55]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1.5">
                          <span className="font-semibold leading-snug">{opt.label}</span>
                          {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#027A48]" />}
                        </div>
                        <div className="mt-1 text-[10px] text-[#667085] leading-snug">
                          {opt.category}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* MULTIPLE Products Entry */}
              <div className="rounded-xl border border-[#E4E7EC] bg-white p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[#102B46]">
                    Products / Product Lines ({input.products.length})
                  </div>
                  <span className="text-[11px] text-[#667085]">
                    HS Hint: <strong>{selectedIndustry.hsChapterHint}</strong> (optional —
                    verified later)
                  </span>
                </div>

                {/* Preset Quick-Add Suggestions */}
                <div className="flex flex-wrap gap-1.5">
                  {selectedIndustry.productSuggestions.map((sug) => {
                    const added = input.products.some(
                      (p) => p.name.toLowerCase() === sug.toLowerCase()
                    );
                    return (
                      <button
                        key={sug}
                        type="button"
                        onClick={() => handleAddProduct(sug)}
                        className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                          added
                            ? 'border-[#027A48]/40 bg-[#ECFDF3] text-[#027A48]'
                            : 'border-[#E4E7EC] bg-[#FAFBFD] text-[#475467] hover:border-[#C69A55]'
                        }`}
                      >
                        {added ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                        <span>{sug}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Product Chips */}
                <div className="flex flex-wrap gap-2">
                  {input.products.map((prod) => (
                    <div
                      key={prod.id}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#D0D5DD] bg-[#FAFBFD] px-3 py-1.5 text-xs font-medium text-[#102B46]"
                    >
                      <span>{prod.name}</span>
                      {input.products.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveProduct(prod.id)}
                          aria-label={`Delete ${prod.name}`}
                          className="text-[#98A2B3] hover:text-[#B42318]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Custom Product Input */}
                <div className="flex flex-wrap gap-2 max-w-lg">
                  <input
                    type="text"
                    value={newProductText}
                    onChange={(e) => setNewProductText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddProduct();
                      }
                    }}
                    placeholder={`Add another product (e.g., ${selectedIndustry.defaultProductName})`}
                    className="flex-1 min-w-[210px] rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                  />
                  <Button variant="secondary" size="sm" onClick={() => handleAddProduct()}>
                    <Plus className="h-3.5 w-3.5" />
                    Add Product
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4 — INSTANT PRELIMINARY BUSINESS REPORT */}
          {step === 4 && (
            <AssessmentReportView
              input={input}
              isAdvancedOpen={isAdvancedOpen}
              onToggleAdvanced={() => setIsAdvancedOpen((p) => !p)}
              onUpdateInput={(patch) => updateProfile(patch)}
              onEditStep={(target) => setStep(target as 1 | 2 | 3)}
              onStartJourneyWithAuth={(recommendedStrategy, recommendedHubs) =>
                onStartJourneyWithAuth(input, recommendedStrategy, recommendedHubs, 4)
              }
              onFindProfessional={onFindProfessional}
            />
          )}

          {/* Step Footer Controls */}
          {step < 4 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E7EC] pt-5">
              <Button
                variant="secondary"
                onClick={() => setStep((p) => Math.max(1, p - 1) as 1 | 2 | 3)}
                disabled={step === 1}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Previous</span>
              </Button>

              <Button
                variant="primary"
                onClick={() => setStep((p) => Math.min(4, p + 1) as 1 | 2 | 3 | 4)}
              >
                <span>
                  {step === 3
                    ? 'Generate Preliminary Assessment'
                    : 'Continue'}
                </span>
                <ArrowRight className="h-4 w-4 text-[#D9B67A]" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
