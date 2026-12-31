export interface GovernanceMeta {
  sourceAuthority: string;
  reference: string;
  effectiveDate: string;
  lastReviewed: string;
  status: 'Provisional — Pending Professional Review' | 'Illustrative Sample Data';
}

export interface CountryProfile {
  id: string;
  name: string;
  shortName: string;
  flag: string;
  isoCode: string;
  tagline: string;
  summary: string;
  commonStructure: string;
  dtaaNote: string;
  apostilleNote: string;
  languageNote: string;
  typicalTimeline: string;
  keyConsiderations: string[];
  governance: GovernanceMeta;
}

export interface CityDestination {
  id: string;
  name: string;
  state: string;
  positioning: string;
  sectors: string[];
  description: string;
  highlights: string[];
  imageKey: 'mumbai' | 'delhi' | 'bengaluru' | 'hyderabad' | 'chennai';
}

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName:
    | 'Building2'
    | 'ShieldCheck'
    | 'Scale'
    | 'FileCheck2'
    | 'Landmark'
    | 'CalendarCheck'
    | 'Calculator'
    | 'Briefcase';
  deliverables: string[];
  platformRole: string;
  professionalRole: string;
  indicativeTimeline: string;
}

export interface WorkflowStage {
  number: number;
  code: string;
  title: string;
  shortTitle: string;
  phase: string;
  summary: string;
  platformActions: string[];
  professionalActions: string[];
  keyOutputs: string[];
  statutoryNote?: string;
}

export interface EntityStructureComparison {
  id: string;
  name: string;
  shortName: string;
  recommendedFor: string;
  ownership: string;
  permittedActivities: string;
  approvalRoute: string;
  liability: string;
  taxNote: string;
  repatriation: string;
  complianceLoad: 'Moderate' | 'Low–Moderate' | 'High' | 'Specialized';
  minDirectorsNote: string;
  isDefault?: boolean;
}

export const PLACEHOLDER_CONTACT = {
  legalEntity: '[Editable Placeholder: Legal Entity Name]',
  email: '[Editable Placeholder: hello@indiaentryplatform.example]',
  partnershipsEmail: '[Editable Placeholder: partnerships@indiaentryplatform.example]',
  address: '[Editable Placeholder: Registered Office Address, India]',
  phone: '[Editable Placeholder: +91 XX XXXX XXXX]',
  copyrightYear: '2026',
};

