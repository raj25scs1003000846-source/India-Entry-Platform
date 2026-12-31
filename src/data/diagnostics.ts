export interface DocumentChecklistItem {
  id: string;
  group: 'Foreign Parent & Investor' | 'Indian Incorporation & FEMA Process';
  title: string;
  description: string;
  apostilleRequired: boolean;
  defaultStatus: DocStatus;
  blocks: string;
}

export type DocStatus =
  | 'Not Started'
  | 'Uploaded'
  | 'Under Review'
  | 'Accepted'
  | 'Needs Correction';

export const DOC_STATUS_OPTIONS: DocStatus[] = [
  'Not Started',
  'Uploaded',
  'Under Review',
  'Accepted',
  'Needs Correction',
];

export const INITIAL_DOCUMENT_CHECKLIST: DocumentChecklistItem[] = [
  {
    id: 'doc-coi-parent',
    group: 'Foreign Parent & Investor',
    title: 'Certificate of Incorporation (Parent Company)',
    description: 'Official registration certificate of the investing foreign entity issued by its home-country registry.',
    apostilleRequired: true,
    defaultStatus: 'Accepted',
    blocks: 'SPICe+ & AD Bank KYC',
  },
  {
    id: 'doc-constitution',
    group: 'Foreign Parent & Investor',
    title: 'Constitutional Documents (Charter / Bylaws / Constitution)',
    description: 'Memorandum, Articles, Operating Agreement, or equivalent charter proving authority to invest abroad.',
    apostilleRequired: true,
    defaultStatus: 'Under Review',
    blocks: 'SPICe+ & AD Bank KYC',
  },
  {
    id: 'doc-board-res',
    group: 'Foreign Parent & Investor',
    title: 'Board Resolution for India Subsidiary & Signatory Authority',
    description: 'Authorises incorporation, initial share capital subscription, and designates authorised representatives.',
    apostilleRequired: true,
    defaultStatus: 'Uploaded',
    blocks: 'SPICe+ & Share Allotment',
  },
  {
    id: 'doc-dir-kyc',
    group: 'Foreign Parent & Investor',
    title: 'Director & Authorised Signatory KYC (Passport & Address Proof)',
    description: 'Valid passports, recent residential utility/bank statements (matching spellings across documents).',
    apostilleRequired: true,
    defaultStatus: 'Needs Correction',
    blocks: 'DSC, DIN & SPICe+',
  },
  {
    id: 'doc-ubo',
    group: 'Foreign Parent & Investor',
    title: 'Beneficial Ownership Declaration & LBC Disclosure',
    description: 'Ownership chart tracing to natural-person UBOs, including land-border country threshold confirmation.',
    apostilleRequired: false,
    defaultStatus: 'Uploaded',
    blocks: 'AD Bank & FEMA Compliance',
  },
  {
    id: 'doc-sof',
    group: 'Foreign Parent & Investor',
    title: 'Source-of-Funds Evidence',
    description: 'Recent corporate bank reference or financial summary supporting subscription remittance clarity.',
    apostilleRequired: false,
    defaultStatus: 'Not Started',
    blocks: 'AD Bank Remittance Clearance',
  },
  {
    id: 'doc-valuation',
    group: 'Indian Incorporation & FEMA Process',
    title: 'FMV Valuation Certificate (where applicable)',
    description: 'Valuation report by SEBI-registered merchant banker, CA, or cost accountant (typical ~90-day validity).',
    apostilleRequired: false,
    defaultStatus: 'Not Started',
    blocks: 'Share Allotment & FC-GPR',
  },
  {
    id: 'doc-firc',
    group: 'Indian Incorporation & FEMA Process',
    title: 'FIRC & Bank KYC Report of Remitter',
    description: 'Issued by the Indian AD Category-I bank confirming inward remittance of share subscription funds.',
    apostilleRequired: false,
    defaultStatus: 'Not Started',
    blocks: 'FC-GPR Filing on FIRMS',
  },
  {
    id: 'doc-indian-br',
    group: 'Indian Incorporation & FEMA Process',
    title: 'Indian Entity Board Resolution & Shareholding Pattern',
    description: 'Pre- and post-allotment shareholding table and board resolution approving share allotment within 60 days.',
    apostilleRequired: false,
    defaultStatus: 'Not Started',
    blocks: 'PAS-3 & FC-GPR',
  },
  {
    id: 'doc-cs-cert',
    group: 'Indian Incorporation & FEMA Process',
    title: 'CS Certificate of FEMA & Companies Act Compliance',
    description: 'Mandatory compliance certification signed by an independent practising Company Secretary.',
    apostilleRequired: false,
    defaultStatus: 'Not Started',
    blocks: 'FC-GPR Submission',
  },
  {
    id: 'doc-pas3-fcgpr',
    group: 'Indian Incorporation & FEMA Process',
    title: 'PAS-3 & FC-GPR Filing Attachments',
    description: 'Compiled filing pack attached to RBI FIRMS portal (requires prior Entity Master setup).',
    apostilleRequired: false,
    defaultStatus: 'Not Started',
    blocks: 'Stage 6 Completion / UIN',
  },
];

