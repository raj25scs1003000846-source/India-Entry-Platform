import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, RotateCcw, Globe2, Mail, Linkedin, Share2 } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { PLACEHOLDER_CONTACT } from '../../data/siteData';

interface FooterProps {
  onReplayIntro: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A1B2E] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo variant="light" />
            <p className="max-w-sm text-sm leading-relaxed text-[#B6C2D1]">
              An international business-entry platform combining guided India-entry
              diagnostics, FEMA and incorporation workflows, document readiness tools,
              and an open marketplace of independent Chartered Accountants and Company
              Secretaries.
            </p>

            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-3.5 max-w-sm">
              <p className="text-[11.5px] leading-relaxed text-[#CBD5E1]">
                <span className="font-semibold text-[#D9B67A]">Frontend Preview Notice:</span>{' '}
                Information, checklists, and diagnostic outputs on this site are
                provisional and do not constitute formal legal, tax, or FEMA advice.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-[#E2E8F0] transition hover:border-[#C69A55]/70 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#D9B67A]" />
                Replay Introduction
              </button>

              <div className="flex items-center gap-2" aria-label="Social media placeholders">
                {[
                  { label: 'LinkedIn (Placeholder)', icon: Linkedin },
                  { label: 'Global Portal (Placeholder)', icon: Globe2 },
                  { label: 'Email (Placeholder)', icon: Mail },
                  { label: 'Share (Placeholder)', icon: Share2 },
                ].map(({ label, icon: Icon }) => (
                  <Link
                    key={label}
                    to="/contact"
                    title={label}
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-[#B6C2D1] transition hover:border-[#C69A55]/60 hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9B67A] mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/diagnostic" className="hover:text-white transition-colors">
                  Eligibility Diagnostic
                </Link>
              </li>
              <li>
                <Link to="/professionals" className="hover:text-white transition-colors">
                  Professional Marketplace
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9B67A] mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/resources" className="hover:text-white transition-colors">
                  Knowledge Centre
                </Link>
              </li>
              <li>
                <Link to="/resources?cat=Country-Specific" className="hover:text-white transition-colors">
                  Country Guides
                </Link>
              </li>
              <li>
                <Link to="/diagnostic?tab=documents" className="hover:text-white transition-colors">
                  Document Checklists
                </Link>
              </li>
              <li>
                <Link to="/resources?cat=FEMA" className="hover:text-white transition-colors">
                  Regulatory Updates
                </Link>
              </li>
              <li>
                <Link to="/#faqs" className="hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Professionals & Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9B67A] mb-4">
              Professionals
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/professionals" className="hover:text-white transition-colors">
                  Find a CA / CS
                </Link>
              </li>
              <li>
                <Link to="/join-professional" className="hover:text-white transition-colors">
                  Join as a Professional
                </Link>
              </li>
              <li>
                <Link to="/join-professional#guidelines" className="hover:text-white transition-colors">
                  Professional Guidelines
                </Link>
              </li>
            </ul>

            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9B67A] mt-7 mb-3.5">
              Legal
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="hover:text-white transition-colors">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy#cookies" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy#data-protection" className="hover:text-white transition-colors">
                  Data Protection Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D9B67A] mb-4">
              Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/contact?topic=business" className="hover:text-white transition-colors">
                  Business Enquiries
                </Link>
              </li>
              <li>
                <Link to="/contact?topic=partnerships" className="hover:text-white transition-colors">
                  Professional Partnerships
                </Link>
              </li>
            </ul>
            <div className="mt-5 space-y-2 text-[11.5px] leading-relaxed text-[#94A3B8]">
              <p>{PLACEHOLDER_CONTACT.legalEntity}</p>
              <p>{PLACEHOLDER_CONTACT.address}</p>
              <p>{PLACEHOLDER_CONTACT.email}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#94A3B8]">
            © {PLACEHOLDER_CONTACT.copyrightYear} India Entry Platform. Draft frontend build —
            all contact &amp; legal entity details are editable placeholders.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#E2E8F0] transition hover:border-[#C69A55]/70 hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#D9B67A]" />
          </button>
        </div>
      </div>
    </footer>
  );
};