export const COUNTRIES: CountryProfile[] = [
  {
    id: 'japan',
    name: 'Japan',
    shortName: 'JP',
    flag: '🇯🇵',
    isoCode: 'JPN',
    tagline: 'Structured expansion for Japanese manufacturers, SMEs & tech firms',
    summary:
      'Guidance tailored to Japanese parent entities planning Indian subsidiaries, joint ventures, or engineering hubs — including translation, apostille, and corporate resolution sequencing.',
    commonStructure: 'Wholly Owned Subsidiary (Private Limited Company) or Liaison / Branch Office',
    dtaaNote:
      'India–Japan DTAA provides treaty framework considerations for dividends, royalties, fees for technical services, and permanent establishment evaluation. Verify current withholding rates with a qualified tax advisor.',
    apostilleNote:
      'Japan is a Hague Apostille Convention member. Corporate certificates and director KYC generally require notarisation, apostille, and certified English translations where originals are in Japanese.',
    languageNote:
      'Bilingual documentation notes and Japanese-speaking CA/CS matching planned as a core marketplace filter.',
    typicalTimeline: '6–10 weeks (provisional, document-readiness dependent)',
    keyConsiderations: [
      'Certified English translations for Japanese corporate registry (Tokibo Tohon) extracts',
      'Group-level beneficial ownership tracing for multi-tier parent structures',
      'Resident director requirement (182-day stay test under Companies Act)',
      'AD bank remittance alignment for smooth FIRC issuance and FC-GPR filing',
    ],
    governance: {
      sourceAuthority: 'MCA / RBI / CBDT (Reference Framework)',
      reference: 'Working Draft — Blueprint Section 4 & Stage 2',
      effectiveDate: '2026 (Provisional)',
      lastReviewed: 'Pending Professional Sign-off',
      status: 'Provisional — Pending Professional Review',
    },
  },
  {
    id: 'united-states',
    name: 'United States',
    shortName: 'US',
    flag: '🇺🇸',
    isoCode: 'USA',
    tagline: 'Turnkey entry path for US startups, SaaS companies & SMEs',
    summary:
      'Clear workflows for Delaware C-Corps, LLCs, and operating companies establishing Indian R&D, GCC, SaaS, or commercial subsidiaries under FEMA NDI Rules.',
    commonStructure: 'Wholly Owned Subsidiary (Private Limited Company)',
    dtaaNote:
      'India–US DTAA outlines cross-border tax treatment for technical services, IP royalties, and inter-company transfer pricing. Specific relief requires advisor assessment and TRC documentation.',
    apostilleNote:
      'US corporate documents (e.g., Delaware Certificate of Incorporation, Good Standing, Operating Agreement) typically require notarisation and state-level Hague Apostille.',
    languageNote:
      'English corporate documentation reduces translation overhead; focus shifts to cap-table UBO tracing and board resolution wording.',
    typicalTimeline: '4–8 weeks (provisional, document-readiness dependent)',
    keyConsiderations: [
      'LLC vs C-Corp parent documentation clarity for Indian ROC & AD bank KYC',
      'Safe/convertible note alignment versus equity subscription pricing (FMV)',
      'Transfer pricing documentation for US parent–India captive service centres',
      'FATCA/CRS & beneficial ownership declaration consistency across investors',
    ],
    governance: {
      sourceAuthority: 'MCA / RBI / CBDT (Reference Framework)',
      reference: 'Working Draft — Blueprint Section 4 & Stage 2',
      effectiveDate: '2026 (Provisional)',
      lastReviewed: 'Pending Professional Sign-off',
      status: 'Provisional — Pending Professional Review',
    },
  },
  {
    id: 'singapore',
    name: 'Singapore',
    shortName: 'SG',
    flag: '🇸🇬',
    isoCode: 'SGP',
    tagline: 'Cross-border gateway for APAC holding companies & growth ventures',
    summary:
      'Designed for Singapore Pte. Ltd. operating firms and holding vehicles setting up Indian subsidiaries with close attention to source-of-funds and beneficial ownership checks.',
    commonStructure: 'Wholly Owned Subsidiary (Private Limited Company) or LLP (sector-permitted)',
    dtaaNote:
      'India–Singapore DTAA includes Limitation of Benefits (LoB) and commercial substance considerations for capital gains, interest, and dividends. Independent tax review is mandatory.',
    apostilleNote:
      'Singapore is a Hague Apostille Convention member (Singapore Academy of Law issues apostilles). ACRA BizFile profiles and resolutions commonly form the core KYC pack.',
    languageNote:
      'English-language filings streamline SPICe+ preparation; emphasis lies on ultimate beneficial owner transparency and source-of-funds trail.',
    typicalTimeline: '4–7 weeks (provisional, document-readiness dependent)',
    keyConsiderations: [
      'ACRA BizFile extract, Constitution, and Board Resolution apostille sequencing',
      'Detailed beneficial ownership & LBC threshold verification for APAC holding layers',
      'Capitalisation planning for Indian subsidiary working capital vs share capital',
      'Annual FLA return tracking (15 July deadline) and inter-company agreements',
    ],
    governance: {
      sourceAuthority: 'MCA / RBI / CBDT (Reference Framework)',
      reference: 'Working Draft — Blueprint Section 4 & Stage 2',
      effectiveDate: '2026 (Provisional)',
      lastReviewed: 'Pending Professional Sign-off',
      status: 'Provisional — Pending Professional Review',
    },
  },
  {
    id: 'mauritius',
    name: 'Mauritius',
    shortName: 'MU',
    flag: '🇲🇺',
    isoCode: 'MUS',
    tagline: 'Structured compliance guidance for investment & regional entities',
    summary:
      'Focused on enhanced beneficial ownership disclosure, Tax Residency Certificate readiness, FEMA pricing valuation, and bank KYC coordination for Mauritius-domiciled entities.',
    commonStructure: 'Wholly Owned Subsidiary / Equity Participation in Indian Private Limited Company',
    dtaaNote:
      'India–Mauritius treaty provisions are subject to updated anti-abuse, Principal Purpose Test (PPT) considerations, and substance evaluation. Confirm current applicability with specialist tax counsel.',
    apostilleNote:
      'Mauritius is a Hague Apostille Convention member. Global Business Licence / incorporation documents, resolutions, and KYC packs typically require apostille legalisation.',
    languageNote:
      'Primary documents are generally available in English or French (certified translations required if in French).',
    typicalTimeline: '5–9 weeks (provisional, enhanced KYC dependent)',
    keyConsiderations: [
      'Comprehensive ultimate beneficial ownership (UBO) declaration & source-of-funds proof',
      'Fair Market Value (FMV) valuation certificate validity window (~90 days)',
      'AD bank enhanced due diligence coordination prior to inward remittance',
      'Mandatory Entity Master registration on RBI FIRMS portal before first FDI transaction',
    ],
    governance: {
      sourceAuthority: 'MCA / RBI / CBDT (Reference Framework)',
      reference: 'Working Draft — Blueprint Section 4 & Stage 2',
      effectiveDate: '2026 (Provisional)',
      lastReviewed: 'Pending Professional Sign-off',
      status: 'Provisional — Pending Professional Review',
    },
  },
];