export const DIAGNOSTIC_SECTORS = [
  { id: 'it-software', label: 'IT, Software, SaaS & Product Engineering', provisionalRoute: 'Automatic Route (Provisional)', note: 'Generally eligible for up to 100% foreign ownership under Automatic Route subject to applicable NDI conditions.' },
  { id: 'consulting', label: 'Management Consulting & Business Services', provisionalRoute: 'Automatic Route (Provisional)', note: 'Generally eligible for Automatic Route; confirm specific regulated profession restrictions (e.g., legal/audit).' },
  { id: 'manufacturing', label: 'Manufacturing & Industrial Engineering', provisionalRoute: 'Automatic Route (Provisional)', note: 'Most manufacturing sectors are broadly open under Automatic Route; verify defence/hazardous exceptions.' },
  { id: 'ecommerce-b2b', label: 'B2B E-Commerce / Wholesale Trading', provisionalRoute: 'Automatic Route (Provisional)', note: 'Subject to specific trading/marketplace operational conditions under FDI Policy.' },
  { id: 'ecommerce-b2c', label: 'Multi-Brand Retail / Inventory B2C E-Commerce', provisionalRoute: 'Government / Restricted (Provisional)', note: 'Subject to strict caps and policy conditions. Requires detailed legal and FEMA review before proceeding.' },
  { id: 'pharma', label: 'Pharmaceuticals & Life Sciences', provisionalRoute: 'Mixed (Greenfield vs Brownfield) — Review Required', note: 'Greenfield and brownfield investments follow different thresholds and approval conditions.' },
  { id: 'financial-services', label: 'Regulated Financial Services / NBFC / Fintech', provisionalRoute: 'Sector-Specific Regulator Review Required', note: 'Other financial services may involve RBI, SEBI, or IRDAI licensing and minimum capitalisation norms.' },
  { id: 'other', label: 'Other Sector / Unsure', provisionalRoute: 'Professional Verification Recommended', note: 'Confirm exact NIC activity code against the current consolidated FDI Policy and FEMA NDI Rules.' },
];

export const DIAGNOSTIC_INVESTMENT_TIERS = [
  { id: 'under-50k', label: 'Under USD 50,000', indicativeCost: 'Illustrative: USD 2,500 – 5,500*', timeline: '5–8 weeks' },
  { id: '50k-250k', label: 'USD 50,000 – USD 250,000', indicativeCost: 'Illustrative: USD 3,500 – 7,500*', timeline: '6–9 weeks' },
  { id: '250k-1m', label: 'USD 250,000 – USD 1M', indicativeCost: 'Illustrative: USD 5,000 – 11,000*', timeline: '6–10 weeks' },
  { id: 'over-1m', label: 'Over USD 1M', indicativeCost: 'Illustrative: Custom Scoped Proposal*', timeline: '8–12+ weeks' },
];
