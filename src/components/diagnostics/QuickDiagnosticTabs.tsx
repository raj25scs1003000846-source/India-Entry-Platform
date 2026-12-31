import React, { useState } from 'react';
import {
  ShieldCheck,
  GitBranch,
  Building2,
  AlertCircle,
  Calculator,
  FileCheck2,
  ArrowRight,
  Info,
} from 'lucide-react';
import { DIAGNOSTIC_INVESTMENT_TIERS, DIAGNOSTIC_SECTORS } from '../../data/diagnostics';
import { ENTITY_COMPARISONS } from '../../data/siteData';
import { Button } from '../common/Button';
import { ProvisionalBadge } from '../common/SectionHeader';
import { DocumentChecklistWidget } from './DocumentChecklistWidget';

type ToolTab = 'fdi' | 'route' | 'structure' | 'lbc' | 'cost' | 'documents';

const TOOL_TABS: { id: ToolTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'fdi', label: 'FDI Eligibility', icon: ShieldCheck },
  { id: 'route', label: 'Automatic vs Govt', icon: GitBranch },
  { id: 'structure', label: 'Entity Comparison', icon: Building2 },
  { id: 'lbc', label: 'LBC Risk Check', icon: AlertCircle },
  { id: 'cost', label: 'Cost Estimator', icon: Calculator },
  { id: 'documents', label: 'Document Readiness', icon: FileCheck2 },
];