export const CITIES: CityDestination[] = [
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    positioning: 'Financial Services, Trading & Corporate Headquarters',
    sectors: ['Financial Services', 'Trading & Distribution', 'Corporate HQ', 'Media'],
    description:
      'India’s financial capital and primary gateway for international corporate headquarters, banking coordination, and commercial trading operations.',
    highlights: [
      'Direct access to major AD Category-I bank headquarters and institutional advisors',
      'Established commercial corridors across BKC, Lower Parel, and Navi Mumbai',
      'Broad concentration of FEMA specialists, corporate lawyers, and Big/Mid-tier CA firms',
    ],
    imageKey: 'mumbai',
  },
  {
    id: 'delhi-ncr',
    name: 'Delhi NCR',
    state: 'Delhi / Haryana / Uttar Pradesh',
    positioning: 'Consulting, Business Services & Manufacturing',
    sectors: ['Consulting', 'Business Services', 'Manufacturing', 'Policy & Trade'],
    description:
      'Spanning New Delhi, Gurugram, and Noida — combining proximity to central regulatory bodies with large corporate campuses and industrial belts.',
    highlights: [
      'Proximity to central ministries, embassies, and national trade associations',
      'Diverse ecosystem across Gurugram corporate hubs and Noida electronics/manufacturing',
      'Wide availability of company secretaries, regulatory advisors, and tax practitioners',
    ],
    imageKey: 'delhi',
  },
  {
    id: 'bengaluru',
    name: 'Bengaluru',
    state: 'Karnataka',
    positioning: 'IT, Software, Startups & Technology',
    sectors: ['IT & Software', 'SaaS & AI', 'R&D / GCC', 'Venture Startups'],
    description:
      'India’s leading technology and startup hub, frequently chosen by global software, SaaS, and deep-tech firms building engineering and product teams.',
    highlights: [
      'Deep engineering, product management, and startup ecosystem',
      'Mature ecosystem of global capability centres (GCCs) and R&D subsidiaries',
      'Experienced advisors for DPIIT recognition, ESOPs, and software transfer pricing',
    ],
    imageKey: 'bengaluru',
  },
  {
    id: 'hyderabad',
    name: 'Hyderabad',
    state: 'Telangana',
    positioning: 'Technology, Pharmaceuticals & Life Sciences',
    sectors: ['Life Sciences & Pharma', 'IT Services', 'Biotech', 'Enterprise GCC'],
    description:
      'A fast-growing southern metropolitan hub anchoring enterprise technology centres, pharmaceutical R&D, and integrated biotech parks.',
    highlights: [
      'Dedicated commercial zones in HITEC City, Gachibowli, and Genome Valley',
      'Competitive office infrastructure and skilled technical talent pipeline',
      'Growing network of corporate compliance and cross-border tax professionals',
    ],
    imageKey: 'hyderabad',
  },
  {
    id: 'chennai',
    name: 'Chennai',
    state: 'Tamil Nadu',
    positioning: 'Automotive, Engineering & Manufacturing',
    sectors: ['Automotive', 'Industrial Engineering', 'SaaS', 'Ports & Logistics'],
    description:
      'A major industrial and coastal port gateway serving global automotive, precision manufacturing, electronics, and B2B SaaS businesses.',
    highlights: [
      'Strong established footprint of Japanese and multinational manufacturing plants',
      'Deep port connectivity and industrial corridors across Sriperumbudur & Oragadam',
      'Active B2B software and corporate advisory community',
    ],
    imageKey: 'chennai',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'company-incorporation',
    category: 'Company Incorporation',
    title: 'Company Incorporation',
    shortDescription:
      'End-to-end SPICe+ execution for Wholly Owned Subsidiaries, Private Limited Companies, and LLPs.',
    fullDescription:
      'Structured coordination from name reservation and DSC/DIN acquisition through MoA/AoA drafting, SPICe+ Part B, AGILE-PRO-S filing, and Certificate of Incorporation with PAN and TAN.',
    iconName: 'Building2',
    deliverables: [
      'Entity structure planning & name availability check (RUN / SPICe+ Part A)',
      'Digital Signature Certificates (DSC) & Director Identification Numbers (DIN)',
      'Drafting of MoA & AoA tailored to foreign parent shareholding',
      'SPICe+ Part B & AGILE-PRO-S filing for COI, PAN, TAN, and optional GST/EPFO/ESIC',
    ],
    platformRole: 'Workflow tracker, dynamic document checklist, MCA status milestones, and vault storage.',
    professionalRole: 'Drafting statutory documents, certifying e-forms, and executing MCA filings.',
    indicativeTimeline: '3–6 weeks after verified documents are ready (provisional)',
  },
  {
    id: 'fdi-fema',
    category: 'FDI and FEMA',
    title: 'FDI Eligibility & FEMA Compliance',
    shortDescription:
      'Sectoral route clarity, LBC beneficial ownership screening, FIRMS Entity Master, and FC-GPR filings.',
    fullDescription:
      'Navigate India’s Foreign Exchange Management Act (FEMA) Non-Debt Instruments (NDI) Rules with clear timelines for pricing valuation, share allotment, FC-GPR, FC-TRS, Form CN, and annual FLA returns.',
    iconName: 'ShieldCheck',
    deliverables: [
      'Preliminary sector & entry route screening (Automatic vs Government)',
      'LBC beneficial ownership threshold review (Press Note 2 / May 2026 amendment notes)',
      'RBI FIRMS portal Entity Master registration before first FDI transaction',
      'FC-GPR preparation within 30 days of share allotment & annual FLA reminders',
    ],
    platformRole: 'Interactive diagnostic screening, statutory countdown calendar, and attachment pack helper.',
    professionalRole: 'Formal FEMA advisory, CS compliance certificates, and portal filing submissions.',
    indicativeTimeline: 'Entity Master: ~1 week | FC-GPR: within 30 days of allotment',
  },
  {
    id: 'foreign-documentation',
    category: 'Foreign Investor Documentation',
    title: 'Foreign Document Verification',
    shortDescription:
      'Dynamic country-specific checklists for apostilled parent records, KYC, and beneficial ownership.',
    fullDescription:
      'Prevent SPICe+ rejections and AD bank delays by preparing legible, properly notarised, apostilled (or consularised), and translated corporate documents before engaging filings.',
    iconName: 'FileCheck2',
    deliverables: [
      'Parent Certificate of Incorporation & constitutional documents checklist',
      'Board Resolution wording templates for Indian subsidiary investment',
      'Director & signatory passport, address proof, and apostille readiness tracker',
      'Beneficial ownership declaration & source-of-funds evidence structuring',
    ],
    platformRole: 'Status tracking (Not Started / Uploaded / Under Review / Accepted / Needs Correction) and gap score.',
    professionalRole: 'Formal KYC sign-off and document sufficiency acceptance before statutory filing.',
    indicativeTimeline: '1–3 weeks depending on home-country apostille office turnaround',
  },
  {
    id: 'banking-capital',
    category: 'Banking and Capital Infusion',
    title: 'Banking & Capital Infusion',
    shortDescription:
      'Corporate current account coordination, inward remittance tracking, FIRC collection, and allotment.',
    fullDescription:
      'Bridge the critical operational step between incorporation and share issuance — ensuring subscription funds arrive cleanly with bank KYC, FIRC, and FMV valuation reports aligned.',
    iconName: 'Landmark',
    deliverables: [
      'AD Category-I bank account opening coordination & video KYC guidance',
      'Inward share subscription remittance checklist & purpose code guidance',
      'Collection of FIRC (Foreign Inward Remittance Certificate) & remitter KYC',
      '60-day share allotment tracking & FMV valuation coordination (~90-day validity)',
    ],
    platformRole: 'Deadline countdowns (60-day allotment, 30-day FC-GPR) and document handover tracking.',
    professionalRole: 'Bank coordination, valuation certification (CA/SEBI Merchant Banker/CMA), and board resolutions.',
    indicativeTimeline: '2–5 weeks after Certificate of Incorporation',
  },
  {
    id: 'post-incorporation',
    category: 'Post-Incorporation Compliance',
    title: 'Ongoing Corporate Compliance',
    shortDescription:
      'Stay ahead of INC-20A, auditor appointment, annual ROC filings, FLA returns, and Director KYC.',
    fullDescription:
      'Keep your Indian subsidiary in good standing year after year with structured reminders and access to independent CS/CA professionals for annual retainers or event-based filings.',
    iconName: 'CalendarCheck',
    deliverables: [
      'INC-20A commencement of business filing (within 180 days of incorporation)',
      'First board meeting, statutory registers, and auditor appointment (ADT-1)',
      'Annual filings: AOC-4, MGT-7/7A, Income-tax return, GST & DIR-3 KYC',
      'Annual FLA return tracking (due 15 July every year for outstanding FDI/ODI)',
    ],
    platformRole: 'Centralised compliance calendar, automated reminder alerts, and permanent audit vault.',
    professionalRole: 'Statutory audits, board secretarial filings, tax returns, and regulatory representations.',
    indicativeTimeline: 'Recurring annual & quarterly compliance cycle',
  },
  {
    id: 'tax-accounting',
    category: 'Taxation and Accounting',
    title: 'Taxation, Accounting & Transfer Pricing',
    shortDescription:
      'Bookkeeping, GST/TDS compliance, DTAA evaluation, and inter-company transfer pricing support.',
    fullDescription:
      'Engage independent Chartered Accountants for monthly accounting, payroll setup, cross-border withholding analysis, and transfer pricing documentation (Form 3CEB where applicable).',
    iconName: 'Calculator',
    deliverables: [
      'Monthly accounting, bookkeeping, and financial reporting in Indian GAAP / Ind AS',
      'GST, TDS, and corporate income tax compliance coordination',
      'DTAA & withholding considerations for parent-subsidiary payments',
      'Transfer pricing documentation & Form 3CEB readiness tracking',
    ],
    platformRole: 'Milestone scope management, document sharing, and transparent retainer comparison.',
    professionalRole: 'Tax computations, audit reports, certifications, and representation before tax authorities.',
    indicativeTimeline: 'Monthly / Quarterly / Annual engagement options',
  },
  {
    id: 'professional-advisory',
    category: 'Professional Advisory',
    title: 'Independent Advisory & Resident Director Support',
    shortDescription:
      'Compare and engage independent CAs, CSs, and specialist advisors with clear, milestone-locked scopes.',
    fullDescription:
      'Access the "Yaha CA Aayega" marketplace to request comparative quotations from independent practitioners experienced with Japan, US, Singapore, and Mauritius cross-border structures.',
    iconName: 'Briefcase',
    deliverables: [
      'Scoped service briefs for incorporation, FEMA, tax, or annual retainers',
      'Side-by-side comparison of independent professional proposals & language fit',
      'Optional coordination for resident director / nominee service inquiries under clear contracts',
      'Single project workspace keeping documents, comments, and audit history together',
    ],
    platformRole: 'Discovery, standardised scope packages, and structured engagement tracking.',
    professionalRole: 'Independent professional advice under each practitioner’s own engagement letter & indemnity.',
    indicativeTimeline: 'Quote matching within 2–5 business days (indicative)',
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    number: 1,
    code: 'STAGE 01',
    title: 'Discover & Assess Eligibility',
    shortTitle: 'Eligibility',
    phase: 'Phase A — Pre-Engagement',
    summary:
      'Complete a guided self-serve diagnostic to evaluate sector eligibility, automatic vs government entry routes, LBC beneficial ownership flags, and preliminary cost/timeline ranges.',
    platformActions: [
      'Interactive sector, country, and investment-size questionnaire',
      'Instant preliminary route indication & LBC risk flag',
      'Downloadable or savable diagnostic summary',
    ],
    professionalActions: [
      'Optional review once the founder submits a scoped inquiry',
    ],
    keyOutputs: ['Preliminary Eligibility Report', 'Indicative Route & Cost Range'],
  },
  {
    number: 2,
    code: 'STAGE 02',
    title: 'Choose Your Business Structure',
    shortTitle: 'Structure',
    phase: 'Phase A — Pre-Engagement',
    summary:
      'Compare Wholly Owned Subsidiary (Pvt Ltd), LLP, Branch Office, Liaison Office, and Project Office. Plan shareholding, resident director requirement, and DTAA considerations.',
    platformActions: [
      'Structured 5-entity comparison matrix',
      'Minimum 2-shareholder & 182-day resident director explainer',
      'Country-specific DTAA & structure highlights',
    ],
    professionalActions: [
      'Confirm tax/regulatory optimality and nominee/resident director contract terms if requested',
    ],
    keyOutputs: ['Selected Entity Blueprint', 'Capitalisation & Shareholder Plan'],
  },
  {
    number: 3,
    code: 'STAGE 03',
    title: 'Prepare & Verify Documents',
    shortTitle: 'Documents',
    phase: 'Phase A — Pre-Engagement',
    summary:
      'Generate a dynamic document checklist tailored to your country and entity type. Track notarisation, apostille status, KYC legibility, and beneficial ownership completeness.',
    platformActions: [
      'Dynamic foreign parent & Indian process checklist',
      'Status tracking across 5 readiness stages',
      'Document Readiness Score identifying SPICe+ / FC-GPR blockers',
    ],
    professionalActions: [
      'Human-assisted verification of apostille stamps, name matches, and declarations prior to filing',
    ],
    keyOutputs: ['Document Readiness Score', 'Verified KYC & Apostille Pack'],
  },
  {
    number: 4,
    code: 'STAGE 04',
    title: 'Connect with CA / CS Professionals',
    shortTitle: 'Marketplace',
    phase: 'Phase B — Onboarding & Scope Lock',
    summary:
      'Post a scoped brief in the "Yaha CA Aayega" marketplace to compare independent Chartered Accountants and Company Secretaries with relevant country and language experience.',
    platformActions: [
      'Standardised scope packages (Incorporation only, +Bank/+FC-GPR, Year-1 compliance)',
      'Side-by-side proposal review and milestone workflow preview',
      'Shared project workspace with audit trail',
    ],
    professionalActions: [
      'Review diagnostic & documents, confirm exact scope, fee schedule, and issue engagement letter',
    ],
    keyOutputs: ['Executed Engagement Letter', 'Locked Milestone Schedule (e.g. 30 / 40 / 30)'],
  },
  {
    number: 5,
    code: 'STAGE 05',
    title: 'Incorporate Your Indian Company',
    shortTitle: 'Incorporation',
    phase: 'Phase C — Incorporation Track',
    summary:
      'Execute company formation through name reservation, DSC/DIN issuance, MoA/AoA drafting, and SPICe+ Part B / AGILE-PRO-S filings to receive COI, PAN, and TAN.',
    platformActions: [
      'Step-by-step MCA milestone status tracker',
      'Centralised document approvals and notifications',
    ],
    professionalActions: [
      'Name approval (RUN / SPICe+ Part A), DSC/DIN coordination, MoA/AoA drafting, and SPICe+ filing',
    ],
    keyOutputs: ['Certificate of Incorporation (COI)', 'PAN & TAN (plus optional GST / EPFO / ESIC)'],
  },
  {
    number: 6,
    code: 'STAGE 06',
    title: 'Complete Capital Infusion & FEMA Reporting',
    shortTitle: 'Banking & FEMA',
    phase: 'Phase D — Capital & FEMA Track',
    summary:
      'Open the corporate bank account, receive share subscription remittance with FIRC & bank KYC, allot shares within 60 days, and file FC-GPR on RBI’s FIRMS portal within 30 days.',
    platformActions: [
      '60-day share allotment & 30-day FC-GPR deadline countdowns',
      'FC-GPR attachment pack checklist & UIN vault storage',
    ],
    professionalActions: [
      'AD bank coordination, FMV valuation certificate, CS compliance certificate, Entity Master & FC-GPR filing',
    ],
    keyOutputs: ['FIRC & Bank KYC', 'Share Allotment (PAS-3)', 'FC-GPR Acknowledgement / UIN'],
    statutoryNote: 'Provisional reference timelines: 60 days from funds receipt to allot shares; 30 days from allotment to file FC-GPR.',
  },
  {
    number: 7,
    code: 'STAGE 07',
    title: 'Manage Ongoing Compliance',
    shortTitle: 'Compliance',
    phase: 'Phase E — Handover & Ongoing',
    summary:
      'Transition smoothly to ongoing operations with INC-20A, auditor appointment (ADT-1), annual ROC filings, GST/ITR, transfer pricing checks, and the annual 15 July FLA return.',
    platformActions: [
      'Automated compliance calendar & reminder dashboard',
      'Re-engage professionals for annual retainers or event-based filings',
      'Permanent encrypted vault ready for future funding rounds or audits',
    ],
    professionalActions: [
      'INC-20A, statutory audit, AOC-4, MGT-7/7A, FLA return, Form 3CEB, payroll & accounting',
    ],
    keyOutputs: ['Active Compliance Calendar', 'Annual Statutory Filing Archive'],
    statutoryNote: 'Provisional reference: INC-20A within 180 days; FLA return due 15 July annually for outstanding FDI/ODI.',
  },
];

