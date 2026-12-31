import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Factory,
  Globe2,
  Lock,
  MapPin,
  Plus,
  ShieldCheck,
  Ship,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { BusinessObjectiveId, SalesChannel } from '../../types/assessment';
import {
  BUSINESS_MODEL_OPTIONS,
  BUSINESS_OBJECTIVE_OPTIONS,
  INDUSTRY_PROFILES,
} from '../../data/intelligenceData';
import { INDIAN_STATES_DATA } from '../../data/indianStatesData';
import {
  applyIndustryDefaults,
  createProductEntryFromIndustry,
} from '../../services/assessmentService';
import { useBusinessProfile } from '../../context/BusinessProfileContext';
import { SearchableCountrySelect } from './SearchableCountrySelect';
import { AssessmentReportView } from '../intelligence/AssessmentReportView';
import { Button } from '../common/Button';

interface WizardSection {
  id: string;
  code: string;
  label: string;
  shortTitle: string;
}

const ALL_SECTIONS: WizardSection[] = [
  { id: 'company', code: 'A', label: 'Company Profile', shortTitle: 'Company' },
  { id: 'objectives', code: 'B', label: 'Objectives & Mode', shortTitle: 'Objectives' },
  { id: 'products', code: 'C–D', label: 'Products & Models', shortTitle: 'Products' },
  { id: 'financials', code: 'E', label: 'Financials & Capital', shortTitle: 'Financials' },
  { id: 'operations', code: 'F', label: 'Manufacturing & Ops', shortTitle: 'Operations' },
  { id: 'location', code: 'G', label: 'Location Preferences', shortTitle: 'Location' },
  { id: 'trade', code: 'H', label: 'Import & Export', shortTitle: 'Trade' },
  { id: 'legal', code: 'I', label: 'Legal & Regulatory', shortTitle: 'Regulatory' },
  { id: 'report', code: '★', label: 'AI Feasibility Report', shortTitle: 'Report' },
];

interface FullAssessmentWizardProps {
  initialSection?: string;
}

