export interface PageSeoMeta {
  title: string;
  description: string;
  path: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  robots?: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>;
}

export const SITE_NAME = 'India Entry Platform';
export const DEFAULT_CANONICAL_ORIGIN = 'https://indiaentryplatform.example';

export const PAGE_SEO: Record<string, PageSeoMeta> = {
  '/': {
    title: 'India Entry Platform | Enter & Expand Business in India',
    description:
      'Enter and expand your business in India with FDI diagnostics, state location intelligence, incorporation workflows, and independent CA/CS experts.',
    path: '/',
    primaryKeyword: 'india market entry platform',
    secondaryKeywords: [
      'foreign company registration in india',
      'setting up a business in india as a foreigner',
      'india business expansion',
      'how to enter the indian market',
    ],
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is India Entry Platform a law firm or CA firm?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. India Entry Platform is an information, workflow technology, and professional marketplace platform. Formal legal, tax, FEMA advisory, valuation certification, and statutory filings are performed solely by qualified, independent Chartered Accountants (CAs), Company Secretaries (CSs), and advisors whom you engage directly.',
          },
        },
        {
          '@type': 'Question',
          name: 'Which foreign countries does the platform currently focus on?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Priority target corridors include Japan, the United States, Singapore, and Mauritius, with workflows designed to support international businesses expanding into India from global markets.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do I need to visit India in person to incorporate a subsidiary?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'In most cases, foreign directors and parent companies can complete Indian subsidiary registration remotely using notarised and apostilled documents, Digital Signature Certificates (DSCs), and electronic SPICe+ filings.',
          },
        },
      ],
    },
  },
  '/diagnostic': {
    title: 'India Business Feasibility Study & FDI Diagnostic Tool',
    description:
      'Run an interactive India business feasibility study. Assess FDI eligibility, compare Indian states, model import vs manufacturing costs, and check documents.',
    path: '/diagnostic',
    primaryKeyword: 'india business feasibility study',
    secondaryKeywords: [
      'fdi eligibility check india',
      'best indian states for manufacturing',
      'india vs china manufacturing cost',
      'india entry strategy',
    ],
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'India Business Feasibility & FDI Diagnostic',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      description:
        'Interactive India market entry assessment covering FDI eligibility, state-wise location intelligence, international country benchmarking, and financial planning.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
  },
  '/services': {
    title: 'Foreign Company Registration & FEMA Services in India',
    description:
      'Explore foreign company registration, Wholly Owned Subsidiary setup, FEMA/RBI compliance, banking, tax, and document readiness services in India.',
    path: '/services',
    primaryKeyword: 'foreign company registration in india',
    secondaryKeywords: [
      'wholly owned subsidiary india setup',
      'fema compliance services india',
      'indian subsidiary incorporation',
      'foreign document apostille india',
    ],
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Foreign Company Registration & India Market Entry Workflows',
      provider: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      audience: {
        '@type': 'BusinessAudience',
        audienceType: 'Foreign companies, startups, manufacturers, and international investors',
      },
    },
  },
  '/how-it-works': {
    title: 'How to Enter the Indian Market | 7-Stage Setup Guide',
    description:
      'Follow a clear 7-stage roadmap for setting up a business in India—from FDI checks and entity comparison to SPICe+ incorporation, capital infusion, and FC-GPR.',
    path: '/how-it-works',
    primaryKeyword: 'how to enter the indian market',
    secondaryKeywords: [
      'setting up a business in india as a foreigner',
      'indian company incorporation process',
      'branch office vs subsidiary india',
      'fc-gpr filing timeline',
    ],
    ogType: 'website',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How to Enter the Indian Market and Incorporate a Foreign Subsidiary',
      description:
        'A seven-stage workflow guiding foreign businesses from FDI eligibility screening to incorporation, capital infusion, and ongoing FEMA/ROC compliance.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Discover & Assess FDI Eligibility' },
        { '@type': 'HowToStep', position: 2, name: 'Choose Your Indian Business Structure' },
        { '@type': 'HowToStep', position: 3, name: 'Prepare & Apostille Foreign Documents' },
        { '@type': 'HowToStep', position: 4, name: 'Connect with Independent CA / CS Professionals' },
        { '@type': 'HowToStep', position: 5, name: 'Incorporate via SPICe+ & AGILE-PRO-S' },
        { '@type': 'HowToStep', position: 6, name: 'Complete Capital Infusion & RBI FC-GPR Reporting' },
        { '@type': 'HowToStep', position: 7, name: 'Manage Ongoing ROC, GST & FLA Compliance' },
      ],
    },
  },
  '/professionals': {
    title: 'Find CA & CS in India for Foreign Companies | Yaha CA',
    description:
      'Connect with independent Indian Chartered Accountants, Company Secretaries, and FEMA consultants for subsidiary setup, FC-GPR, tax, and ROC compliance.',
    path: '/professionals',
    primaryKeyword: 'indian ca cs services for foreign companies',
    secondaryKeywords: [
      'fema consultant india',
      'chartered accountant for foreign subsidiary',
      'company secretary india incorporation',
      'business setup consultants in india',
    ],
    ogType: 'website',
  },
  '/join-professional': {
    title: 'Join CA & CS Marketplace for Foreign Clients | India Entry',
    description:
      'List your Chartered Accountant or Company Secretary practice on Yaha CA Aayega to serve foreign companies entering India from Japan, US, Singapore & Mauritius.',
    path: '/join-professional',
    primaryKeyword: 'ca cs marketplace india',
    secondaryKeywords: [
      'fema consultant practice listing',
      'cross-border advisory network india',
      'chartered accountant leads foreign clients',
    ],
    ogType: 'website',
  },
  '/resources': {
    title: 'FDI Regulations, FEMA & India Entry Guides | Resources',
    description:
      'Read structured guides on FDI regulations in India, FEMA compliance, SPICe+ incorporation, apostille checklists, and country-specific market entry notes.',
    path: '/resources',
    primaryKeyword: 'fdi regulations in india',
    secondaryKeywords: [
      'india market entry guide',
      'importing products into india iec',
      'india business knowledge centre',
      'fema ndi rules guide',
    ],
    ogType: 'website',
  },
  '/about': {
    title: 'About India Entry Platform | Cross-Border Setup Gateway',
    description:
      'Learn how India Entry Platform combines FDI diagnostics, state-wise location intelligence, and an open CA/CS marketplace to simplify entering India.',
    path: '/about',
    primaryKeyword: 'india market entry consulting platform',
    secondaryKeywords: [
      'foreign investment in india platform',
      'transparent india business setup',
      'yaha ca aayega platform',
    ],
    ogType: 'website',
  },
  '/contact': {
    title: 'Contact India Entry Platform | Setup & FEMA Enquiries',
    description:
      'Contact India Entry Platform for foreign company setup enquiries, market entry assessments, or independent CA/CS marketplace partnerships in India.',
    path: '/contact',
    primaryKeyword: 'business setup consultants in india contact',
    secondaryKeywords: [
      'india entry enquiries',
      'foreign business setup support india',
      'professional partnerships india',
    ],
    ogType: 'website',
  },
  '/dashboard': {
    title: 'Investor Execution Workspace | India Entry Platform',
    description:
      'Manage your saved India business assessment, feasibility outputs, document readiness checklist, and market entry milestones in one workspace.',
    path: '/dashboard',
    primaryKeyword: 'india entry compliance workspace',
    secondaryKeywords: ['saved india business assessment'],
    robots: 'noindex, nofollow',
    ogType: 'website',
  },
  '/privacy-policy': {
    title: 'Privacy & Data Protection Policy | India Entry Platform',
    description:
      'Review how India Entry Platform handles data privacy, cookies, session storage, and cross-border business enquiry information.',
    path: '/privacy-policy',
    primaryKeyword: 'india entry platform privacy policy',
    secondaryKeywords: ['data protection policy'],
    robots: 'noindex, follow',
    ogType: 'website',
  },
  '/terms': {
    title: 'Terms & Conditions | India Entry Platform',
    description:
      'Read the terms and conditions governing the use of India Entry Platform tools, resources, and independent professional marketplace listings.',
    path: '/terms',
    primaryKeyword: 'india entry platform terms',
    secondaryKeywords: ['terms and conditions'],
    robots: 'noindex, follow',
    ogType: 'website',
  },
  '/disclaimer': {
    title: 'Platform Disclaimer | India Entry Platform',
    description:
      'Important legal, tax, FEMA, and regulatory disclaimer regarding provisional content, diagnostics, and sample profiles on India Entry Platform.',
    path: '/disclaimer',
    primaryKeyword: 'india entry platform disclaimer',
    secondaryKeywords: ['fema regulatory disclaimer'],
    robots: 'noindex, follow',
    ogType: 'website',
  },
};