export const QuickDiagnosticTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ToolTab>('fdi');

  // FDI / Route shared sample state
  const [country, setCountry] = useState('Japan');
  const [sectorId, setSectorId] = useState('it-software');
  const [ownershipPct, setOwnershipPct] = useState('100');

  // LBC sample state
  const [lbcBeneficial, setLbcBeneficial] = useState<'none' | 'minority' | 'over10' | 'unsure'>('none');

  // Cost estimator sample state
  const [tierId, setTierId] = useState('50k-250k');
  const [includeBank, setIncludeBank] = useState(true);
  const [includeYear1, setIncludeYear1] = useState(false);

  const selectedSector =
    DIAGNOSTIC_SECTORS.find((s) => s.id === sectorId) || DIAGNOSTIC_SECTORS[0];
  const selectedTier =
    DIAGNOSTIC_INVESTMENT_TIERS.find((t) => t.id === tierId) || DIAGNOSTIC_INVESTMENT_TIERS[1];

  return (
    <div className="rounded-2xl border border-[#E4E7EC] bg-white shadow-[0_8px_32px_rgba(16,43,70,0.06)] overflow-hidden">
      {/* Tool Selector Bar */}
      <div className="border-b border-[#E4E7EC] bg-[#F8FAFC] px-3 py-3 sm:px-5 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max">
          {TOOL_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2.5 text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-[#102B46] text-white shadow-sm'
                    : 'bg-white text-[#475467] border border-[#E4E7EC] hover:border-[#C69A55]/70 hover:text-[#102B46]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${active ? 'text-[#D9B67A]' : 'text-[#9E783B]'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tool Body */}
      <div className="p-5 sm:p-8">
        {activeTab === 'fdi' && (
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#102B46]">
                  Preliminary FDI Eligibility Checker
                </h3>
                <ProvisionalBadge label="Sample Mock Logic" />
              </div>
              <p className="text-sm text-[#667085] leading-relaxed">
                Select your investor jurisdiction, sector, and target shareholding to
                preview an illustrative eligibility note prior to formal review.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                    Investor Country
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  >
                    <option>Japan</option>
                    <option>United States</option>
                    <option>Singapore</option>
                    <option>Mauritius</option>
                    <option>Other Jurisdiction</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                    Proposed Foreign Shareholding (%)
                  </label>
                  <select
                    value={ownershipPct}
                    onChange={(e) => setOwnershipPct(e.target.value)}
                    className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  >
                    <option value="100">100% (Wholly Owned Subsidiary)</option>
                    <option value="51-99">51% – 99% (Majority Foreign)</option>
                    <option value="26-50">26% – 50% (Joint Venture)</option>
                    <option value="under-26">Under 26% (Minority Stake)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                  Proposed Business Activity / Sector
                </label>
                <select
                  value={sectorId}
                  onChange={(e) => setSectorId(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  {DIAGNOSTIC_SECTORS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED] p-5 space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A672F]">
                Illustrative Preliminary Output
              </div>
              <div>
                <div className="text-xs text-[#667085]">Indicated Entry Route</div>
                <div className="mt-1 font-display text-lg font-bold text-[#102B46]">
                  {selectedSector.provisionalRoute}
                </div>
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#344054]">
                {selectedSector.note}
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-xs pt-1">
                <div className="rounded-lg bg-white border border-[#E5DFD3] p-3">
                  <div className="text-[#667085]">Jurisdiction</div>
                  <div className="mt-0.5 font-semibold text-[#102B46]">{country}</div>
                </div>
                <div className="rounded-lg bg-white border border-[#E5DFD3] p-3">
                  <div className="text-[#667085]">Default Structure</div>
                  <div className="mt-0.5 font-semibold text-[#102B46]">
                    {ownershipPct === '100' ? 'WOS (Pvt Ltd)' : 'Pvt Ltd JV / Equity'}
                  </div>
                </div>
              </div>
              <Button to="/diagnostic" variant="primary" size="sm" className="w-full" withArrow>
                Launch Full Guided Diagnostic
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'route' && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-6 space-y-3">
              <span className="inline-flex rounded-md bg-[#ECFDF3] border border-[#A6F4C5] px-2.5 py-1 text-[11px] font-semibold text-[#027A48]">
                Automatic Route
              </span>
              <h3 className="font-display text-lg font-bold text-[#102B46]">
                No Prior Government Approval
              </h3>
              <p className="text-sm text-[#475467] leading-relaxed">
                Covers the majority of commercial, IT/software, SaaS, consulting, and
                manufacturing activities. Investors remit capital via an AD Category-I
                bank and file post-investment reporting (Entity Master + FC-GPR) with RBI.
              </p>
              <ul className="space-y-1.5 text-xs text-[#344054] pt-2">
                <li>• Faster setup timeline (document-readiness dependent)</li>
                <li>• 60-day share allotment &amp; 30-day FC-GPR clock still apply</li>
                <li>• Still subject to LBC beneficial ownership screening</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED]/65 p-6 space-y-3">
              <span className="inline-flex rounded-md bg-[#FFF7ED] border border-[#FDE68A] px-2.5 py-1 text-[11px] font-semibold text-[#B45309]">
                Government Route
              </span>
              <h3 className="font-display text-lg font-bold text-[#102B46]">
                Prior Regulatory / Ministry Approval
              </h3>
              <p className="text-sm text-[#475467] leading-relaxed">
                Applies to restricted sectors, specific thresholds above automatic caps,
                certain brownfield investments, or sensitive beneficial-ownership scenarios
                under Land Border Country (LBC) policy.
              </p>
              <ul className="space-y-1.5 text-xs text-[#344054] pt-2">
                <li>• Requires formal application prior to capital issuance</li>
                <li>• Additional conditions or scrutiny may apply</li>
                <li>• Independent FEMA specialist review strongly recommended</li>
              </ul>
            </div>
            <div className="md:col-span-2 flex justify-end">
              <Button to="/diagnostic" variant="primary" size="sm" withArrow>
                Check Your Sector in Full Diagnostic
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'structure' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[#102B46]">
                Quick Structure Snapshot (5 Indian Entry Options)
              </h3>
              <Button to="/how-it-works#structures" variant="secondary" size="sm">
                Full Comparison Matrix <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ENTITY_COMPARISONS.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-xl border p-4 flex flex-col justify-between ${
                    item.isDefault
                      ? 'border-[#C69A55] bg-[#F7F4ED]'
                      : 'border-[#E4E7EC] bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-[#102B46]">
                        {item.shortName}
                      </span>
                      {item.isDefault && (
                        <span className="rounded bg-[#102B46] px-1.5 py-0.5 text-[9.5px] font-semibold uppercase text-[#D9B67A]">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-[#475467] leading-relaxed">
                      {item.recommendedFor}
                    </p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#E4E7EC] text-[11px] font-medium text-[#667085]">
                    Compliance: <strong className="text-[#102B46]">{item.complianceLoad}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'lbc' && (
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#102B46]">
                  LBC Beneficial Ownership Risk Screening
                </h3>
                <ProvisionalBadge label="Press Note 2 (2026) Reference — Pending Legal Sign-off" />
              </div>
              <p className="text-sm text-[#667085] leading-relaxed">
                Preview whether additional land-border country (LBC) beneficial-ownership
                or control tests may need professional review across your investor chain.
              </p>

              <div className="space-y-2.5 pt-1">
                {[
                  {
                    id: 'none' as const,
                    label: 'No direct or indirect owner / beneficial owner from a land-bordering country',
                  },
                  {
                    id: 'minority' as const,
                    label: 'Possible minority passive investor below 10% without control rights',
                  },
                  {
                    id: 'over10' as const,
                    label: 'Direct/indirect holding ≥ 10% or control rights involving an LBC entity/resident',
                  },
                  {
                    id: 'unsure' as const,
                    label: 'Multi-layer holding structure — full UBO chain not yet mapped',
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 rounded-lg border p-3.5 cursor-pointer transition text-sm ${
                      lbcBeneficial === opt.id
                        ? 'border-[#C69A55] bg-[#F7F4ED]'
                        : 'border-[#E4E7EC] bg-white hover:bg-[#FAFBFD]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="lbc-check"
                      checked={lbcBeneficial === opt.id}
                      onChange={() => setLbcBeneficial(opt.id)}
                      className="mt-1 accent-[#102B46]"
                    />
                    <span className="text-[#172536]">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#E4E7EC] bg-[#0A1B2E] p-6 text-white space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9B67A]">
                Preliminary Screening Flag
              </div>
              <div className="font-display text-xl font-bold">
                {lbcBeneficial === 'none'
                  ? 'Low Preliminary Flag (Standard UBO Declaration)'
                  : lbcBeneficial === 'minority'
                  ? 'Enhanced Reporting Review Suggested'
                  : 'Elevated Flag — Specialist FEMA Review Required'}
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#CBD5E1]">
                {lbcBeneficial === 'none'
                  ? 'Maintain a signed natural-person beneficial ownership declaration and ownership chart for AD bank and SPICe+ KYC.'
                  : lbcBeneficial === 'minority'
                  ? 'Reference notes cite May 2026 NDI amendment concepts where certain non-controlling interests may require extra reporting. Verify current rules with qualified counsel.'
                  : 'Do not commit capital until an independent FEMA specialist reviews the complete ownership chain, control tests, and latest DPIIT / NDI rules. Pakistan remains specially restricted.'}
              </p>
              <Button to="/professionals" variant="gold" size="sm" className="w-full" withArrow>
                Find a FEMA Specialist (Sample)
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'cost' && (
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#102B46]">
                  Illustrative India Entry Cost Estimator
                </h3>
                <ProvisionalBadge label="Non-Binding Estimate" />
              </div>
              <p className="text-sm text-[#667085]">
                Explore indicative scope tiers for budgeting discussions. Actual fees are
                quoted directly by independent CA/CS professionals plus statutory govt fees.
              </p>

              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1.5">
                  Planned Initial Capital / Investment Tier
                </label>
                <select
                  value={tierId}
                  onChange={(e) => setTierId(e.target.value)}
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  {DIAGNOSTIC_INVESTMENT_TIERS.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {tier.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2.5 pt-1 text-sm">
                <label className="flex items-center gap-3 rounded-lg border border-[#E4E7EC] p-3.5 cursor-pointer hover:bg-[#FAFBFD]">
                  <input
                    type="checkbox"
                    checked={includeBank}
                    onChange={(e) => setIncludeBank(e.target.checked)}
                    className="h-4 w-4 accent-[#102B46]"
                  />
                  <span>Include AD Bank Coordination &amp; First FC-GPR Pack</span>
                </label>
                <label className="flex items-center gap-3 rounded-lg border border-[#E4E7EC] p-3.5 cursor-pointer hover:bg-[#FAFBFD]">
                  <input
                    type="checkbox"
                    checked={includeYear1}
                    onChange={(e) => setIncludeYear1(e.target.checked)}
                    className="h-4 w-4 accent-[#102B46]"
                  />
                  <span>Include Year-1 Compliance Retainer Preview (ROC + FLA + Audit Prep)</span>
                </label>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED] p-6 space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A672F]">
                Illustrative Scope Range
              </div>
              <div className="font-display text-2xl font-bold text-[#102B46]">
                {selectedTier.indicativeCost}
              </div>
              <ul className="space-y-1.5 text-xs text-[#344054]">
                <li>• Indicative Setup Timeline: <strong>{selectedTier.timeline}</strong></li>
                <li>• Selected Track: Incorporation {includeBank ? '+ Banking & FC-GPR' : 'Only'}</li>
                <li>• Optional Year-1 Retainer: {includeYear1 ? 'Added as separate annual quote' : 'Not included'}</li>
                <li>• Excludes home-country apostille, stamp duty, &amp; resident director fees</li>
              </ul>
              <Button to="/professionals" variant="primary" size="sm" className="w-full" withArrow>
                Compare Independent Proposals
              </Button>
            </div>
          </div>
        )}

        {activeTab === 'documents' && <DocumentChecklistWidget />}

        {/* Universal Diagnostic Disclaimer */}
        <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] px-4 py-3 text-xs leading-relaxed text-[#475467]">
          <Info className="h-4 w-4 shrink-0 text-[#9E783B] mt-0.5" />
          <span>
            <strong>Important Notice:</strong> All interactive tools use clearly marked
            illustrative sample logic for planning readiness only. Results are not formal
            legal, tax, or FEMA advice and must be verified with qualified professionals
            against official RBI, DPIIT, and MCA notifications.
          </span>
        </div>
      </div>
    </div>
  );
};