export const ENTITY_COMPARISONS: EntityStructureComparison[] = [
  {
    id: 'wos',
    name: 'Wholly Owned Subsidiary (Private Limited)',
    shortName: 'WOS / Pvt Ltd',
    recommendedFor: 'Default choice for most mid & small foreign companies building operations, sales, or R&D in India.',
    ownership: 'Up to 100% foreign ownership permitted in most sectors (subject to sectoral FDI caps).',
    permittedActivities: 'Full commercial operations, manufacturing, SaaS, consulting, trading, and hiring.',
    approvalRoute: 'Automatic Route for most sectors; Government Route for restricted sectors / applicable LBC cases.',
    liability: 'Limited to unpaid share capital of the Indian entity.',
    taxNote: 'Taxed as an Indian domestic company (subject to applicable statutory tax regimes & surcharge).',
    repatriation: 'Dividends and exit proceeds repatriable subject to taxes and FEMA rules.',
    complianceLoad: 'Moderate',
    minDirectorsNote: 'Min. 2 shareholders (nominee possible for 100% beneficial control) & 2 directors (1 resident in India ≥ 182 days).',
    isDefault: true,
  },
  {
    id: 'llp',
    name: 'Limited Liability Partnership (LLP)',
    shortName: 'LLP',
    recommendedFor: 'Closely held service or advisory firms in 100% automatic FDI sectors without equity VC plans.',
    ownership: 'Foreign investment permitted only in sectors where 100% FDI is allowed under Automatic Route with no performance conditions.',
    permittedActivities: 'Services, consulting, and commercial activities permitted under LLP & FEMA NDI rules.',
    approvalRoute: 'Restricted to Automatic Route sectors without performance-linked conditions.',
    liability: 'Limited liability of partners to agreed contribution.',
    taxNote: 'Taxed as a firm/LLP (generally different corporate tax & dividend treatment vs Pvt Ltd).',
    repatriation: 'Profit distributions repatriable subject to applicable taxes and FEMA reporting.',
    complianceLoad: 'Low–Moderate',
    minDirectorsNote: 'Min. 2 designated partners, at least 1 resident in India.',
  },
  {
    id: 'branch',
    name: 'Branch Office (BO)',
    shortName: 'Branch Office',
    recommendedFor: 'Established foreign companies executing specific commercial activities aligned with the parent business.',
    ownership: 'Extension of the foreign parent entity (not a separate Indian company).',
    permittedActivities: 'Export/import, professional/consultancy services, research, promoting collaborations (manufacturing restricted).',
    approvalRoute: 'RBI / AD Category-I bank approval subject to track record & net worth eligibility criteria.',
    liability: 'Unlimited — liability extends directly to the foreign parent company.',
    taxNote: 'Generally taxed at higher foreign company tax rates on India-attributable income.',
    repatriation: 'Net post-tax surplus remittable subject to audit and tax compliance.',
    complianceLoad: 'High',
    minDirectorsNote: 'Authorised representative in India; annual audited accounts & activity certificates required.',
  },
  {
    id: 'liaison',
    name: 'Liaison Office (LO)',
    shortName: 'Liaison Office',
    recommendedFor: 'Exploring the Indian market, brand promotion, and parent communication without earning Indian revenue.',
    ownership: 'Extension of the foreign parent entity.',
    permittedActivities: 'Representing parent, promoting import/export, technical collaboration. Strictly NO commercial revenue.',
    approvalRoute: 'RBI / AD Category-I bank approval based on 3-year profit track record & net worth rules.',
    liability: 'Unlimited — foreign parent bears full obligation.',
    taxNote: 'No taxable income expected (expenses funded by inward remittances from parent).',
    repatriation: 'Unutilised remittance funds may be repatriated upon closure.',
    complianceLoad: 'Specialized',
    minDirectorsNote: 'Annual Activity Certificate (AAC) filed by CA confirming non-commercial operations.',
  },
  {
    id: 'project',
    name: 'Project Office (PO)',
    shortName: 'Project Office',
    recommendedFor: 'Foreign entities awarded a specific, time-bound infrastructure or engineering contract in India.',
    ownership: 'Temporary project extension of the foreign parent.',
    permittedActivities: 'Strictly limited to executing the designated awarded contract/project.',
    approvalRoute: 'General permission subject to contract funding criteria; otherwise prior RBI approval.',
    liability: 'Unlimited — parent remains liable for contract obligations.',
    taxNote: 'Taxed as foreign company on India-source project profits.',
    repatriation: 'Surplus repatriable post completion, tax clearance, and audit sign-off.',
    complianceLoad: 'Specialized',
    minDirectorsNote: 'Requires project-specific bank account, annual audit, and closure reporting post handover.',
  },
];

