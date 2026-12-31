export interface SampleProfessional {
  id: string;
  displayName: string;
  firmLabel: string;
  role: 'Chartered Accountant (Sample)' | 'Company Secretary (Sample)' | 'CA & CS Practice (Sample)';
  city: string;
  verificationStatus: 'Sample Profile — Pending Verification' | 'Preview Listing (Mock Data)';
  experienceLabel: string;
  foreignInvestorFocus: string[];
  expertise: string[];
  countriesServed: string[];
  languages: string[];
  indicativeScopePackages: {
    name: string;
    scope: string;
    indicativeRange: string;
  }[];
  summary: string;
  credentialPlaceholder: string;
  responseNote: string;
}

export const SAMPLE_PROFESSIONALS: SampleProfessional[] = [
  {
    id: 'prof-sample-1',
    displayName: 'Illustrative Profile A — FDI & Subsidiary Desk',
    firmLabel: 'Sample CA Practice • Mumbai',
    role: 'Chartered Accountant (Sample)',
    city: 'Mumbai',
    verificationStatus: 'Sample Profile — Pending Verification',
    experienceLabel: 'Illustrative: Foreign subsidiary & FEMA reporting practice',
    foreignInvestorFocus: ['Wholly Owned Subsidiary', 'FEMA / FC-GPR', 'Transfer Pricing'],
    expertise: ['Company Incorporation', 'FEMA & FC-GPR', 'Valuation & Pricing', 'Tax & Transfer Pricing'],
    countriesServed: ['Japan', 'Singapore', 'Mauritius'],
    languages: ['English', 'Japanese (Desk Support)', 'Hindi'],
    indicativeScopePackages: [
      {
        name: 'Incorporation Only',
        scope: 'Name approval, DSC/DIN, MoA/AoA & SPICe+ filing (excl. govt fees)',
        indicativeRange: 'Sample Quote on Request',
      },
      {
        name: 'Incorporation + Bank + FC-GPR',
        scope: 'End-to-end WOS setup, AD bank coordination, Entity Master & first FC-GPR',
        indicativeRange: 'Sample Quote on Request',
      },
    ],
    summary:
      'Placeholder marketplace profile demonstrating how Mumbai-based FEMA-focused CA practices present sector coverage, language support, and standardised scope packages.',
    credentialPlaceholder: 'ICAI Membership No.: [Verified post-onboarding]',
    responseNote: 'Illustrative listing for frontend marketplace demonstration.',
  },
  {
    id: 'prof-sample-2',
    displayName: 'Illustrative Profile B — Tech & Startup Secretarial Desk',
    firmLabel: 'Sample CS Practice • Bengaluru',
    role: 'Company Secretary (Sample)',
    city: 'Bengaluru',
    verificationStatus: 'Sample Profile — Pending Verification',
    experienceLabel: 'Illustrative: SaaS, GCC & convertible note compliance',
    foreignInvestorFocus: ['Startup Subsidiaries', 'Convertible Notes', 'ROC Compliance'],
    expertise: ['Company Incorporation', 'FEMA & FC-GPR', 'Ongoing ROC & FLA', 'Resident Director Coordination'],
    countriesServed: ['United States', 'Singapore'],
    languages: ['English', 'Kannada', 'Hindi'],
    indicativeScopePackages: [
      {
        name: 'Startup Subsidiary Launch',
        scope: 'SPICe+, AGILE-PRO-S, first board meeting, INC-20A & statutory registers',
        indicativeRange: 'Sample Quote on Request',
      },
      {
        name: 'Full Year-1 Compliance Retainer',
        scope: 'Secretarial filings, AOC-4, MGT-7, Director KYC & annual FLA return',
        indicativeRange: 'Sample Quote on Request',
      },
    ],
    summary:
      'Placeholder profile showing how Bengaluru Company Secretaries support US and Singapore software startups through incorporation, ESOP planning, and annual governance.',
    credentialPlaceholder: 'ICSI Membership No.: [Verified post-onboarding]',
    responseNote: 'Illustrative listing for frontend marketplace demonstration.',
  },
  {
    id: 'prof-sample-3',
    displayName: 'Illustrative Profile C — Industrial & Japan Desk',
    firmLabel: 'Sample CA & CS Practice • Chennai / Delhi NCR',
    role: 'CA & CS Practice (Sample)',
    city: 'Chennai',
    verificationStatus: 'Sample Profile — Pending Verification',
    experienceLabel: 'Illustrative: Manufacturing, Branch & Liaison Offices',
    foreignInvestorFocus: ['Manufacturing WOS', 'Branch / Liaison Office', 'Cross-border Tax'],
    expertise: ['Company Incorporation', 'Branch / Liaison Office', 'Tax & Transfer Pricing', 'Ongoing ROC & FLA'],
    countriesServed: ['Japan', 'Singapore'],
    languages: ['English', 'Japanese (Desk Support)', 'Tamil'],
    indicativeScopePackages: [
      {
        name: 'Liaison / Branch Setup',
        scope: 'RBI/AD bank application preparation, registration & AAC workflow setup',
        indicativeRange: 'Sample Quote on Request',
      },
      {
        name: 'Industrial WOS Package',
        scope: 'Entity incorporation, GST, IEC, bank opening & first-year statutory compliance',
        indicativeRange: 'Sample Quote on Request',
      },
    ],
    summary:
      'Placeholder profile illustrating cross-functional CA & CS teams guiding manufacturing and automotive suppliers establishing plants or liaison offices in India.',
    credentialPlaceholder: 'ICAI / ICSI Credentials: [Verified post-onboarding]',
    responseNote: 'Illustrative listing for frontend marketplace demonstration.',
  },
  {
    id: 'prof-sample-4',
    displayName: 'Illustrative Profile D — Cross-Border Tax & FEMA Advisory',
    firmLabel: 'Sample CA Practice • Delhi NCR',
    role: 'Chartered Accountant (Sample)',
    city: 'Delhi NCR',
    verificationStatus: 'Sample Profile — Pending Verification',
    experienceLabel: 'Illustrative: DTAA structuring, LBC review & audit',
    foreignInvestorFocus: ['LBC Screening Support', 'DTAA Review', 'Statutory Audit'],
    expertise: ['FEMA & FC-GPR', 'Valuation & Pricing', 'Tax & Transfer Pricing', 'Ongoing ROC & FLA'],
    countriesServed: ['United States', 'Mauritius', 'Japan'],
    languages: ['English', 'Hindi'],
    indicativeScopePackages: [
      {
        name: 'Pre-Entry Structure Review',
        scope: 'FDI route note, LBC beneficial ownership check & DTAA withholding overview',
        indicativeRange: 'Sample Quote on Request',
      },
      {
        name: 'Annual Tax & Transfer Pricing',
        scope: 'Corporate tax return, Form 3CEB coordination & FLA return filing',
        indicativeRange: 'Sample Quote on Request',
      },
    ],
    summary:
      'Placeholder profile demonstrating tax and regulatory specialists assisting foreign holding entities with enhanced KYC, pricing guidelines, and recurring audit needs.',
    credentialPlaceholder: 'ICAI Membership No.: [Verified post-onboarding]',
    responseNote: 'Illustrative listing for frontend marketplace demonstration.',
  },
  {
    id: 'prof-sample-5',
    displayName: 'Illustrative Profile E — Life Sciences & GCC Compliance',
    firmLabel: 'Sample CA Practice • Hyderabad',
    role: 'Chartered Accountant (Sample)',
    city: 'Hyderabad',
    verificationStatus: 'Sample Profile — Pending Verification',
    experienceLabel: 'Illustrative: R&D centres, payroll & GST compliance',
    foreignInvestorFocus: ['Global Capability Centres', 'Pharma / Biotech', 'Payroll & Accounting'],
    expertise: ['Company Incorporation', 'Tax & Transfer Pricing', 'Ongoing ROC & FLA', 'FEMA & FC-GPR'],
    countriesServed: ['United States', 'Singapore', 'Mauritius'],
    languages: ['English', 'Telugu', 'Hindi'],
    indicativeScopePackages: [
      {
        name: 'GCC Launch Package',
        scope: 'Incorporation, bank setup, GST, payroll registration & FC-GPR filing',
        indicativeRange: 'Sample Quote on Request',
      },
      {
        name: 'Monthly CFO & Compliance',
        scope: 'Bookkeeping, TDS/GST returns, payroll oversight & management MIS',
        indicativeRange: 'Sample Quote on Request',
      },
    ],
    summary:
      'Placeholder profile representing Hyderabad practices supporting international life-sciences, biotech, and enterprise technology centres.',
    credentialPlaceholder: 'ICAI Membership No.: [Verified post-onboarding]',
    responseNote: 'Illustrative listing for frontend marketplace demonstration.',
  },
  {
    id: 'prof-sample-6',
    displayName: 'Illustrative Profile F — Mauritius & APAC Investment Desk',
    firmLabel: 'Sample CS & FEMA Practice • Mumbai',
    role: 'Company Secretary (Sample)',
    city: 'Mumbai',
    verificationStatus: 'Sample Profile — Pending Verification',
    experienceLabel: 'Illustrative: FC-TRS, secondary transfers & UBO KYC',
    foreignInvestorFocus: ['Secondary Transfers', 'Beneficial Ownership KYC', 'Annual FLA'],
    expertise: ['FEMA & FC-GPR', 'Ongoing ROC & FLA', 'Valuation & Pricing', 'Resident Director Coordination'],
    countriesServed: ['Mauritius', 'Singapore'],
    languages: ['English', 'French (Basic Reading)', 'Hindi'],
    indicativeScopePackages: [
      {
        name: 'FC-TRS / Transfer Pack',
        scope: 'Checklist review, pricing validation coordination & FIRMS portal reporting',
        indicativeRange: 'Sample Quote on Request',
      },
      {
        name: 'Annual FEMA & ROC Healthcheck',
        scope: 'FLA filing, Entity Master update review & statutory register audit',
        indicativeRange: 'Sample Quote on Request',
      },
    ],
    summary:
      'Placeholder profile demonstrating specialist secretarial desks focused on cross-border investment vehicles, enhanced KYC, and event-based FEMA reporting.',
    credentialPlaceholder: 'ICSI Membership No.: [Verified post-onboarding]',
    responseNote: 'Illustrative listing for frontend marketplace demonstration.',
  },
];

export const EXPERTISE_FILTER_OPTIONS = [
  'All Expertise',
  'Company Incorporation',
  'FEMA & FC-GPR',
  'Ongoing ROC & FLA',
  'Valuation & Pricing',
  'Tax & Transfer Pricing',
  'Branch / Liaison Office',
  'Resident Director Coordination',
];

export const COUNTRY_FILTER_OPTIONS = [
  'All Countries',
  'Japan',
  'United States',
  'Singapore',
  'Mauritius',
];

export const LANGUAGE_FILTER_OPTIONS = [
  'All Languages',
  'English',
  'Japanese (Desk Support)',
  'French (Basic Reading)',
  'Hindi',
  'Kannada',
  'Tamil',
  'Telugu',
];

export const CITY_FILTER_OPTIONS = [
  'All Cities',
  'Mumbai',
  'Delhi NCR',
  'Bengaluru',
  'Hyderabad',
  'Chennai',
];
