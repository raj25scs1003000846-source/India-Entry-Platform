import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Compass,
  FileCheck2,
  FileText,
  Globe2,
  Landmark,
  Layers,
  MapPin,
  Scale,
  ShieldCheck,
  Users,
  BookOpen,
  HelpCircle,
  ClipboardCheck,
  Bell,
} from 'lucide-react';
import { HomeHero } from '../components/hero/HomeHero';
import { SectionHeader, ProvisionalBadge } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { CountryCard } from '../components/cards/CountryCard';
import { CityCard, CITY_IMAGES } from '../components/cards/CityCard';
import { ProfessionalCard } from '../components/cards/ProfessionalCard';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { Modal } from '../components/common/Modal';
import { QuickDiagnosticTabs } from '../components/diagnostics/QuickDiagnosticTabs';
import { MarketplaceModals } from '../components/marketplace/MarketplaceModals';
import {
  COUNTRIES,
  CITIES,
  SERVICES,
  WORKFLOW_STAGES,
  COMPETITIVE_DIFFERENTIATORS,
  HOME_FAQS,
  type CountryProfile,
  type CityDestination,
} from '../data/siteData';
import { SAMPLE_PROFESSIONALS, type SampleProfessional } from '../data/professionals';

const SERVICE_ICONS = {
  Building2,
  ShieldCheck,
  Scale,
  FileCheck2,
  Landmark,
  CalendarCheck,
  Calculator: Scale,
  Briefcase: Users,
};

const PLATFORM_PILLARS = [
  {
    icon: Compass,
    title: 'Structured India-Entry Info',
    desc: 'Clear, plain-English guides covering structures, FDI rules, and statutory timelines in one place.',
  },
  {
    icon: Layers,
    title: 'Guided Incorporation Flow',
    desc: 'Follow a transparent seven-stage journey from initial eligibility screening to COI, PAN, and TAN.',
  },
  {
    icon: ShieldCheck,
    title: 'FEMA & FDI Support',
    desc: 'Understand Entry Routes, LBC screening notes, Entity Master setup, FC-GPR, and FLA cycles.',
  },
  {
    icon: FileCheck2,
    title: 'Document Readiness Tools',
    desc: 'Prepare apostilled parent docs, KYC, and UBO declarations early to prevent costly filing rejections.',
  },
  {
    icon: Users,
    title: 'Independent Marketplace',
    desc: 'Connect directly with independent CAs and CSs — keeping professional accountability transparent.',
  },
];

const RESOURCE_HIGHLIGHTS = [
  {
    title: 'FDI & FEMA Guides',
    desc: 'NDI Rules, entry routes, LBC amendments, pricing guidelines & FIRMS reporting.',
    icon: ShieldCheck,
    to: '/resources?cat=FEMA',
  },
  {
    title: 'Company Incorporation Guides',
    desc: 'SPICe+ Part A/B, AGILE-PRO-S, DSC/DIN, and resident director explanations.',
    icon: Building2,
    to: '/resources?cat=Incorporation',
  },
  {
    title: 'Country-Specific Entry Guides',
    desc: 'Tailored briefing drafts for Japan, United States, Singapore, and Mauritius.',
    icon: Globe2,
    to: '/resources?cat=Country-Specific',
  },
  {
    title: 'Document Checklists',
    desc: 'Apostille, notarisation, board resolutions, UBO charts & FIRC attachment lists.',
    icon: ClipboardCheck,
    to: '/diagnostic?tab=documents',
  },
  {
    title: 'Regulatory Updates',
    desc: 'Structured framework reserving source authority, effective dates & review notes.',
    icon: Bell,
    to: '/resources?cat=FDI',
  },
  {
    title: 'Frequently Asked Questions',
    desc: 'Platform model, independent professional engagement & preview boundaries.',
    icon: HelpCircle,
    to: '/#faqs',
  },
];