export const FEMA_TIMELINES = [
  {
    filing: 'Entity Master (FIRMS)',
    trigger: 'Before the first FDI transaction',
    deadline: 'One-time setup',
    notes: 'Mandatory registration on RBI FIRMS portal prior to submitting FC-GPR or other foreign investment forms.',
  },
  {
    filing: 'Share Allotment',
    trigger: 'After receiving inward subscription funds',
    deadline: 'Within 60 days of receipt',
    notes: 'If shares are not allotted within 60 days, funds generally must be refunded within prescribed statutory timelines.',
  },
  {
    filing: 'Form FC-GPR',
    trigger: 'Issue of equity shares / CCPS / CCD to non-resident',
    deadline: 'Within 30 days of allotment',
    notes: 'Requires CS certificate, FMV valuation certificate (where applicable), FIRC, bank KYC, and board resolution.',
  },
  {
    filing: 'Form FC-TRS',
    trigger: 'Transfer of shares between resident & non-resident',
    deadline: 'Within 60 days',
    notes: 'Applicable for secondary transfers subject to pricing guidelines and FIRMS portal documentation.',
  },
  {
    filing: 'Form CN',
    trigger: 'Convertible notes issued by DPIIT-recognised startups',
    deadline: 'Within 30 days of issue',
    notes: 'Minimum ₹25 lakh in a single tranche; convert or repay within 10 years. File FC-GPR upon conversion.',
  },
  {
    filing: 'FLA Return',
    trigger: 'Any outstanding FDI or ODI as of 31 March',
    deadline: 'By 15 July every year',
    notes: 'Annual Foreign Liabilities and Assets return filed with RBI; missed deadlines may attract late submission fees.',
  },
];