export const FullAssessmentWizard: React.FC<FullAssessmentWizardProps> = ({
  initialSection = 'company',
}) => {
  const navigate = useNavigate();
  const {
    profile,
    lastSavedAt,
    updateProfile,
    markSectionCompleted,
    saveVersionSnapshot,
  } = useBusinessProfile();

  const [activeId, setActiveId] = useState<string>(initialSection);
  const [savedToast, setSavedToast] = useState<string | null>(null);
  const [newProductName, setNewProductName] = useState('');

  const isMfgSelected = useMemo(
    () =>
      profile.objectives.some((o) =>
        [
          'manufacture-in-india',
          'assembly-operations',
          'hybrid-strategy',
          'contract-manufacturing',
        ].includes(o)
      ),
    [profile.objectives]
  );

  const isImportSelected = useMemo(
    () =>
      profile.objectives.some((o) =>
        [
          'export-to-india',
          'hybrid-strategy',
          'distribution-dealership',
          'ecommerce-direct',
          'assembly-operations',
        ].includes(o)
      ),
    [profile.objectives]
  );

  const isExportSelected = useMemo(
    () =>
      profile.objectives.some((o) =>
        ['import-from-india', 'manufacture-in-india', 'hybrid-strategy'].includes(o)
      ),
    [profile.objectives]
  );

  const activeIdx = Math.max(
    0,
    ALL_SECTIONS.findIndex((s) => s.id === activeId)
  );
  const currentSection = ALL_SECTIONS[activeIdx];
  const progressPct = Math.round(((activeIdx + 1) / ALL_SECTIONS.length) * 100);

  const selectedIndustry =
    INDUSTRY_PROFILES.find((i) => i.id === profile.product.industryId) ||
    INDUSTRY_PROFILES[0];

  const notifySaved = (msg: string) => {
    setSavedToast(msg);
    window.setTimeout(() => setSavedToast(null), 2600);
  };

  const goTo = (sectionId: string) => {
    markSectionCompleted(activeId);
    setActiveId(sectionId);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  const handleSaveSnapshot = () => {
    saveVersionSnapshot(`Assessment v${profile.versions.length + 1} (${currentSection.label})`);
    notifySaved('Saved snapshot to your centralized Business Profile.');
  };

  const toggleObjective = (id: BusinessObjectiveId) => {
    updateProfile((prev) => {
      const exists = prev.objectives.includes(id);
      if (exists && prev.objectives.length === 1) return prev;
      const next = exists
        ? prev.objectives.filter((o) => o !== id)
        : [...prev.objectives, id];
      return {
        ...prev,
        objectives: next,
        operations: {
          ...prev.operations,
          needsManufacturingFacility:
            prev.operations.needsManufacturingFacility ||
            ['manufacture-in-india', 'assembly-operations', 'hybrid-strategy'].includes(id),
        },
      };
    });
  };

  const toggleModel = (label: string) => {
    updateProfile((prev) => {
      const exists = prev.selectedBusinessModels.includes(label);
      if (exists && prev.selectedBusinessModels.length === 1) return prev;
      return {
        ...prev,
        selectedBusinessModels: exists
          ? prev.selectedBusinessModels.filter((m) => m !== label)
          : [...prev.selectedBusinessModels, label],
      };
    });
  };

  const toggleState = (stateId: string) => {
    updateProfile((prev) => {
      const exists = prev.locationPreferences.preferredStates.includes(stateId);
      const next = exists
        ? prev.locationPreferences.preferredStates.filter((s) => s !== stateId)
        : [...prev.locationPreferences.preferredStates, stateId];
      return {
        ...prev,
        locationPreferences: {
          ...prev.locationPreferences,
          preferredStates: next,
          noPreferenceRecommendBest: next.length === 0,
        },
      };
    });
  };

  const toggleProductChannel = (prodId: string, channel: SalesChannel) => {
    updateProfile((prev) => ({
      ...prev,
      products: prev.products.map((p) => {
        if (p.id !== prodId) return p;
        const exists = p.channels.includes(channel);
        if (exists && p.channels.length === 1) return p;
        return {
          ...p,
          channels: exists
            ? p.channels.filter((c) => c !== channel)
            : [...p.channels, channel],
        };
      }),
    }));
  };

  const addProduct = () => {
    const trimmed = newProductName.trim();
    if (!trimmed) return;
    updateProfile((prev) => {
      const base = createProductEntryFromIndustry(prev.product.industryId);
      return {
        ...prev,
        products: [...prev.products, { ...base, name: trimmed, subcategory: trimmed }],
      };
    });
    setNewProductName('');
  };

  const inputCls =
    'w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#172536] focus:border-[#C69A55] focus:outline-none';
  const labelCls = 'block text-xs font-semibold text-[#102B46] mb-1.5';

  return (
    <div className="space-y-6">
      {/* Live Centralized Profile Banner */}
      <div className="rounded-2xl border border-[#C69A55]/45 bg-[#F7F4ED] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5 text-xs">
          <div className="inline-flex items-center gap-2 font-semibold text-[#102B46]">
            <CheckCircle2 className="h-4 w-4 text-[#027A48]" />
            <span>
              Centralized Business Profile Loaded — No Re-Entry Needed
            </span>
          </div>
          <p className="text-[#475467]">
            <strong>{profile.company.originCountry}</strong> •{' '}
            <strong>{selectedIndustry.name}</strong> •{' '}
            <strong>{profile.products.length}</strong> product
            {profile.products.length === 1 ? '' : 's'} •{' '}
            <strong>{profile.selectedBusinessModels.length}</strong> business model
            {profile.selectedBusinessModels.length === 1 ? '' : 's'}
            {profile.versions.length > 0 && ` • ${profile.versions.length} saved version(s)`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {lastSavedAt && (
            <span className="font-label-mono text-[10px] uppercase tracking-wider text-[#667085]">
              Auto-saved locally
            </span>
          )}
          <Button variant="secondary" size="sm" onClick={handleSaveSnapshot}>
            <BookmarkCheck className="h-3.5 w-3.5" />
            Save Version
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => goTo('report')}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D9B67A]" />
            View Full Report
          </Button>
        </div>
      </div>

      {savedToast && (
        <div className="rounded-lg border border-[#ABEFC6] bg-[#ECFDF3] px-4 py-2.5 text-xs font-semibold text-[#027A48]">
          {savedToast}
        </div>
      )}

      {/* Multi-Step Questionnaire Card */}
      <div className="rounded-2xl border border-[#E4E7EC] bg-white shadow-sm overflow-hidden">
        {/* Progress Header */}
        <div className="border-b border-[#E4E7EC] bg-[#FAFBFD] px-5 py-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-[#102B46]">
              Section {currentSection.code}: {currentSection.label}
            </span>
            <span className="font-label-mono text-[10.5px] font-semibold text-[#9E783B]">
              {progressPct}% Progress
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#E4E7EC] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#102B46] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ALL_SECTIONS.map((sec) => {
              const isCurrent = sec.id === activeId;
              const isDone = profile.completedSections.includes(sec.id);
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => goTo(sec.id)}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                    isCurrent
                      ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                      : isDone
                      ? 'border-[#027A48]/35 bg-[#ECFDF3] text-[#027A48]'
                      : 'border-[#E4E7EC] bg-white text-[#475467] hover:border-[#C69A55]'
                  }`}
                >
                  <span className="font-label-mono text-[9.5px] opacity-80">{sec.code}</span>
                  <span>{sec.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Section Body */}
        <div className="p-5 sm:p-8 space-y-6">
          {/* SECTION A — Company Profile */}
          {activeId === 'company' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                  Section A — Company Profile
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  Country of origin is automatically populated from your Overview
                  assessment. Add corporate details to tailor legal, FEMA, and advisory outputs.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <label className={labelCls}>Legal Company Name</label>
                  <input
                    className={inputCls}
                    value={profile.extendedCompany.legalCompanyName}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        company: { ...p.company, companyName: e.target.value },
                        extendedCompany: {
                          ...p.extendedCompany,
                          legalCompanyName: e.target.value,
                        },
                      }))
                    }
                    placeholder="e.g., Nippon Precision Holdings KK"
                  />
                </div>
                <div>
                  <label className={labelCls}>Parent Company Name (if different)</label>
                  <input
                    className={inputCls}
                    value={profile.extendedCompany.parentCompanyName}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        extendedCompany: {
                          ...p.extendedCompany,
                          parentCompanyName: e.target.value,
                        },
                      }))
                    }
                    placeholder="Parent group name"
                  />
                </div>
                <div>
                  <label className={labelCls}>Country of Incorporation *</label>
                  <SearchableCountrySelect
                    id="full-origin-country"
                    value={profile.company.originCountry}
                    onChange={(originCountry) =>
                      updateProfile((p) => ({
                        ...p,
                        company: { ...p.company, originCountry },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Year of Incorporation</label>
                  <input
                    className={inputCls}
                    value={profile.extendedCompany.yearOfIncorporation}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        extendedCompany: {
                          ...p.extendedCompany,
                          yearOfIncorporation: e.target.value,
                        },
                      }))
                    }
                    placeholder="e.g., 2012"
                  />
                </div>
                <div>
                  <label className={labelCls}>Company Website</label>
                  <input
                    className={inputCls}
                    value={profile.company.companyWebsite}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        company: { ...p.company, companyWebsite: e.target.value },
                      }))
                    }
                    placeholder="https://company.example"
                  />
                </div>
                <div>
                  <label className={labelCls}>Company Type</label>
                  <select
                    className={inputCls}
                    value={profile.company.companyType}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        company: { ...p.company, companyType: e.target.value as any },
                      }))
                    }
                  >
                    <option>Startup</option>
                    <option>SME</option>
                    <option>Mid-sized enterprise</option>
                    <option>Large enterprise</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Number of Employees</label>
                  <select
                    className={inputCls}
                    value={profile.extendedCompany.employeeCountRange}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        extendedCompany: {
                          ...p.extendedCompany,
                          employeeCountRange: e.target.value,
                        },
                      }))
                    }
                  >
                    <option>1–10</option>
                    <option>11–50</option>
                    <option>50–250</option>
                    <option>250–1,000</option>
                    <option>1,000+</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Annual Revenue Range</label>
                  <select
                    className={inputCls}
                    value={profile.company.annualRevenueRange}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        company: { ...p.company, annualRevenueRange: e.target.value },
                      }))
                    }
                  >
                    <option>Not disclosed yet</option>
                    <option>Under $1M</option>
                    <option>$1M – $10M</option>
                    <option>$10M – $50M</option>
                    <option>$50M – $250M</option>
                    <option>$250M+</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Existing Indian Presence</label>
                  <select
                    className={inputCls}
                    value={profile.company.existingIndiaPresence}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        company: { ...p.company, existingIndiaPresence: e.target.value },
                      }))
                    }
                  >
                    <option>None yet</option>
                    <option>Distributor / Sales Agent only</option>
                    <option>Liaison / Representative Office</option>
                    <option>Existing Subsidiary / JV</option>
                    <option>Contract Manufacturing Partner</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Ownership Structure</label>
                  <input
                    className={inputCls}
                    value={profile.extendedCompany.ownershipStructure}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        extendedCompany: {
                          ...p.extendedCompany,
                          ownershipStructure: e.target.value,
                        },
                      }))
                    }
                    placeholder="Private / PE-Backed / Listed"
                  />
                </div>
                <div>
                  <label className={labelCls}>Existing Countries of Operation</label>
                  <input
                    className={inputCls}
                    value={profile.company.operatingCountries}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        company: { ...p.company, operatingCountries: e.target.value },
                      }))
                    }
                    placeholder="e.g., Japan, Germany, Vietnam"
                  />
                </div>
                <div>
                  <label className={labelCls}>Reporting Currency</label>
                  <select
                    className={inputCls}
                    value={profile.company.reportingCurrency}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        company: { ...p.company, reportingCurrency: e.target.value as any },
                      }))
                    }
                  >
                    <option value="USD">USD ($)</option>
                    <option value="INR">INR (₹)</option>
                    <option value="JPY">JPY (¥)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                    <option value="SGD">SGD (S$)</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Ultimate Beneficial Ownership (UBO) &amp; Shareholding Notes (Optional)</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={profile.extendedCompany.uboSummary}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        extendedCompany: { ...p.extendedCompany, uboSummary: e.target.value },
                      }))
                    }
                    placeholder="Key shareholder countries / holding layers (for provisional LBC check)"
                  />
                </div>
                <div>
                  <label className={labelCls}>Existing Registration Details / Subsidiaries (Optional)</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={profile.extendedCompany.existingSubsidiaries}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        extendedCompany: {
                          ...p.extendedCompany,
                          existingSubsidiaries: e.target.value,
                        },
                      }))
                    }
                    placeholder="Registration number (optional) or overseas subsidiaries"
                  />
                </div>
              </div>
            </div>
          )}

          {/* SECTION B — Objectives & Entry Mode */}
          {activeId === 'objectives' && (
            <div className="space-y-5">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                  Section B — Business Objectives &amp; Entry Mode
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  Pre-populated from your Overview choices. Select multiple objectives —
                  downstream questions automatically adapt.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {BUSINESS_OBJECTIVE_OPTIONS.map((opt) => {
                  const selected = profile.objectives.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleObjective(opt.id)}
                      className={`flex flex-col rounded-xl border p-4 text-left transition ${
                        selected
                          ? 'border-[#102B46] bg-[#102B46] text-[#F7F4ED]'
                          : 'border-[#E4E7EC] bg-white text-[#172536] hover:border-[#C69A55]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold">{opt.title}</span>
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

          {/* SECTION C–D — Multiple Products & Multi-Select Business Models */}
          {activeId === 'products' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                  Sections C &amp; D — Industry, Multiple Products &amp; Business Models
                </h2>
                <p className="mt-1 text-sm text-[#667085]">
                  Inherited from your Overview profile. Edit or add multiple product lines
                  and combine multiple business models simultaneously.
                </p>
              </div>

              <div className="max-w-md">
                <label className={labelCls}>Primary Industry</label>
                <select
                  className={inputCls}
                  value={profile.product.industryId}
                  onChange={(e) =>
                    updateProfile((prev) => applyIndustryDefaults(prev, e.target.value))
                  }
                >
                  {INDUSTRY_PROFILES.map((ind) => (
                    <option key={ind.id} value={ind.id}>
                      {ind.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Multi-Select Business Models */}
              <div className="rounded-xl border border-[#E5DFD3] bg-[#FAF8F3] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-[#102B46]">
                    Selected Business Models (Multi-Select)
                  </div>
                  <span className="rounded-full bg-[#102B46] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#D9B67A]">
                    {profile.selectedBusinessModels.length} Active
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profile.selectedBusinessModels.map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1 rounded-full bg-[#102B46] px-3 py-1 text-[11px] font-semibold text-white"
                    >
                      {label}
                      {profile.selectedBusinessModels.length > 1 && (
                        <button
                          type="button"
                          onClick={() => toggleModel(label)}
                          aria-label={`Remove ${label}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      )}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
                  {BUSINESS_MODEL_OPTIONS.map((m) => {
                    const active = profile.selectedBusinessModels.includes(m.label);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => toggleModel(m.label)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs transition ${
                          active
                            ? 'border-[#102B46] bg-white font-semibold text-[#102B46] ring-1 ring-[#102B46]'
                            : 'border-[#E5DFD3] bg-white/75 text-[#475467] hover:border-[#C69A55]'
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Multi-Product Detailed Cards */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-bold text-[#102B46]">
                    Product Portfolio ({profile.products.length})
                  </h3>
                  <div className="flex gap-2">
                    <input
                      className="rounded-lg border border-[#D0D5DD] px-3 py-1.5 text-xs focus:border-[#C69A55] focus:outline-none"
                      value={newProductName}
                      onChange={(e) => setNewProductName(e.target.value)}
                      placeholder="Add another product name..."
                    />
                    <Button variant="secondary" size="sm" onClick={addProduct}>
                      <Plus className="h-3.5 w-3.5" />
                      Add
                    </Button>
                  </div>
                </div>

                {profile.products.map((prod, idx) => (
                  <div
                    key={prod.id}
                    className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#102B46]">
                        Product {idx + 1}: {prod.name}
                      </span>
                      {profile.products.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            updateProfile((prev) => ({
                              ...prev,
                              products: prev.products.filter((p) => p.id !== prod.id),
                            }))
                          }
                          className="text-xs text-[#B42318] inline-flex items-center gap-1 hover:underline"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 text-xs">
                      <div>
                        <label className={labelCls}>Product Name</label>
                        <input
                          className={inputCls}
                          value={prod.name}
                          onChange={(e) =>
                            updateProfile((prev) => ({
                              ...prev,
                              product:
                                idx === 0
                                  ? { ...prev.product, productName: e.target.value }
                                  : prev.product,
                              products: prev.products.map((p) =>
                                p.id === prod.id ? { ...p, name: e.target.value } : p
                              ),
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>HS Code (if known)</label>
                        <input
                          className={inputCls}
                          value={prod.hsCode}
                          placeholder={`Hint: ${selectedIndustry.hsChapterHint}`}
                          onChange={(e) =>
                            updateProfile((prev) => ({
                              ...prev,
                              product:
                                idx === 0
                                  ? {
                                      ...prev.product,
                                      hsCode: e.target.value,
                                      hsCodeUnknown: !e.target.value.trim(),
                                    }
                                  : prev.product,
                              products: prev.products.map((p) =>
                                p.id === prod.id ? { ...p, hsCode: e.target.value } : p
                              ),
                            }))
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Est. Unit Value (USD)</label>
                        <input
                          type="number"
                          className={inputCls}
                          value={prod.unitValueUsd}
                          onChange={(e) => {
                            const val = Math.max(1, Number(e.target.value) || 0);
                            updateProfile((prev) => ({
                              ...prev,
                              product:
                                idx === 0 ? { ...prev.product, sellingPriceUsd: val } : prev.product,
                              products: prev.products.map((p) =>
                                p.id === prod.id ? { ...p, unitValueUsd: val } : p
                              ),
                            }));
                          }}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>Expected Annual Demand (Units)</label>
                        <input
                          type="number"
                          className={inputCls}
                          value={prod.annualDemandUnits}
                          onChange={(e) => {
                            const val = Math.max(1, Number(e.target.value) || 0);
                            updateProfile((prev) => ({
                              ...prev,
                              product:
                                idx === 0
                                  ? { ...prev.product, expectedAnnualSalesUnits: val }
                                  : prev.product,
                              products: prev.products.map((p) =>
                                p.id === prod.id ? { ...p, annualDemandUnits: val } : p
                              ),
                            }));
                          }}
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-semibold text-[#475467]">Sales Channels:</span>
                      {(['B2B', 'B2C', 'B2G'] as SalesChannel[]).map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          onClick={() => toggleProductChannel(prod.id, ch)}
                          className={`rounded-full border px-2.5 py-0.5 font-semibold ${
                            prod.channels.includes(ch)
                              ? 'border-[#102B46] bg-[#102B46] text-white'
                              : 'border-[#D0D5DD] bg-white text-[#475467]'
                          }`}
                        >
                          {ch}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SECTION E — Financial & Investment Information */}
          {activeId === 'financials' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                    Section E — Financial &amp; Investment Information
                  </h2>
                  <p className="mt-1 text-sm text-[#667085]">
                    All edits immediately recalculate break-even, cash-flow, ROI, and state
                    setup costs.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 rounded-lg border border-[#E5DFD3] bg-[#F7F4ED] px-3 py-2 text-xs font-semibold text-[#102B46] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.extendedFinancials.isConfidential}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        extendedFinancials: {
                          ...p.extendedFinancials,
                          isConfidential: e.target.checked,
                        },
                      }))
                    }
                    className="accent-[#102B46]"
                  />
                  <Lock className="h-3.5 w-3.5 text-[#9E783B]" />
                  Mark financials confidential
                </label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className={labelCls}>Total Available Budget (USD)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.company.availableCapitalUsd || ''}
                    placeholder="Optional (e.g., 1000000)"
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        company: {
                          ...p.company,
                          availableCapitalUsd: Math.max(0, Number(e.target.value) || 0),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>India Land &amp; Building CAPEX ($)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.costs.indiaLandAndInfraUsd}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        costs: {
                          ...p.costs,
                          indiaLandAndInfraUsd: Math.max(0, Number(e.target.value) || 0),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Machinery &amp; Equipment CAPEX ($)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.costs.indiaMachineryUsd}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        costs: {
                          ...p.costs,
                          indiaMachineryUsd: Math.max(0, Number(e.target.value) || 0),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Annual Fixed OPEX ($)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.costs.indiaAnnualFixedOpexUsd}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        costs: {
                          ...p.costs,
                          indiaAnnualFixedOpexUsd: Math.max(10000, Number(e.target.value) || 10000),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Overseas Unit Cost ($)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.costs.unitManufacturingCostOverseasUsd}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        costs: {
                          ...p.costs,
                          unitManufacturingCostOverseasUsd: Math.max(1, Number(e.target.value) || 1),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>India Variable Cost / Unit ($)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.costs.indiaUnitVariableCostUsd}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        costs: {
                          ...p.costs,
                          indiaUnitVariableCostUsd: Math.max(1, Number(e.target.value) || 1),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Target Selling Price / Unit ($)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.product.sellingPriceUsd}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        product: {
                          ...p.product,
                          sellingPriceUsd: Math.max(1, Number(e.target.value) || 1),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Expected Annual Sales Units</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.product.expectedAnnualSalesUnits}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        product: {
                          ...p.product,
                          expectedAnnualSalesUnits: Math.max(1, Number(e.target.value) || 1),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Basic Customs Duty (%) — Prov.</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.costs.customsDutyPct}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        costs: { ...p.costs, customsDutyPct: Math.max(0, Number(e.target.value) || 0) },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>SWS (% of BCD) — Prov.</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.costs.swsPct}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        costs: { ...p.costs, swsPct: Math.max(0, Number(e.target.value) || 0) },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Marketing Budget ($/yr)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.extendedFinancials.marketingBudgetUsd}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        extendedFinancials: {
                          ...p.extendedFinancials,
                          marketingBudgetUsd: Math.max(0, Number(e.target.value) || 0),
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Target ROI (%) / Equity Share (%)</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={profile.financing.equitySharePct}
                    min={10}
                    max={100}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        financing: {
                          ...p.financing,
                          equitySharePct: Math.min(100, Math.max(10, Number(e.target.value) || 50)),
                        },
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          )}

          {/* SECTION F — Conditional Manufacturing & Operations */}
          {activeId === 'operations' && (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <Factory className="h-6 w-6 text-[#9E783B] shrink-0 mt-1" />
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                    Section F — Manufacturing &amp; Operational Requirements
                  </h2>
                  <p className="mt-1 text-sm text-[#667085]">
                    {isMfgSelected
                      ? 'Showing plant, land, utility & workforce fields based on your selected manufacturing/assembly objectives.'
                      : 'You selected asset-light objectives — manufacturing plant fields are optional unless you plan future localisation.'}
                  </p>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 rounded-lg border border-[#E5DFD3] bg-[#F7F4ED] px-3.5 py-2 text-xs font-semibold text-[#102B46] cursor-pointer">
                <input
                  type="checkbox"
                  checked={profile.operations.needsManufacturingFacility || isMfgSelected}
                  onChange={(e) =>
                    updateProfile((p) => ({
                      ...p,
                      operations: {
                        ...p.operations,
                        needsManufacturingFacility: e.target.checked,
                      },
                    }))
                  }
                  className="accent-[#102B46]"
                />
                Requires a manufacturing or assembly facility in India
              </label>

              {profile.operations.needsManufacturingFacility || isMfgSelected ? (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className={labelCls}>Required Land Area (sqm)</label>
                    <input
                      type="number"
                      className={inputCls}
                      value={profile.operations.landAreaSqm}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          operations: { ...p.operations, landAreaSqm: Number(e.target.value) || 0 },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Power Requirement (kW)</label>
                    <input
                      type="number"
                      className={inputCls}
                      value={profile.operations.powerRequirementKw}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          operations: {
                            ...p.operations,
                            powerRequirementKw: Number(e.target.value) || 0,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Skilled Workforce</label>
                    <input
                      type="number"
                      className={inputCls}
                      value={profile.operations.skilledWorkersCount}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          operations: {
                            ...p.operations,
                            skilledWorkersCount: Number(e.target.value) || 0,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Unskilled / Operator Workforce</label>
                    <input
                      type="number"
                      className={inputCls}
                      value={profile.operations.unskilledWorkersCount}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          operations: {
                            ...p.operations,
                            unskilledWorkersCount: Number(e.target.value) || 0,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Water Requirement (KLD)</label>
                    <input
                      type="number"
                      className={inputCls}
                      value={profile.operations.waterRequirementKld}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          operations: {
                            ...p.operations,
                            waterRequirementKld: Number(e.target.value) || 0,
                          },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelCls}>Warehouse Area (sqm)</label>
                    <input
                      type="number"
                      className={inputCls}
                      value={profile.operations.warehouseAreaSqm}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          operations: {
                            ...p.operations,
                            warehouseAreaSqm: Number(e.target.value) || 0,
                          },
                        }))
                      }
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Raw Material Sourcing Mix</label>
                    <select
                      className={inputCls}
                      value={profile.operations.rawMaterialSourcing}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          operations: {
                            ...p.operations,
                            rawMaterialSourcing: e.target.value as any,
                          },
                        }))
                      }
                    >
                      <option>Domestic</option>
                      <option>Imported</option>
                      <option>Mixed</option>
                    </select>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5 text-sm text-[#475467]">
                  Since your active plan is currently focused on non-manufacturing entry,
                  focus on <strong>Warehouse Area ({profile.operations.warehouseAreaSqm} sqm)</strong>{' '}
                  and skip heavy factory utility inputs. Check the box above anytime to add
                  plant specifications.
                </div>
              )}
            </div>
          )}

          {/* SECTION G — Location & Market Preferences */}
          {activeId === 'location' && (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="h-6 w-6 text-[#9E783B] shrink-0 mt-1" />
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                    Section G — Indian State &amp; Location Preferences
                  </h2>
                  <p className="mt-1 text-sm text-[#667085]">
                    Shortlist multiple preferred states (e.g., Bihar, Gujarat, Tamil Nadu)
                    or let the Location Intelligence Engine recommend the strongest fit.
                  </p>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 rounded-lg border border-[#E5DFD3] bg-[#F7F4ED] px-3.5 py-2 text-xs font-semibold text-[#102B46] cursor-pointer">
                <input
                  type="checkbox"
                  checked={profile.locationPreferences.noPreferenceRecommendBest}
                  onChange={(e) =>
                    updateProfile((p) => ({
                      ...p,
                      locationPreferences: {
                        ...p.locationPreferences,
                        noPreferenceRecommendBest: e.target.checked,
                        preferredStates: e.target.checked
                          ? []
                          : p.locationPreferences.preferredStates,
                      },
                    }))
                  }
                  className="accent-[#102B46]"
                />
                No location preference — recommend the best location for my business
              </label>

              <div className="flex flex-wrap gap-2">
                {INDIAN_STATES_DATA.map((st) => {
                  const selected = profile.locationPreferences.preferredStates.includes(st.id);
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => toggleState(st.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                        selected
                          ? 'border-[#102B46] bg-[#102B46] text-white'
                          : 'border-[#E4E7EC] bg-white text-[#344054] hover:border-[#C69A55]'
                      }`}
                    >
                      {selected && <Check className="h-3 w-3 text-[#D9B67A]" />}
                      <span>{st.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  { key: 'portProximityRequired' as const, label: 'Near Seaport' },
                  { key: 'airportProximityRequired' as const, label: 'Near International Airport' },
                  { key: 'supplierProximityRequired' as const, label: 'Near Supplier Clusters' },
                  { key: 'customerProximityRequired' as const, label: 'Near Key Customers' },
                ].map((item) => (
                  <label
                    key={item.key}
                    className="flex items-center gap-2 rounded-lg border border-[#E4E7EC] bg-[#FAFBFD] px-3.5 py-2.5 text-xs font-semibold text-[#102B46] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={profile.locationPreferences[item.key]}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          locationPreferences: {
                            ...p.locationPreferences,
                            [item.key]: e.target.checked,
                          },
                        }))
                      }
                      className="accent-[#102B46]"
                    />
                    {item.label}
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* SECTION H — Import & Export Details */}
          {activeId === 'trade' && (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <Ship className="h-6 w-6 text-[#9E783B] shrink-0 mt-1" />
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                    Section H — Import &amp; Export Requirements
                  </h2>
                  <p className="mt-1 text-sm text-[#667085]">
                    Tailored dynamically to your cross-border trade objectives.
                  </p>
                </div>
              </div>

              {isImportSelected && (
                <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#102B46]">
                    Inbound Import into India
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className={labelCls}>Country of Sourcing</label>
                      <input
                        className={inputCls}
                        value={profile.importExport.importSourcingCountry}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            importExport: {
                              ...p.importExport,
                              importSourcingCountry: e.target.value,
                            },
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Primary Freight Mode</label>
                      <select
                        className={inputCls}
                        value={profile.importExport.importFreightMode}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            importExport: {
                              ...p.importExport,
                              importFreightMode: e.target.value as any,
                            },
                          }))
                        }
                      >
                        <option>Sea</option>
                        <option>Air</option>
                        <option>Multimodal</option>
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Indian Distribution Plan</label>
                      <input
                        className={inputCls}
                        value={profile.importExport.importDistributionPlan}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            importExport: {
                              ...p.importExport,
                              importDistributionPlan: e.target.value,
                            },
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {isExportSelected && (
                <div className="rounded-xl border border-[#E5DFD3] bg-[#F7F4ED] p-5 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#102B46]">
                    Outbound Export from India
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label className={labelCls}>Target Export Markets</label>
                      <input
                        className={inputCls}
                        value={profile.importExport.exportTargetCountries}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            importExport: {
                              ...p.importExport,
                              exportTargetCountries: e.target.value,
                            },
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Port / Air-Cargo Preference</label>
                      <input
                        className={inputCls}
                        value={profile.importExport.exportPortPreference}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            importExport: {
                              ...p.importExport,
                              exportPortPreference: e.target.value,
                            },
                          }))
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>Export Incentive Reference</label>
                      <input
                        className={inputCls}
                        value={profile.importExport.exportIncentiveInterest}
                        onChange={(e) =>
                          updateProfile((p) => ({
                            ...p,
                            importExport: {
                              ...p.importExport,
                              exportIncentiveInterest: e.target.value,
                            },
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SECTION I — Legal, Regulatory & Compliance */}
          {activeId === 'legal' && (
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <ShieldCheck className="h-6 w-6 text-[#9E783B] shrink-0 mt-1" />
                <div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                    Section I — Legal, Regulatory &amp; Compliance Readiness
                  </h2>
                  <p className="mt-1 text-sm text-[#667085]">
                    Preliminary screening inputs only — confirm final legal, FEMA &amp; tax
                    obligations with qualified Indian professionals.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={labelCls}>Preferred Entity Structure</label>
                  <select
                    className={inputCls}
                    value={profile.legalCompliance.entityPreference}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        legalCompliance: {
                          ...p.legalCompliance,
                          entityPreference: e.target.value,
                        },
                      }))
                    }
                  >
                    <option>Wholly Owned Subsidiary (Private Limited)</option>
                    <option>Joint Venture (Private Limited)</option>
                    <option>Limited Liability Partnership (LLP)</option>
                    <option>Branch Office</option>
                    <option>Liaison Office</option>
                    <option>Project Office</option>
                    <option>No Entity Yet — Distributor / Importer Only</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Preliminary LBC Beneficial Ownership Check</label>
                  <select
                    className={inputCls}
                    value={profile.legalCompliance.lbcStatus}
                    onChange={(e) =>
                      updateProfile((p) => ({
                        ...p,
                        legalCompliance: {
                          ...p.legalCompliance,
                          lbcStatus: e.target.value as any,
                        },
                      }))
                    }
                  >
                    <option value="none">No direct/indirect LBC beneficial owner</option>
                    <option value="minority">Passive minority interest below 10%</option>
                    <option value="over10">≥ 10% beneficial ownership or control test may apply</option>
                    <option value="unsure">Unsure — multi-layer cap table requires review</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                {[
                  { key: 'gstRequired' as const, label: 'GST Registration' },
                  { key: 'iecRequired' as const, label: 'IEC Code' },
                  { key: 'bisRequired' as const, label: 'BIS Certification' },
                  { key: 'envClearanceNeeded' as const, label: 'Env. Clearances' },
                  { key: 'labourComplianceNeeded' as const, label: 'Labour Laws' },
                ].map((ck) => (
                  <label
                    key={ck.key}
                    className="flex items-center gap-2 rounded-lg border border-[#E4E7EC] bg-[#FAFBFD] px-3 py-2.5 text-xs font-semibold text-[#102B46] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={profile.legalCompliance[ck.key]}
                      onChange={(e) =>
                        updateProfile((p) => ({
                          ...p,
                          legalCompliance: {
                            ...p.legalCompliance,
                            [ck.key]: e.target.checked,
                          },
                        }))
                      }
                      className="accent-[#102B46]"
                    />
                    {ck.label}
                  </label>
                ))}
              </div>

              <div>
                <label className={labelCls}>IP Protection / Licences / Regulatory Notes</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={profile.legalCompliance.ipProtectionNotes}
                  onChange={(e) =>
                    updateProfile((p) => ({
                      ...p,
                      legalCompliance: {
                        ...p.legalCompliance,
                        ipProtectionNotes: e.target.value,
                      },
                    }))
                  }
                />
              </div>
            </div>
          )}

          {/* FINAL — FULL INTERACTIVE AI FEASIBILITY REPORT */}
          {activeId === 'report' && (
            <AssessmentReportView
              input={profile}
              isAdvancedOpen={true}
              onToggleAdvanced={() => {}}
              onUpdateInput={(patch) => updateProfile(patch)}
              onEditStep={(stepNum) =>
                goTo(stepNum === 1 ? 'company' : stepNum === 2 ? 'objectives' : 'products')
              }
              onStartJourneyWithAuth={(recommendedStrategy) => {
                saveVersionSnapshot('Feasibility Report Saved', recommendedStrategy);
                navigate('/dashboard');
              }}
              onFindProfessional={() =>
                navigate(
                  `/professionals?country=${encodeURIComponent(profile.company.originCountry)}`
                )
              }
            />
          )}

          {/* Footer Stepper Navigation */}
          {activeId !== 'report' && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E4E7EC] pt-5">
              <Button
                variant="secondary"
                disabled={activeIdx === 0}
                onClick={() => goTo(ALL_SECTIONS[Math.max(0, activeIdx - 1)].id)}
              >
                <ArrowLeft className="h-4 w-4" />
                Previous Section
              </Button>

              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    markSectionCompleted(activeId);
                    notifySaved('Progress auto-saved to your Business Profile.');
                  }}
                >
                  Save &amp; Resume Later
                </Button>
                <Button
                  variant="primary"
                  onClick={() => goTo(ALL_SECTIONS[Math.min(ALL_SECTIONS.length - 1, activeIdx + 1)].id)}
                >
                  {activeIdx === ALL_SECTIONS.length - 2
                    ? 'Generate AI Feasibility Report'
                    : `Next: ${ALL_SECTIONS[activeIdx + 1].shortTitle}`}
                  <ArrowRight className="h-4 w-4 text-[#D9B67A]" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tiny Footer Compliance Notice */}
      <div className="flex items-start gap-2 rounded-lg border border-[#E4E7EC] bg-white px-4 py-3 text-xs text-[#667085]">
        <Globe2 className="h-4 w-4 shrink-0 text-[#9E783B] mt-0.5" />
        <span>
          Prototype frontend using deterministic models and clearly labelled illustrative
          benchmarks — not live legal, customs, tax, or government-incentive data.
          Replace local storage adapter with authenticated Supabase Postgres + RLS for
          production security.
        </span>
      </div>
    </div>
  );
};
