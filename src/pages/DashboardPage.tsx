import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Compass,
  FileCheck2,
  Landmark,
  LogOut,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Button } from '../components/common/Button';
import {
  CA_CS_ASSISTANCE_OPTIONS,
  INDUSTRY_PROFILES,
} from '../data/intelligenceData';
import { useBusinessProfile } from '../context/BusinessProfileContext';
import {
  calculateImportVsManufactureVsHybrid,
  formatMoney,
} from '../services/financialCalculationService';
import { evaluateIndianStates } from '../services/stateLocationService';

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { profile, authUser, syncFromAuthUser } = useBusinessProfile();

  const industry =
    INDUSTRY_PROFILES.find((p) => p.id === profile.product.industryId) ||
    INDUSTRY_PROFILES[0];

  const strategy = useMemo(() => calculateImportVsManufactureVsHybrid(profile), [profile]);
  const chosenScenario =
    strategy.recommendedId === 'import'
      ? strategy.importScenario
      : strategy.recommendedId === 'manufacture'
      ? strategy.manufactureScenario
      : strategy.hybridScenario;

  const stateRows = useMemo(
    () => evaluateIndianStates(profile, chosenScenario),
    [profile, chosenScenario]
  );

  const activeState =
    (profile.locationPreferences.selectedOverrideStateId
      ? stateRows.find((r) => r.state.id === profile.locationPreferences.selectedOverrideStateId)
      : null) || stateRows[0];

  const handleSignOut = () => {
    syncFromAuthUser(null);
    navigate('/');
  };

  const advisoryLabel =
    CA_CS_ASSISTANCE_OPTIONS.find((o) => o.id === profile.assistanceTopic)?.label ||
    'Independent advisory';

  const quickActions = [
    {
      title: 'Continue Business Assessment',
      desc: 'Pre-populated Sections A–I covering company, multi-models, financials, ops & trade.',
      to: '/diagnostic',
      icon: Compass,
    },
    {
      title: 'View AI Feasibility Summary',
      desc: 'Full report with state-wise comparison, country benchmarking, break-even & PDF export.',
      to: '/diagnostic?section=report',
      icon: Sparkles,
    },
    {
      title: 'Find a CA / CS Professional',
      desc: `Filtered matches for ${profile.company.originCountry} & ${advisoryLabel}.`,
      to: `/professionals?country=${encodeURIComponent(profile.company.originCountry)}`,
      icon: Users,
    },
    {
      title: 'Upload & Check Documents',
      desc: 'Checklist tailored to your objectives, entity preference & certifications.',
      to: '/diagnostic?tab=documents',
      icon: FileCheck2,
    },
    {
      title: 'Plan Investment Capital',
      desc: 'Edit CAPEX, working capital, OPEX, duty, SWS, loans & break-even assumptions.',
      to: '/diagnostic?section=financials',
      icon: Landmark,
    },
    {
      title: 'Explore Incorporation Options',
      desc: `Compare ${profile.legalCompliance.entityPreference} vs JV, LLP, Branch & Liaison.`,
      to: '/how-it-works#structures',
      icon: Building2,
    },
    {
      title: 'Track Company Establishment',
      desc: `Customized seven-stage roadmap anchored to ${activeState.state.name}.`,
      to: '/how-it-works',
      icon: ShieldCheck,
    },
    {
      title: 'Manage Ongoing Compliance',
      desc: 'INC-20A, ADT-1, annual ROC filings & 15 July FLA return checklist.',
      to: '/services#post-incorporation',
      icon: CalendarCheck,
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Centralized India Entry Execution Workspace"
        title={authUser ? `Welcome, ${authUser.fullName}` : 'Investor Execution Workspace'}
        description={
          authUser
            ? `Every module below shares your live Business Profile (${profile.company.originCountry} • ${industry.name}). Edit once — no re-entry anywhere.`
            : 'Your Overview selections are saved automatically in this Centralized Business Profile. Complete Sections A–I or explore execution tools below.'
        }
        breadcrumb="Dashboard"
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/diagnostic?section=report" variant="gold" withArrow>
            Open Full Feasibility Report
          </Button>
          <Button
            to={`/professionals?country=${encodeURIComponent(profile.company.originCountry)}`}
            variant="outlineLight"
          >
            Find a CA / CS Professional
          </Button>
          {authUser && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/20"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          )}
        </div>
      </PageHeader>

      <section className="py-12 sm:py-14 bg-[#F8FAFC] min-h-[60vh]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-8">
          {/* Live Centralized Business Profile Highlight */}
          <div className="rounded-2xl border border-[#C69A55]/45 bg-[#F7F4ED] p-6 sm:p-8 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="font-label-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#9E783B]">
                  Active Business Profile • ID: {profile.assessmentId}
                </span>
                <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-[#102B46]">
                  {profile.company.companyName || profile.extendedCompany.legalCompanyName || 'Your Enterprise'} —{' '}
                  {industry.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#475467]">
                  Origin: <strong>{profile.company.originCountry}</strong> •
                  Recommended Path:{' '}
                  <strong className="capitalize">{strategy.recommendedId}</strong> •
                  Capital:{' '}
                  <strong>
                    {profile.company.availableCapitalUsd > 0
                      ? formatMoney(
                          profile.company.availableCapitalUsd,
                          profile.company.reportingCurrency,
                          true
                        )
                      : 'Not disclosed yet'}
                  </strong>{' '}
                  • Advisory: <strong>{advisoryLabel}</strong>
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#102B46] px-3 py-1 text-xs font-semibold text-[#D9B67A]">
                  <MapPin className="h-3.5 w-3.5" />
                  {activeState.state.name}
                  {profile.locationPreferences.selectedOverrideStateId ? ' (Selected)' : ' (AI Fit)'}
                </span>
                <span className="rounded-full border border-[#C69A55]/45 bg-white px-3 py-1 text-xs font-semibold text-[#102B46]">
                  {profile.completedSections.length} / 8 Sections Saved
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              {profile.selectedBusinessModels.map((model) => (
                <span
                  key={model}
                  className="rounded-full border border-[#E5DFD3] bg-white px-3 py-1 font-medium text-[#102B46]"
                >
                  Model: {model}
                </span>
              ))}
              <span className="rounded-full border border-[#E5DFD3] bg-white px-3 py-1 font-medium text-[#475467]">
                {profile.products.length} Product{profile.products.length === 1 ? '' : 's'}:{' '}
                {profile.products.slice(0, 2).map((p) => p.name).join(', ')}
                {profile.products.length > 2 ? ` +${profile.products.length - 2}` : ''}
              </span>
              {profile.versions.length > 0 && (
                <span className="rounded-full border border-[#E5DFD3] bg-white px-3 py-1 font-medium text-[#027A48]">
                  {profile.versions.length} Saved Version{profile.versions.length === 1 ? '' : 's'}
                </span>
              )}
            </div>
          </div>

          {/* 8 Workspace Execution Cards */}
          <div>
            <h2 className="font-display text-lg font-bold text-[#102B46] mb-4">
              Your India Entry Execution Workspace
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickActions.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => navigate(item.to)}
                    className="group flex flex-col justify-between rounded-xl border border-[#E4E7EC] bg-white p-5 text-left transition hover:-translate-y-0.5 hover:border-[#C69A55] hover:shadow-md"
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#102B46]/6 text-[#102B46] group-hover:bg-[#102B46] group-hover:text-[#D9B67A] transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-display text-[15px] font-bold text-[#102B46]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#667085]">
                        {item.desc}
                      </p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#9E783B]">
                      <span>Open</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
