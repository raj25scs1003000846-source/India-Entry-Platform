export type IntroCityId =
  | 'mumbai'
  | 'delhi-ncr'
  | 'bengaluru'
  | 'hyderabad'
  | 'chennai';

export interface IntroCity {
  id: IntroCityId;
  orderLabel: string;
  name: string;
  region: string;
  tagline: string;
  description: string;
  landmarkLabel: string;
  architecturalNote: string;
  sectors: string[];
  /** Key matching CITY_IMAGES in CityCard.tsx */
  imageKey: 'mumbai' | 'delhi' | 'bengaluru' | 'hyderabad' | 'chennai';
  /** Ideal operating profile label shown on the unified landing page */
  idealFor: string;
  /** Manufacturing & commercial capability tags (illustrative) */
  capabilities: string[];
  /** Approximate pin position on the gold-mesh India map (%) */
  mapPin: { left: string; top: string };
  /** SVG 0-100 coordinates for non-overlapping label + hairline leader line */
  mapLabel: {
    pinX: number;
    pinY: number;
    labelX: number;
    labelY: number;
    align: 'left' | 'right';
    shortText: string;
  };
}

export interface IntroJourneyStage {
  number: string;
  index: number;
  title: string;
  shortTitle: string;
  description: string;
  activities: string[];
  ownerLabel: string;
}

export const INTRO_CITIES: IntroCity[] = [
  {
    id: 'mumbai',
    orderLabel: '01',
    name: 'MUMBAI',
    region: 'Maharashtra',
    tagline: 'Where global capital meets Indian opportunity.',
    description:
      'India’s primary financial gateway and preferred address for international corporate headquarters, commercial trading desks, and AD Category-I banking coordination.',
    landmarkLabel: 'Gateway of India',
    architecturalNote: '1924 • Indo-Saracenic Basalt Arch',
    sectors: ['Financial Services', 'Corporate HQ', 'Global Trading'],
    imageKey: 'mumbai',
    idealFor: 'Regional headquarters, treasury desks & AD Category-I banking access',
    capabilities: ['Corporate HQ & Treasury', 'BKC / Navi Mumbai Corridors', 'Maritime & Trade Desks'],
    mapPin: { left: '30.5%', top: '57.5%' },
    mapLabel: { pinX: 30.5, pinY: 57.5, labelX: 16.5, labelY: 56.5, align: 'right', shortText: 'MUMBAI' },
  },
  {
    id: 'delhi-ncr',
    orderLabel: '02',
    name: 'DELHI NCR',
    region: 'National Capital Region',
    tagline: 'Connecting businesses to India’s decision-makers.',
    description:
      'Encompassing New Delhi, Gurugram, and Noida — pairing proximity to central ministries and embassies with major enterprise campuses and manufacturing belts.',
    landmarkLabel: 'India Gate',
    architecturalNote: '1931 • Triumphal Sandstone Arch',
    sectors: ['Consulting & Policy', 'Enterprise Services', 'Manufacturing'],
    imageKey: 'delhi',
    idealFor: 'Policy-facing offices, northern supply chains & electronics manufacturing',
    capabilities: ['Ministry & Embassy Proximity', 'Gurugram Enterprise Hubs', 'Noida Industrial Belts'],
    mapPin: { left: '36.8%', top: '33.5%' },
    mapLabel: { pinX: 36.8, pinY: 33.5, labelX: 50.0, labelY: 32.5, align: 'left', shortText: 'DELHI NCR' },
  },
  {
    id: 'bengaluru',
    orderLabel: '03',
    name: 'BENGALURU',
    region: 'Karnataka',
    tagline: 'Where technology meets opportunity.',
    description:
      'India’s technology and product-engineering capital — home to global capability centres, SaaS ventures, and deep-tech R&D subsidiaries built by international founders.',
    landmarkLabel: 'Vidhana Soudha',
    architecturalNote: '1956 • Neo-Dravidian Granite Facade',
    sectors: ['IT & Software', 'SaaS & AI', 'R&D / GCC'],
    imageKey: 'bengaluru',
    idealFor: 'Software subsidiaries, deep-tech R&D centres & Global Capability Centres',
    capabilities: ['Product & AI Engineering', 'DPIIT Startup Ecosystem', 'Aerospace & Precision R&D'],
    mapPin: { left: '37.8%', top: '73.5%' },
    mapLabel: { pinX: 37.8, pinY: 73.5, labelX: 23.0, labelY: 75.5, align: 'right', shortText: 'BENGALURU' },
  },
  {
    id: 'hyderabad',
    orderLabel: '04',
    name: 'HYDERABAD',
    region: 'Telangana',
    tagline: 'A growing destination for innovation and enterprise.',
    description:
      'A rapidly expanding southern hub anchoring life-sciences parks, pharmaceutical R&D, biotech innovation, and large-scale enterprise technology operations.',
    landmarkLabel: 'Charminar',
    architecturalNote: '1591 • Four-Minaret Heritage Square',
    sectors: ['Life Sciences', 'Pharma & Biotech', 'Enterprise Tech'],
    imageKey: 'hyderabad',
    idealFor: 'Pharmaceutical R&D, biotech manufacturing & enterprise GCC campuses',
    capabilities: ['Genome Valley Biotech Parks', 'HITEC City Tech Corridors', 'Medical Devices & APIs'],
    mapPin: { left: '41.2%', top: '61.5%' },
    mapLabel: { pinX: 41.2, pinY: 61.5, labelX: 57.5, labelY: 58.0, align: 'left', shortText: 'HYDERABAD' },
  },
  {
    id: 'chennai',
    orderLabel: '05',
    name: 'CHENNAI',
    region: 'Tamil Nadu',
    tagline: 'A gateway to India’s industrial strength.',
    description:
      'A strategic coastal and port hub serving global automotive, precision engineering, electronics manufacturing, and established Japanese industrial corridors.',
    landmarkLabel: 'Chennai Central',
    architecturalNote: '1873 • Gothic-Revival Clock Terminal',
    sectors: ['Automotive', 'Industrial Mfg', 'Ports & Logistics'],
    imageKey: 'chennai',
    idealFor: 'Export-oriented plants, automotive suppliers & Japanese industrial corridors',
    capabilities: ['Auto & EV Manufacturing', 'Sriperumbudur / Oragadam Belt', 'Deep-Water Port Exports'],
    mapPin: { left: '45.0%', top: '73.0%' },
    mapLabel: { pinX: 45.0, pinY: 73.0, labelX: 61.5, labelY: 74.5, align: 'left', shortText: 'CHENNAI' },
  },
];