interface HomePageProps {
  introVisible?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({ introVisible = false }) => {
  const [activeCountry, setActiveCountry] = useState<CountryProfile | null>(null);
  const [activeCity, setActiveCity] = useState<CityDestination | null>(null);
  const [profileTarget, setProfileTarget] = useState<SampleProfessional | null>(null);
  const [quoteTarget, setQuoteTarget] = useState<SampleProfessional | null>(null);

  return (
    <div className="w-full overflow-x-clip">
      {/* SECTION 1 — HERO (TAJ MAHAL) */}
      <HomeHero isPrimaryHeading={!introVisible} />

      {/* SECTION 2 — TRUST & PLATFORM INTRODUCTION */}
      <section id="platform-intro" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <SectionHeader
            eyebrow="Integrated Business-Entry Platform"
            title="A Smarter Way to Enter the Indian Market"
            description="Entering India involves multiple regulatory layers — FDI policy, Companies Act filings, apostilled foreign documents, AD bank remittances, and FEMA reporting. India Entry Platform brings structured clarity, guided workflows, and independent professional access into one calm workspace."
            align="center"
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PLATFORM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5 transition-colors hover:border-[#C69A55]/60 hover:bg-white"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#102B46] text-[#D9B67A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-[15.5px] font-bold text-[#102B46]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#667085]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3 — COUNTRIES WE SERVE */}
      <section id="countries" className="bg-[#F7F4ED] border-y border-[#E5DFD3]/80 py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <SectionHeader
              eyebrow="Priority Source Markets"
              title="Connecting Global Businesses to India"
              description="Focused India market entry guidance for companies expanding from Japan, the United States, Singapore, and Mauritius — tailored to cross-border investment, DTAA, and subsidiary compliance."
            />
            <ProvisionalBadge
              label="Country Notes Are Provisional Drafts"
              className="w-fit shrink-0"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COUNTRIES.map((country) => (
              <CountryCard
                key={country.id}
                country={country}
                onExplore={(c) => setActiveCountry(c)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4 — INDIA'S BUSINESS DESTINATIONS */}
      <section id="destinations" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <SectionHeader
              eyebrow="Configurable Destination Network"
              title="Explore India’s Best Business & Manufacturing Hubs"
              description="Compare five metropolitan hubs across industrial clusters, talent, and logistics. These represent proposed focus cities — use our feasibility diagnostic to evaluate state-wise manufacturing suitability."
            />
            <ProvisionalBadge
              label="Proposed Hubs — Expandable Directory"
              tone="navy"
              className="w-fit shrink-0"
            />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CITIES.map((city, idx) => (
              <CityCard
                key={city.id}
                city={city}
                featured={idx === 0}
                onExplore={(c) => setActiveCity(c)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — WHAT WE HELP YOU ACCOMPLISH (SERVICES) */}
      <section id="services-preview" className="bg-[#F2F4F7]/75 border-y border-[#E4E7EC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
            <SectionHeader
              eyebrow="Core Capabilities"
              title="Foreign Company Registration & India-Entry Capabilities"
              description="Clear separation between guided India-entry technology workflows and independent CA/CS execution for Wholly Owned Subsidiaries, FEMA compliance, banking, and tax."
            />
            <Button to="/services" variant="secondary" className="w-fit shrink-0" withArrow>
              Explore All Services
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 6).map((service) => {
              const Icon = SERVICE_ICONS[service.iconName];
              return (
                <article
                  key={service.id}
                  className="group flex h-full flex-col justify-between rounded-xl border border-[#E4E7EC] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C69A55]/70 hover:shadow-[0_12px_26px_rgba(16,43,70,0.07)]"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#102B46]/6 text-[#102B46] transition-colors group-hover:bg-[#102B46] group-hover:text-[#D9B67A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#102B46]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F2F4F7]">
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102B46] transition-colors group-hover:text-[#9E783B]"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6 — SEVEN-STAGE WORKFLOW */}
      <section id="journey" className="bg-[#0A1B2E] text-white py-20 lg:py-24 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 subtle-grid-pattern opacity-35" />
        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <SectionHeader
              eyebrow="End-to-End Blueprint"
              title="Your India-Entry Journey, Simplified"
              description="Seven connected stages guiding founders from initial eligibility checks and document readiness through SPICe+ incorporation, capital infusion, FC-GPR reporting, and ongoing compliance."
              theme="dark"
            />
            <Button to="/how-it-works" variant="gold" className="w-fit shrink-0" withArrow>
              Explore Detailed Workflow
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STAGES.map((stage) => (
              <div
                key={stage.number}
                className={`rounded-xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm flex flex-col justify-between transition hover:border-[#C69A55]/55 hover:bg-white/[0.07] ${
                  stage.number === 7 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C69A55]/20 text-xs font-bold text-[#E7C88D] border border-[#C69A55]/40">
                      0{stage.number}
                    </span>
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
                      {stage.phase.split('—')[0]}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[17px] font-bold text-white leading-snug">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#CBD5E1]">
                    {stage.summary}
                  </p>
                </div>

                {stage.statutoryNote && (
                  <div className="mt-4 rounded-md border border-[#C69A55]/30 bg-[#C69A55]/10 px-3 py-2 text-[11px] text-[#F3DFB8]">
                    {stage.statutoryNote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7 — INTERACTIVE DIAGNOSTIC TOOLS */}
      <section id="diagnostics" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <SectionHeader
            eyebrow="Interactive Pre-Entry Suite"
            title="Understand Your India-Entry Requirements Before You Begin"
            description="Test six practical planning tools right here using illustrative sample logic before committing professional fees or submitting documents."
            align="center"
            className="mb-10"
          />
          <QuickDiagnosticTabs />
        </div>
      </section>

      {/* SECTION 8 — PROFESSIONAL MARKETPLACE ("YAHA CA AAYEGA") */}
      <section id="marketplace" className="bg-[#F7F4ED] border-y border-[#E5DFD3] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <SectionHeader
              eyebrow="“Yaha CA Aayega” Marketplace"
              title="Meet the Professionals Who Make Your India Entry Possible."
              description="Connect with independent Chartered Accountants and Company Secretaries experienced in foreign investment, company incorporation, and FEMA compliance. Compare transparent scopes before you engage."
            />
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button to="/professionals" variant="primary" withArrow>
                Find a Professional
              </Button>
              <Button to="/join-professional" variant="secondary">
                Join as a CA / CS
              </Button>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-[#C69A55]/40 bg-white/80 px-4 py-3 text-xs text-[#7D5E29] flex items-center gap-2">
            <FileText className="h-4 w-4 shrink-0 text-[#9E783B]" />
            <span>
              <strong>Preview Notice:</strong> All profiles displayed below are clearly
              labelled sample listings using mock data — no fabricated CA/CS membership
              numbers, ratings, or verified endorsements are presented.
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SAMPLE_PROFESSIONALS.slice(0, 3).map((prof) => (
              <ProfessionalCard
                key={prof.id}
                professional={prof}
                onViewProfile={(p) => setProfileTarget(p)}
                onRequestQuote={(p) => setQuoteTarget(p)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9 — WHY CHOOSE US */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <SectionHeader
                eyebrow="Platform Differentiation"
                title="A More Transparent Way to Enter India"
                description="Most existing options bundle advisory, filing, and administrative fees inside closed agency packages. India Entry Platform separates structured technology workflows from independent professional execution."
              />
              <div className="mt-6">
                <Button to="/about" variant="secondary" withArrow>
                  Read Our Platform Model
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMPETITIVE_DIFFERENTIATORS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#9E783B]" />
                  <h3 className="mt-3 font-display text-[15.5px] font-bold text-[#102B46]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#667085]">
                    {item.description}
                  </p>
                </div>
              ))}
              <div className="sm:col-span-2 rounded-xl border border-[#C69A55]/40 bg-[#F7F4ED] p-5 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-[#9E783B] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display text-[15.5px] font-bold text-[#102B46]">
                    Centralised Project Records
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#475467]">
                    Designed to keep incorporation certificates, FIRC copies, valuation
                    reports, FC-GPR acknowledgements, and annual filings organised for
                    future funding rounds, audits, or exits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10 — KNOWLEDGE & RESOURCES */}
      <section className="bg-[#F2F4F7]/75 border-t border-[#E4E7EC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
            <SectionHeader
              eyebrow="Structured Knowledge Base"
              title="India Business Knowledge Centre"
              description="Explore curated working drafts across FEMA, FDI, incorporation, foreign investor KYC, and country-specific planning — designed for centralised review tracking."
            />
            <Button to="/resources" variant="secondary" className="w-fit shrink-0" withArrow>
              View All Resources
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RESOURCE_HIGHLIGHTS.map((res) => {
              const Icon = res.icon;
              return (
                <Link
                  key={res.title}
                  to={res.to}
                  className="group rounded-xl border border-[#E4E7EC] bg-white p-6 transition-all hover:border-[#C69A55]/70 hover:shadow-md flex flex-col justify-between"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F4ED] text-[#9E783B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-[17px] font-bold text-[#102B46] group-hover:text-[#9E783B] transition-colors">
                      {res.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                      {res.desc}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#102B46]">
                    <BookOpen className="h-3.5 w-3.5 text-[#9E783B]" />
                    <span>Open guide category →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRIORITY SEO TOPICS & INTERNAL LINKING HUB */}
      <section className="bg-[#F7F4ED] border-t border-[#E5DFD3]/80 py-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-7">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#9E783B]">
                Quick Entry Pathways
              </span>
              <h2 className="mt-1.5 font-display text-2xl sm:text-[28px] font-bold text-[#102B46]">
                Popular India Market Entry &amp; Compliance Topics
              </h2>
            </div>
            <p className="text-sm text-[#475467] max-w-md">
              Jump directly to high-intent tools, cost comparisons, and regulatory workflows for foreign companies.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Foreign Company Registration in India',
                desc: 'Wholly Owned Subsidiary (Pvt Ltd), Joint Venture, Branch & Liaison Office setup.',
                to: '/services#company-incorporation',
              },
              {
                title: 'India vs China Manufacturing Costs',
                desc: 'Compare factory labour, landed cost, tariff exposure, and state incentives.',
                to: '/diagnostic',
              },
              {
                title: 'How to Enter the Indian Market',
                desc: 'Seven-stage guide from FDI eligibility checks to SPICe+ and FC-GPR filing.',
                to: '/how-it-works',
              },
              {
                title: 'Best Indian States for Manufacturing',
                desc: 'Evaluate Maharashtra, Gujarat, Tamil Nadu, Karnataka, and Telangana clusters.',
                to: '/diagnostic',
              },
              {
                title: 'Indian CA, CS & FEMA Consultants',
                desc: 'Connect with independent professionals for RBI FIRMS, GST, and annual ROC compliance.',
                to: '/professionals',
              },
              {
                title: 'FDI Regulations & Import Export Code (IEC)',
                desc: 'Explore automatic vs approval routes, customs duties, and country guides.',
                to: '/resources',
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-xl border border-[#E5DFD3] bg-white p-4 transition hover:border-[#C69A55] hover:shadow-xs"
              >
                <h3 className="font-display text-[14.5px] font-bold text-[#102B46] group-hover:text-[#9E783B] transition-colors">
                  {item.title} →
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#667085]">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS ANCHOR */}
      <section id="faqs" className="bg-white py-20">
        <div className="mx-auto max-w-[920px] px-5 sm:px-8">
          <SectionHeader
            eyebrow="Clarity & Boundaries"
            title="Frequently Asked Questions"
            align="center"
            className="mb-10"
          />
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </section>

      {/* SECTION 11 — FINAL CTA */}
      <section className="bg-[#102B46] py-20 text-white relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(198,154,85,0.2) 0%, transparent 50%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1000px] px-5 sm:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D9B67A]">
            Begin With Clarity
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em]">
            Ready to Explore Business Opportunities in India?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15.5px] leading-relaxed text-[#CBD5E1]">
            Start with an eligibility assessment and understand what your company needs
            before taking the next step.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Button to="/diagnostic" variant="gold" size="lg" withArrow>
              Start Your India Journey
            </Button>
            <Button to="/professionals" variant="outlineLight" size="lg">
              Talk to a Professional
            </Button>
          </div>
        </div>
      </section>

      {/* COUNTRY DETAIL MODAL */}
      <Modal
        open={Boolean(activeCountry)}
        onClose={() => setActiveCountry(null)}
        title={activeCountry ? `${activeCountry.flag} ${activeCountry.name} → India Entry Guide` : ''}
        subtitle={activeCountry?.tagline}
      >
        {activeCountry && (
          <div className="space-y-4 text-sm">
            <ProvisionalBadge label={activeCountry.governance.status} />
            <p className="text-[#475467] leading-relaxed">{activeCountry.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-[#E4E7EC] p-3.5">
                <div className="font-semibold text-[#102B46]">Common Structure</div>
                <p className="mt-1 text-[#475467]">{activeCountry.commonStructure}</p>
              </div>
              <div className="rounded-lg border border-[#E4E7EC] p-3.5">
                <div className="font-semibold text-[#102B46]">Indicative Timeline</div>
                <p className="mt-1 text-[#475467]">{activeCountry.typicalTimeline}</p>
              </div>
            </div>
            <div className="rounded-lg border border-[#E5DFD3] bg-[#F7F4ED] p-4 space-y-2 text-xs">
              <div>
                <strong className="text-[#102B46]">DTAA Consideration:</strong>{' '}
                <span className="text-[#344054]">{activeCountry.dtaaNote}</span>
              </div>
              <div>
                <strong className="text-[#102B46]">Apostille / Legalisation:</strong>{' '}
                <span className="text-[#344054]">{activeCountry.apostilleNote}</span>
              </div>
              <div>
                <strong className="text-[#102B46]">Language Support Note:</strong>{' '}
                <span className="text-[#344054]">{activeCountry.languageNote}</span>
              </div>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-[#102B46] mb-2">
                Key Planning Considerations
              </h4>
              <ul className="space-y-1.5 text-xs text-[#475467]">
                {activeCountry.keyConsiderations.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#9E783B] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] p-3 text-[11px] text-[#667085]">
              <strong>Knowledge Governance Metadata:</strong> Source:{' '}
              {activeCountry.governance.sourceAuthority} | Ref:{' '}
              {activeCountry.governance.reference} | Effective:{' '}
              {activeCountry.governance.effectiveDate} | Last Reviewed:{' '}
              {activeCountry.governance.lastReviewed}
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Button
                to={`/diagnostic?country=${encodeURIComponent(activeCountry.name)}`}
                variant="primary"
                withArrow
              >
                Start Diagnostic for {activeCountry.name}
              </Button>
              <Button to="/professionals" variant="secondary">
                View Country-Experienced Profiles
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* CITY DETAIL MODAL */}
      <Modal
        open={Boolean(activeCity)}
        onClose={() => setActiveCity(null)}
        title={activeCity ? `${activeCity.name}, ${activeCity.state}` : ''}
        subtitle={activeCity?.positioning}
      >
        {activeCity && (
          <div className="space-y-4 text-sm">
            <div className="overflow-hidden rounded-lg aspect-[16/9] bg-[#102B46]">
              <img
                src={CITY_IMAGES[activeCity.imageKey]}
                alt={`${activeCity.name} skyline`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-[#F7F4ED] border border-[#E5DFD3] px-2.5 py-1 text-[11px] font-semibold text-[#7D5E29]">
                <MapPin className="h-3 w-3" /> Proposed Business Destination (Not a Ranking)
              </span>
            </div>
            <p className="text-[#475467] leading-relaxed">{activeCity.description}</p>
            <div>
              <h4 className="font-display text-sm font-bold text-[#102B46] mb-2">
                Key Sectors
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {activeCity.sectors.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-[#F2F4F7] px-2.5 py-1 text-xs font-medium text-[#344054]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-[#102B46] mb-2">
                Ecosystem Highlights
              </h4>
              <ul className="space-y-1.5 text-xs text-[#475467]">
                {activeCity.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#9E783B] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <Button to="/diagnostic" variant="primary" withArrow>
                Plan Entry in {activeCity.name}
              </Button>
              <Button
                to={`/professionals?city=${encodeURIComponent(activeCity.name)}`}
                variant="secondary"
              >
                Explore Sample Professionals
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* MARKETPLACE MODALS */}
      <MarketplaceModals
        profileTarget={profileTarget}
        quoteTarget={quoteTarget}
        onCloseProfile={() => setProfileTarget(null)}
        onCloseQuote={() => setQuoteTarget(null)}
        onOpenQuoteFromProfile={(p) => setQuoteTarget(p)}
      />
    </div>
  );
};
