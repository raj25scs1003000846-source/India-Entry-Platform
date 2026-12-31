import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { ProvisionalBadge } from '../components/common/SectionHeader';
import { PLACEHOLDER_CONTACT } from '../data/siteData';

const DraftNotice: React.FC = () => (
  <div className="mb-8 rounded-xl border border-[#C69A55]/45 bg-[#F7F4ED] p-4 flex items-start gap-3 text-xs sm:text-[13px] text-[#7D5E29]">
    <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5 text-[#9E783B]" />
    <div>
      <strong>Draft Requiring Legal Review:</strong> This page is an editable template
      prepared for product-architecture preview only. All bracketed placeholders must be
      completed and reviewed by qualified legal counsel before live production launch.
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC = () => (
  <div>
    <PageHeader
      eyebrow="Legal Documentation (Draft)"
      title="Privacy & Data Protection Policy"
      description="Structured draft covering personal data handling, cross-border considerations, cookie notice, and editable controller placeholders."
      breadcrumb="Privacy Policy"
      badge={
        <ProvisionalBadge
          label="Draft — Pending Legal Counsel Review"
          className="bg-white/10 text-[#F3DFB8] border-[#C69A55]/45"
        />
      }
    />
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8 prose-custom space-y-8 text-sm leading-relaxed text-[#475467]">
        <DraftNotice />

        <div>
          <h2 className="font-display text-xl font-bold text-[#102B46]">1. Data Controller &amp; Entity Details</h2>
          <p className="mt-2">
            Operator / Legal Entity: <strong>{PLACEHOLDER_CONTACT.legalEntity}</strong>
            <br />
            Registered Address: {PLACEHOLDER_CONTACT.address}
            <br />
            Privacy / Grievance Officer Email: [Editable Placeholder: privacy@indiaentryplatform.example]
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-[#102B46]">2. Information Collected (Future Production Scope)</h2>
          <p className="mt-2">
            In this frontend preview, no personal data or uploaded documents are transmitted
            to a live server. In production, categories may include account contact data,
            company incorporation details, KYC/apostille documents submitted to workspaces,
            and technical logs.
          </p>
        </div>

        <div id="data-protection" className="scroll-mt-28">
          <h2 className="font-display text-xl font-bold text-[#102B46]">3. Storage, Cross-Border Transfers &amp; Security</h2>
          <p className="mt-2">
            [Placeholder: Specify Indian data-storage architecture, cross-border transfer
            safeguards, encryption standards, access controls, and subprocessors list under
            applicable Indian Digital Personal Data Protection (DPDP) and international
            privacy obligations.]
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-[#102B46]">4. Retention Periods</h2>
          <p className="mt-2">
            [Placeholder: Define exact retention timelines for diagnostic data, inquiry
            records, statutory document vaults, and deletion request procedures.]
          </p>
        </div>

        <div id="cookies" className="scroll-mt-28">
          <h2 className="font-display text-xl font-bold text-[#102B46]">5. Cookie &amp; Session Storage Policy</h2>
          <p className="mt-2">
            This frontend preview uses lightweight browser session storage solely to
            remember whether the opening introduction animation has already played during
            your current session. [Placeholder: Add analytics/consent preferences before
            enabling third-party scripts.]
          </p>
        </div>
      </div>
    </section>
  </div>
);

export const TermsPage: React.FC = () => (
  <div>
    <PageHeader
      eyebrow="Legal Documentation (Draft)"
      title="Terms and Conditions"
      description="Draft terms framing platform usage, marketplace interactions, independent professional engagements, intellectual property, and liability limits."
      breadcrumb="Terms & Conditions"
      badge={
        <ProvisionalBadge
          label="Draft — Pending Legal Counsel Review"
          className="bg-white/10 text-[#F3DFB8] border-[#C69A55]/45"
        />
      }
    />
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8 space-y-7 text-sm leading-relaxed text-[#475467]">
        <DraftNotice />

        {[
          {
            title: '1. Platform Usage',
            body: 'India Entry Platform provides structured informational resources, workflow tools, and a discovery interface connecting users with independent professionals. Access is governed by [Legal Entity Name] under applicable laws of [Jurisdiction Placeholder].',
          },
          {
            title: '2. Account Responsibilities',
            body: '[Placeholder: Define account security, accurate company/investor disclosures, authorised signatory representation, and prohibited conduct.]',
          },
          {
            title: '3. Marketplace Interactions',
            body: 'The platform facilitates introductions and scope comparisons between prospective clients and independent Chartered Accountants (CAs), Company Secretaries (CSs), and advisors. The platform does not guarantee acceptance, pricing, or regulatory outcomes.',
          },
          {
            title: '4. Professional Engagement',
            body: 'All formal advisory, valuation certificates, tax filings, FEMA reporting, and statutory certifications are delivered solely under separate engagement letters between the client and the chosen independent professional, who retains full professional responsibility and indemnity.',
          },
          {
            title: '5. Payments & Refunds',
            body: '[Placeholder: Specify milestone payment structure, escrow arrangements (if enabled), platform facilitation fees vs professional fees, statutory government fee pass-throughs, and refund/cancellation terms.]',
          },
          {
            title: '6. Intellectual Property',
            body: 'All original platform interface designs, copywriting, workflow diagrams, and brand assets remain the property of [Legal Entity Name]. Third-party trademarks and statutory forms belong to their respective owners.',
          },
          {
            title: '7. Liability Limitations & Dispute Handling',
            body: '[Placeholder: Add counsel-reviewed limitation of liability, indemnification clauses, governing law, dispute resolution / arbitration forum, and amendment procedures.]',
          },
        ].map((sec) => (
          <div key={sec.title}>
            <h2 className="font-display text-xl font-bold text-[#102B46]">{sec.title}</h2>
            <p className="mt-2">{sec.body}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const DisclaimerPage: React.FC = () => (
  <div>
    <PageHeader
      eyebrow="Regulatory Safeguards"
      title="Platform Disclaimer"
      description="Important boundaries regarding regulatory information, diagnostic tools, mock preview data, and independent professional responsibility."
      breadcrumb="Disclaimer"
    />
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8 space-y-6 text-sm leading-relaxed text-[#475467]">
        <DraftNotice />

        <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#102B46]">
            Information &amp; Technology Facilitation Only
          </h2>
          <p>
            India Entry Platform is an information, workflow coordination, and professional
            discovery platform. It is not a law firm, Chartered Accountancy firm, Company
            Secretary practice, SEBI-registered merchant banker, or government agency.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#102B46]">
            No Formal Legal, Tax, or FEMA Advice
          </h2>
          <p>
            Content, checklists, country briefs, entity comparisons, cost ranges, and
            preliminary diagnostic results are provided for general planning and educational
            purposes only. They must never be treated as final legal opinions, investment
            approvals, tax rulings, or FEMA compliance determinations.
          </p>

          <h2 className="font-display text-xl font-bold text-[#102B46] pt-2">
            Regulatory Changes &amp; Provisional Content
          </h2>
          <p>
            Indian foreign investment rules — including FEMA Non-Debt Instruments (NDI)
            Rules, consolidated FDI Policy, Press Notes, LBC beneficial ownership tests,
            Companies Act forms, and RBI reporting requirements — are subject to periodic
            amendment. References in this frontend build (including Press Note 2 / May 2026
            notes) are provisional draft summaries pending professional verification.
          </p>

          <h2 className="font-display text-xl font-bold text-[#102B46] pt-2">
            Independent Professional Responsibility
          </h2>
          <p>
            Formal advisory, certifications, filings (including SPICe+, FIRMS Entity Master,
            FC-GPR, FC-TRS, Form CN, and FLA returns), and legal representations must be
            verified and executed by appropriately qualified, independently engaged
            professionals.
          </p>
        </div>
      </div>
    </section>
  </div>
);