export const INTRO_STAGES: IntroJourneyStage[] = [
  {
    number: '01',
    index: 0,
    title: 'Discovery & Eligibility',
    shortTitle: 'Discovery & Eligibility',
    description:
      'Assess sector eligibility, automatic vs government entry route, LBC beneficial ownership flags, and preliminary setup timelines.',
    activities: ['FDI Route Screening', 'LBC Ownership Check', 'Cost & Timeline Preview'],
    ownerLabel: 'Platform Self-Serve',
  },
  {
    number: '02',
    index: 1,
    title: 'Structure & Planning',
    shortTitle: 'Structure & Planning',
    description:
      'Compare WOS (Private Limited), LLP, Branch, Liaison, and Project Office options along with resident-director and DTAA planning notes.',
    activities: ['5-Entity Comparison', '182-Day Director Note', 'Shareholding Plan'],
    ownerLabel: 'Platform + Advisory',
  },
  {
    number: '03',
    index: 2,
    title: 'Document Readiness',
    shortTitle: 'Document Readiness',
    description:
      'Organise foreign parent incorporation records, apostilles, director KYC, UBO declarations, and source-of-funds evidence early.',
    activities: ['Dynamic Checklist', 'Apostille Tracking', 'Readiness Score'],
    ownerLabel: 'Platform + Review',
  },
  {
    number: '04',
    index: 3,
    title: 'CA / CS Professional Marketplace',
    shortTitle: 'CA / CS Marketplace',
    description:
      'Connect with independent Chartered Accountants and Company Secretaries in the “Yaha CA Aayega” marketplace with transparent scopes.',
    activities: ['Compare Proposals', 'Language & Country Fit', 'Milestone Scope Lock'],
    ownerLabel: 'Independent Professionals',
  },
  {
    number: '05',
    index: 4,
    title: 'Company Incorporation',
    shortTitle: 'Incorporation',
    description:
      'Navigate name reservation, DSC/DIN, MoA/AoA drafting, and SPICe+ / AGILE-PRO-S filings to receive COI, PAN, and TAN.',
    activities: ['RUN / SPICe+ Part A', 'DSC & DIN Issuance', 'COI, PAN & TAN'],
    ownerLabel: 'Engaged CA / CS',
  },
  {
    number: '06',
    index: 5,
    title: 'Capital Infusion & FEMA',
    shortTitle: 'Capital & FEMA',
    description:
      'Coordinate corporate bank onboarding, inward remittance, FIRC collection, 60-day share allotment, Entity Master, and FC-GPR filing.',
    activities: ['AD Bank & FIRC', 'Valuation Certificate', '30-Day FC-GPR'],
    ownerLabel: 'Engaged CA / CS',
  },
  {
    number: '07',
    index: 6,
    title: 'Ongoing Compliance',
    shortTitle: 'Ongoing Compliance',
    description:
      'Track INC-20A commencement of business, statutory audits, annual ROC filings, GST/ITR, transfer pricing, and the 15 July FLA return.',
    activities: ['INC-20A & ADT-1', 'Annual ROC & GST', '15 July FLA Return'],
    ownerLabel: 'Platform + Retainer',
  },
];

