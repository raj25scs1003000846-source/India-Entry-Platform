import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  ShieldCheck,
  Briefcase,
  Globe2,
  FileText,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';

const BENEFITS = [
  {
    icon: Globe2,
    title: 'Structured International Briefs',
    desc: 'Receive pre-qualified inquiries from Japan, USA, Singapore, and Mauritius founders complete with preliminary diagnostic and document-readiness context.',
  },
  {
    icon: ClipboardList,
    title: 'Less Unpaid Document Chasing',
    desc: 'Built-in apostille, KYC, and beneficial ownership checklists help clients prepare filing-ready packs before billing-critical work starts.',
  },
  {
    icon: Briefcase,
    title: 'Independent Practice Control',
    desc: 'Define your own service scopes, engagement letters, fee quotations, and milestone schedules under your practice’s own professional indemnity.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Audit Trail',
    desc: 'Future workspace design keeps comments, approved drafts, FIRC proofs, and FC-GPR acknowledgements organised in one place.',
  },
];

const CREDENTIAL_CATEGORIES = [
  'Professional Membership Proof (ICAI / ICSI / Bar Council as applicable)',
  'Certificate of Practice (COP) verification details',
  'Firm profile, office jurisdiction & team languages',
  'Illustrative scope of foreign-subsidiary, FEMA, FC-GPR, or FLA work',
  'Conflict-of-interest & independent professional indemnity acknowledgement',
];

export const JoinProfessionalPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    designation: 'Chartered Accountant (CA)',
    city: 'Mumbai',
    expertise: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="“Yaha CA Aayega” — Partner Onboarding"
        title="Join Our CA & CS Marketplace for Foreign Clients"
        description="Connect your Chartered Accountant or Company Secretary practice with foreign businesses entering India from Japan, the US, Singapore, and Mauritius (preview onboarding flow)."
        breadcrumb="Join as a Professional"
      />

      {/* Benefits */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <SectionHeader
            eyebrow="Why Partner"
            title="Designed for Cross-Border Advisory Practices"
            description="A transparent platform layer that streamlines pre-engagement readiness while leaving statutory advice and filings entirely with independent professionals."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#102B46] text-[#D9B67A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#102B46]">
                    {b.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Profile Setup Preview + Credentials */}
      <section id="guidelines" className="py-16 sm:py-20 bg-[#F7F4ED] border-y border-[#E5DFD3]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow="Onboarding Standards"
              title="Required Credential Categories"
              description="Before live marketplace listings are marked verified, the onboarding workflow will collect and review the following categories:"
            />
            <ul className="space-y-3">
              {CREDENTIAL_CATEGORIES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg border border-[#E5DFD3] bg-white p-4 text-sm text-[#172536]"
                >
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#9E783B] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-[#C69A55]/40 bg-white p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#8A672F]">
                <FileText className="h-4 w-4" />
                Sample Profile Card Preview
              </div>
              <p className="mt-2 text-xs text-[#667085] leading-relaxed">
                Onboarded professionals showcase practice city, jurisdictions served
                (Japan / USA / Singapore / Mauritius), languages supported, standardised
                scope packages (Incorporation Only, +Bank/+FC-GPR, Year-1 Compliance), and
                milestone fee ranges — subject to professional code-of-conduct rules.
              </p>
            </div>
          </div>

          {/* Expression of Interest Form (Frontend Preview) */}
          <div className="lg:col-span-6 rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF3] text-[#027A48]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#102B46]">
                  Onboarding Preview Recorded Locally
                </h3>
                <p className="mx-auto max-w-md text-sm text-[#667085] leading-relaxed">
                  Thank you for exploring the CA/CS onboarding flow. Because this is a
                  frontend-only preview build, no application was sent to a live server.
                </p>
                <Button variant="primary" onClick={() => setSubmitted(false)}>
                  Reset Form
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#102B46]">
                    Register Cohort Interest (Preview)
                  </h3>
                  <p className="mt-1 text-xs text-[#667085]">
                    Frontend simulation only — submissions are not delivered to a backend.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#102B46] mb-1">
                    Full Name / Practice Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Sample Advisory LLP"
                    className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#102B46] mb-1">
                      Work Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="partner@practice.example"
                      className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#102B46] mb-1">
                      Primary Qualification
                    </label>
                    <select
                      value={form.designation}
                      onChange={(e) => setForm({ ...form, designation: e.target.value })}
                      className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                    >
                      <option>Chartered Accountant (CA)</option>
                      <option>Company Secretary (CS)</option>
                      <option>Combined CA &amp; CS Practice</option>
                      <option>Corporate Law / FEMA Advisor</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#102B46] mb-1">
                    Primary Practice City
                  </label>
                  <select
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  >
                    <option>Mumbai</option>
                    <option>Delhi NCR</option>
                    <option>Bengaluru</option>
                    <option>Hyderabad</option>
                    <option>Chennai</option>
                    <option>Other Indian City</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#102B46] mb-1">
                    Foreign Subsidiary &amp; FEMA Focus Areas *
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.expertise}
                    onChange={(e) => setForm({ ...form, expertise: e.target.value })}
                    placeholder="Briefly describe experience with WOS incorporation, FC-GPR, FLA, or specific country desks..."
                    className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Preview Onboarding Submission
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
