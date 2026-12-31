export type ResourceCategory =
  | 'FEMA'
  | 'FDI'
  | 'Companies Act'
  | 'Incorporation'
  | 'Documentation'
  | 'Foreign Investor KYC'
  | 'Country-Specific'
  | 'Ongoing Compliance';

export interface ResourceArticle {
  id: string;
  title: string;
  category: ResourceCategory;
  summary: string;
  readTime: string;
  sourceAuthority: string;
  reference: string;
  effectiveDate: string;
  reviewStatus: 'Working Draft — Pending Professional Review';
  keyPoints: string[];
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  'FEMA',
  'FDI',
  'Companies Act',
  'Incorporation',
  'Documentation',
  'Foreign Investor KYC',
  'Country-Specific',
  'Ongoing Compliance',
];

export const RESOURCES: ResourceArticle[] = [
  {
    id: 'fdi-ndi-overview',
    title: 'What Qualifies as FDI Under India’s NDI Rules',
    category: 'FDI',
    summary:
      'Overview of equity instruments, unlisted company investments, 10% listed threshold on a fully diluted basis, and eligible instruments.',
    readTime: '5 min read',
    sourceAuthority: 'RBI / Ministry of Finance (FEMA NDI Rules)',
    reference: 'Blueprint Section 4.1',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Applies to investments by a person resident outside India in unlisted Indian companies (any amount) or 10%+ in listed companies.',
      'Eligible instruments include equity shares, CCPS, CCDs, and convertible notes (for DPIIT-recognised startups only).',
      'Always verify sectoral caps, entry conditions, and latest consolidated amendments before committing capital.',
    ],
  },
  {
    id: 'entry-routes-lbc',
    title: 'Automatic Route, Government Route & LBC Beneficial Ownership Checks',
    category: 'FEMA',
    summary:
      'Understanding when prior government approval applies and how Press Note 2 (2026) and May 2026 NDI amendment concepts affect beneficial ownership screening.',
    readTime: '6 min read',
    sourceAuthority: 'DPIIT / RBI (Placeholder Pending Verification)',
    reference: 'Press Note 2 (2026) / May 2026 NDI Reference Note',
    effectiveDate: '2026 (Provisional — Verify Current Law)',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Automatic Route requires no prior government approval — post-investment reporting applies.',
      'Government Route applies to restricted or sensitive sectors requiring formal approval.',
      'Land Border Country (LBC) rules involve beneficial-ownership threshold (10% reference) and control tests; non-controlling exceptions may carry additional reporting. Confirm exact legal status with specialist FEMA counsel.',
    ],
  },
  {
    id: 'critical-fema-deadlines',
    title: 'Critical FEMA Reporting & Filing Timelines (FIRMS, FC-GPR, FC-TRS, FLA)',
    category: 'FEMA',
    summary:
      'Reference table covering Entity Master setup, 60-day share allotment, 30-day FC-GPR, 60-day FC-TRS, Form CN, and the annual 15 July FLA return.',
    readTime: '4 min read',
    sourceAuthority: 'RBI FIRMS Portal Framework',
    reference: 'Blueprint Section 4.3',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Entity Master must exist on RBI’s FIRMS portal before submitting the first FDI transaction.',
      'Allot shares within 60 days of inward remittance receipt; report via FC-GPR within 30 days of allotment.',
      'Annual FLA return is due by 15 July every year for any Indian company with outstanding FDI or ODI.',
    ],
  },
  {
    id: 'fmv-pricing-guidelines',
    title: 'Pricing Guidelines & Fair Market Value (FMV) Valuation Reports',
    category: 'FDI',
    summary:
      'How share issue and transfer prices are benchmarked using internationally accepted valuation methodologies and typical 90-day report validity.',
    readTime: '4 min read',
    sourceAuthority: 'RBI / FEMA Pricing Guidelines',
    reference: 'Blueprint Section 4.4',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Issue or transfer price must generally meet or exceed Fair Market Value (FMV) for foreign investors subscribing to Indian equity.',
      'Valuations may be issued by a SEBI-registered merchant banker, Chartered Accountant, or Cost Accountant.',
      'Valuation reports are typically valid for around 90 days around the transaction date — align capital remittance timing carefully.',
    ],
  },
  {
    id: 'spice-plus-incorporation',
    title: 'SPICe+ Part A, Part B & AGILE-PRO-S Incorporation Guide',
    category: 'Incorporation',
    summary:
      'A plain-English walkthrough of Indian company registration from name approval and DSC/DIN to Certificate of Incorporation, PAN, and TAN.',
    readTime: '7 min read',
    sourceAuthority: 'Ministry of Corporate Affairs (MCA)',
    reference: 'Blueprint Stage 5',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Part A reserves the proposed company name; Part B handles entity incorporation, DIN, MoA/AoA, PAN, and TAN.',
      'AGILE-PRO-S integrates optional registrations such as GST, EPFO, ESIC, and bank account selection.',
      'Clean, matching apostilled foreign director KYC docs significantly reduce MCA resubmission cycles.',
    ],
  },
  {
    id: 'resident-director-182',
    title: 'Resident Director Requirement & Minimum Shareholder Rules',
    category: 'Companies Act',
    summary:
      'Key Companies Act rules on the 182-day Indian residency requirement for at least one director and minimum two shareholders for Private Limited companies.',
    readTime: '5 min read',
    sourceAuthority: 'MCA — Companies Act, 2013',
    reference: 'Blueprint Stage 2',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'A Private Limited Company requires at least 2 shareholders; nominee share arrangements help achieve 100% beneficial control by a single parent.',
      'At least 1 director must satisfy the resident-director stay test (182 days in India during the financial year).',
      'Any third-party resident director or nominee engagement should be governed by explicit written contracts defining scope and governance limits.',
    ],
  },
  {
    id: 'apostille-parent-documents',
    title: 'Apostille, Notarisation & Foreign Parent Document Checklist',
    category: 'Documentation',
    summary:
      'How Hague Apostille Convention legalisation and notarisation apply to Certificates of Incorporation, board resolutions, and director passports.',
    readTime: '6 min read',
    sourceAuthority: 'MCA / AD Bank KYC Practice',
    reference: 'Blueprint Section 4.6 & Stage 3',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Japan, USA, Singapore, and Mauritius are Hague Apostille Convention jurisdictions.',
      'Ensure exact spelling alignment of parent entity names, registered addresses, and director passport names across every document.',
      'Documents in Japanese or French generally require certified English translations before filing.',
    ],
  },
  {
    id: 'ubo-source-of-funds',
    title: 'Beneficial Ownership Declarations & Source-of-Funds KYC Pack',
    category: 'Foreign Investor KYC',
    summary:
      'Preparing clear ownership charts, UBO declarations, and remitter bank evidence required by Indian AD Category-I banks and compliance reviewers.',
    readTime: '5 min read',
    sourceAuthority: 'AD Category-I Bank / RBI KYC Framework',
    reference: 'Blueprint Stage 3 & Stage 6',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Multi-layer holding structures should prepare a dated ownership chart extending to natural-person ultimate beneficial owners.',
      'AD banks require FIRC and remitter KYC report before CS/CA can submit FC-GPR on FIRMS.',
      'Early pre-verification avoids funds getting held up during inward remittance.',
    ],
  },
  {
    id: 'convertible-notes-startups',
    title: 'Convertible Notes for DPIIT-Recognised Startups',
    category: 'FEMA',
    summary:
      'Key provisional parameters for startup convertible notes issued to non-residents, minimum tranche amount, 10-year window, and Form CN filing.',
    readTime: '4 min read',
    sourceAuthority: 'DPIIT / RBI NDI Rules',
    reference: 'Blueprint Section 4.5',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Only DPIIT-recognised startups may issue convertible notes under FEMA NDI Rules.',
      'Minimum ₹25 lakh in a single tranche; must convert to equity or be repaid within 10 years.',
      'Reported via Form CN within 30 days of issue; FC-GPR applies on conversion. Not treated as External Commercial Borrowing (ECB).',
    ],
  },
  {
    id: 'japan-india-entry-guide',
    title: 'Japan → India Entry Readiness Brief (Working Draft)',
    category: 'Country-Specific',
    summary:
      'Operational considerations for Japanese SMEs and manufacturers covering translated corporate extracts, DTAA themes, and city hub notes.',
    readTime: '6 min read',
    sourceAuthority: 'Internal Blueprint Synthesis',
    reference: 'Blueprint Priority Market: Japan',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'Prepare English-translated Tokibo Tohon extracts and notarised/apostilled board resolutions early.',
      'Industrial and manufacturing subsidiaries often consider Chennai or Delhi NCR; tech/financial operations often evaluate Bengaluru or Mumbai.',
      'Confirm India–Japan DTAA treatment for technical services and royalties with qualified tax counsel.',
    ],
  },
  {
    id: 'us-sg-mu-guide',
    title: 'USA, Singapore & Mauritius Entry Comparison Notes',
    category: 'Country-Specific',
    summary:
      'Side-by-side planning overview covering apostille issuers, typical parent structures, and enhanced KYC triggers across priority markets.',
    readTime: '6 min read',
    sourceAuthority: 'Internal Blueprint Synthesis',
    reference: 'Blueprint Priority Markets',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'USA: State-level apostille for Delaware C-Corps/LLCs; clarify transfer pricing for captive R&D/SaaS subsidiaries.',
      'Singapore: ACRA BizFile profiles & SAL apostilles; review LoB/substance provisions carefully.',
      'Mauritius: Prepare thorough UBO, TRC, and source-of-funds evidence early for smooth AD bank onboarding.',
    ],
  },
  {
    id: 'year-one-compliance-calendar',
    title: 'First-Year Post-Incorporation Compliance Calendar',
    category: 'Ongoing Compliance',
    summary:
      'Checklist of essential post-incorporation milestones: INC-20A (180 days), ADT-1, first board meeting, AOC-4, MGT-7/7A, GST, ITR, and FLA.',
    readTime: '5 min read',
    sourceAuthority: 'MCA / RBI / Income Tax Department',
    reference: 'Blueprint Stage 7',
    effectiveDate: 'Late 2026 Draft Reference',
    reviewStatus: 'Working Draft — Pending Professional Review',
    keyPoints: [
      'File Form INC-20A (commencement of business) within 180 days of incorporation after share subscription funds are received.',
      'Hold the first board meeting, appoint statutory auditor (ADT-1), and establish statutory registers.',
      'Track recurring annual filings: AOC-4, MGT-7/7A, Income Tax Return, Director KYC, GST returns, and FLA (15 July).',
    ],
  },
];