export const COMPETITIVE_DIFFERENTIATORS = [
  {
    title: 'One Integrated Platform',
    description:
      'Replace fragmented spreadsheets, email threads, and scattered government PDFs with a single structured India-entry workspace.',
  },
  {
    title: 'Structured Regulatory Guidance',
    description:
      'Versioned knowledge pages designed to track source authority, effective dates, and review status for FEMA and FDI topics.',
  },
  {
    title: 'Independent Professionals',
    description:
      'Unlike closed service desks, engage independent CAs and CSs directly — retaining clarity on who handles your statutory filings.',
  },
  {
    title: 'Transparent Service Scopes',
    description:
      'Compare standardised scope packages side by side (incorporation only, banking + FC-GPR, or annual compliance retainers).',
  },
  {
    title: 'Document Readiness Tracking',
    description:
      'Identify missing apostilles, name mismatches, or incomplete beneficial ownership declarations before filing-critical steps.',
  },
  {
    title: 'Guided Compliance Workflows',
    description:
      'Track critical statutory clocks — from 60-day share allotment and 30-day FC-GPR to INC-20A and annual 15 July FLA returns.',
  },
];

export const HOME_FAQS = [
  {
    question: 'Is India Entry Platform a law firm or CA firm?',
    answer:
      'No. India Entry Platform is an information, workflow technology, and professional marketplace platform. Formal legal, tax, FEMA advisory, valuation certification, and statutory filings are performed solely by qualified, independent Chartered Accountants (CAs), Company Secretaries (CSs), and advisors whom you engage directly.',
  },
  {
    question: 'Which foreign countries does the platform currently focus on?',
    answer:
      'The initial product design focuses on small and mid-sized companies from Japan, the United States, Singapore, and Mauritius — with an architecture built to support additional countries in future phases.',
  },
  {
    question: 'Are the diagnostic results on this website legal advice?',
    answer:
      'No. All interactive diagnostic tools (including the FDI eligibility checker, route assessment, LBC screening, and cost estimator) currently run on illustrative sample logic to help founders prepare questions. Final determinations must always be verified against current RBI, DPIIT, and MCA notifications with a qualified professional.',
  },
  {
    question: 'How does the "Yaha CA Aayega" professional marketplace work?',
    answer:
      'Founders submit a scoped project brief (for example, WOS incorporation + FC-GPR for a Singapore IT subsidiary). Independent CA and CS professionals can respond with standardised scope breakdowns, timelines, and fee quotations. In this frontend preview phase, all displayed profiles and quotations are clearly labelled sample data.',
  },
  {
    question: 'Do I need to visit India in person to incorporate a subsidiary?',
    answer:
      'In many cases, foreign directors and parent signatories can complete document notarisation, apostille legalisation, and DSC procedures remotely. However, Indian law generally requires at least one resident director (182-day stay test) and AD bank KYC coordination — both of which can be planned in Stage 2 and Stage 6 with your engaged professional.',
  },
  {
    question: 'Are my uploaded documents transmitted to a live backend in this preview?',
    answer:
      'No. This build is a complete frontend foundation using local browser state and sample data. No documents, personal details, or form submissions are stored on or sent to a live server.',
  },
];