export type OpportunityCategory =
  | 'Manufacturing'
  | 'Automotive & Mobility'
  | 'Electronics & Hardware'
  | 'Technology & R&D'
  | 'Life Sciences & Pharma'
  | 'Financial & Corporate'
  | 'Supply Chain & Trade';

export interface BusinessOpportunity {
  id: string;
  title: string;
  category: OpportunityCategory;
  entryType: string;
  summary: string;
  cityIds: IntroCityId[];
  routeNote: string;
  corridors: string[];
  keywords: string[];
}

export const OPPORTUNITY_CATEGORIES: OpportunityCategory[] = [
  'Manufacturing',
  'Automotive & Mobility',
  'Electronics & Hardware',
  'Technology & R&D',
  'Life Sciences & Pharma',
  'Financial & Corporate',
  'Supply Chain & Trade',
];

export const HERO_SEARCH_SUGGESTIONS: string[] = [
  'Automotive & EV',
  'Electronics / PCB',
  'SaaS & GCC',
  'Pharma & APIs',
  'Precision Mfg',
  'Corporate HQ',
];

export const BUSINESS_OPPORTUNITIES: BusinessOpportunity[] = [
  {
    id: 'opp-auto-ev',
    title: 'Automotive Components & EV Sub-Assemblies',
    category: 'Automotive & Mobility',
    entryType: 'Manufacturing WOS / JV',
    summary:
      'Powertrain parts, battery packs, wiring harnesses, and tier-1/tier-2 automotive supplier units serving domestic OEMs and export ports.',
    cityIds: ['chennai', 'delhi-ncr'],
    routeNote: 'Automatic Route (Provisional)',
    corridors: ['Japan', 'United States', 'Singapore'],
    keywords: ['auto', 'automotive', 'ev', 'electric vehicle', 'battery', 'wiring', 'oem', 'tier-1', 'bearings', 'oragadam'],
  },
  {
    id: 'opp-electronics-ems',
    title: 'Electronics Manufacturing Services (EMS) & PCB Assembly',
    category: 'Electronics & Hardware',
    entryType: 'Industrial Unit / Contract Plant',
    summary:
      'Surface-mount assembly, industrial controllers, consumer electronics enclosures, and precision testing labs aligned to export logistics.',
    cityIds: ['delhi-ncr', 'chennai', 'bengaluru'],
    routeNote: 'Automatic Route (Provisional)',
    corridors: ['Japan', 'Singapore', 'United States'],
    keywords: ['electronics', 'pcb', 'ems', 'semiconductor', 'hardware', 'noida', 'sensors', 'iot', 'assembly'],
  },
  {
    id: 'opp-precision-mfg',
    title: 'Precision Machining & Industrial Automation Equipment',
    category: 'Manufacturing',
    entryType: 'Wholly Owned Subsidiary (Pvt Ltd)',
    summary:
      'CNC components, robotics integration, factory automation systems, and tool-room subsidiaries for global B2B industrial supply chains.',
    cityIds: ['chennai', 'bengaluru', 'delhi-ncr'],
    routeNote: 'Automatic Route (Provisional)',
    corridors: ['Japan', 'United States'],
    keywords: ['precision', 'machining', 'cnc', 'robotics', 'automation', 'factory', 'industrial', 'manufacturing', 'tooling'],
  },
  {
    id: 'opp-saas-gcc',
    title: 'Global Capability Centres (GCC) & Enterprise SaaS',
    category: 'Technology & R&D',
    entryType: 'Captive Subsidiary / R&D Entity',
    summary:
      'Dedicated engineering, cloud architecture, cybersecurity, and AI product-development teams operating as Indian captive subsidiaries.',
    cityIds: ['bengaluru', 'hyderabad', 'delhi-ncr'],
    routeNote: 'Automatic Route (Provisional)',
    corridors: ['United States', 'Singapore', 'Japan'],
    keywords: ['saas', 'software', 'ai', 'gcc', 'r&d', 'cloud', 'it', 'engineering', 'startup', 'product', 'tech'],
  },
  {
    id: 'opp-pharma-api',
    title: 'Pharmaceutical Formulations, APIs & Biotech R&D',
    category: 'Life Sciences & Pharma',
    entryType: 'Greenfield WOS / R&D Lab',
    summary:
      'Contract research, biologics, active pharmaceutical ingredients (APIs), and regulatory-compliant clinical development centres.',
    cityIds: ['hyderabad', 'mumbai'],
    routeNote: 'Mixed (Greenfield / Brownfield Review)',
    corridors: ['United States', 'Mauritius', 'Singapore'],
    keywords: ['pharma', 'pharmaceutical', 'api', 'biotech', 'life sciences', 'genome valley', 'clinical', 'medical', 'formulation'],
  },
  {
    id: 'opp-med-devices',
    title: 'Diagnostic & Medical Device Manufacturing',
    category: 'Life Sciences & Pharma',
    entryType: 'Manufacturing WOS',
    summary:
      'Surgical instruments, imaging sub-assemblies, and diagnostic consumables requiring sector-specific quality and regulatory planning.',
    cityIds: ['hyderabad', 'chennai', 'bengaluru'],
    routeNote: 'Automatic Route (Verify Licensing)',
    corridors: ['Japan', 'United States', 'Singapore'],
    keywords: ['medical', 'devices', 'diagnostic', 'healthcare', 'surgical', 'imaging', 'medtech', 'manufacturing'],
  },
  {
    id: 'opp-corp-hq',
    title: 'Regional Headquarters, Treasury & Advisory Desks',
    category: 'Financial & Corporate',
    entryType: 'WOS / Holding-Aligned Subsidiary',
    summary:
      'India-level commercial coordination, B2B institutional sales, corporate governance, and AD Category-I banking management.',
    cityIds: ['mumbai', 'delhi-ncr'],
    routeNote: 'Automatic Route (Non-Regulated Services)',
    corridors: ['Singapore', 'Mauritius', 'Japan', 'United States'],
    keywords: ['hq', 'headquarters', 'finance', 'treasury', 'consulting', 'banking', 'bkc', 'fintech', 'advisory', 'holding'],
  },
  {
    id: 'opp-clean-energy',
    title: 'Clean Energy Equipment & Grid Components',
    category: 'Manufacturing',
    entryType: 'Industrial WOS / Joint Venture',
    summary:
      'Solar balance-of-system components, power electronics, inverters, and energy-storage hardware aligned with regional industrial parks.',
    cityIds: ['chennai', 'hyderabad', 'delhi-ncr'],
    routeNote: 'Automatic Route (Provisional)',
    corridors: ['Japan', 'Singapore', 'United States'],
    keywords: ['energy', 'solar', 'renewable', 'grid', 'inverter', 'clean tech', 'storage', 'power', 'manufacturing'],
  },
  {
    id: 'opp-supply-chain',
    title: 'B2B Distribution, Port Logistics & Cold Chain',
    category: 'Supply Chain & Trade',
    entryType: 'WOS / B2B Wholesale Entity',
    summary:
      'Import-export hubs, bonded warehousing, freight-forwarding coordination, and B2B wholesale trading desks near major ports and airports.',
    cityIds: ['mumbai', 'chennai', 'delhi-ncr'],
    routeNote: 'Automatic Route (Trading Conditions Apply)',
    corridors: ['Japan', 'Singapore', 'Mauritius'],
    keywords: ['logistics', 'port', 'warehouse', 'supply chain', 'trade', 'wholesale', 'b2b', 'distribution', 'cold chain', 'export', 'import'],
  },
  {
    id: 'opp-aerospace',
    title: 'Aerospace Engineering & Defence-Adjacent Tooling',
    category: 'Manufacturing',
    entryType: 'R&D / Precision Subsidiary',
    summary:
      'Embedded avionics software, structural CAD/CAE services, and precision tooling — confirm sector-specific licensing thresholds before entry.',
    cityIds: ['bengaluru', 'hyderabad'],
    routeNote: 'Sector Review Required (Provisional)',
    corridors: ['United States', 'Japan', 'Singapore'],
    keywords: ['aerospace', 'avionics', 'defence', 'defense', 'cad', 'cae', 'precision', 'engineering', 'simulation'],
  },
];
