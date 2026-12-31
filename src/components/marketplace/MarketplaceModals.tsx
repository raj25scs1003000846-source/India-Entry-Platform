import React, { useState } from 'react';
import { CheckCircle2, Globe2, Languages, MapPin, ShieldAlert } from 'lucide-react';
import type { SampleProfessional } from '../../data/professionals';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';

interface MarketplaceModalsProps {
  profileTarget: SampleProfessional | null;
  quoteTarget: SampleProfessional | null;
  onCloseProfile: () => void;
  onCloseQuote: () => void;
  onOpenQuoteFromProfile: (prof: SampleProfessional) => void;
}

export const MarketplaceModals: React.FC<MarketplaceModalsProps> = ({
  profileTarget,
  quoteTarget,
  onCloseProfile,
  onCloseQuote,
  onOpenQuoteFromProfile,
}) => {
  const [formState, setFormState] = useState({
    fullName: '',
    email: '',
    country: 'Japan',
    packageName: 'Incorporation + Bank + FC-GPR',
    brief: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCloseQuote = () => {
    setSubmitted(false);
    onCloseQuote();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* View Profile Modal */}
      <Modal
        open={Boolean(profileTarget)}
        onClose={onCloseProfile}
        title={profileTarget?.displayName || 'Professional Profile'}
        subtitle={profileTarget ? `${profileTarget.firmLabel} • ${profileTarget.role}` : ''}
      >
        {profileTarget && (
          <div className="space-y-5 text-sm">
            <div className="rounded-lg border border-[#C69A55]/40 bg-[#F7F4ED] p-3.5 text-xs text-[#7D5E29] flex items-start gap-2.5">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <span>
                <strong>Sample Marketplace Profile:</strong> This listing is
                illustrative mock data for frontend preview. No real CA/CS membership
                numbers, client reviews, or credentials are asserted or verified yet.
              </span>
            </div>

            <p className="text-[#475467] leading-relaxed">{profileTarget.summary}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg border border-[#E4E7EC] p-3.5">
                <div className="text-[#667085] font-medium flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#9E783B]" /> Location
                </div>
                <div className="mt-1 font-semibold text-[#102B46]">{profileTarget.city}</div>
              </div>
              <div className="rounded-lg border border-[#E4E7EC] p-3.5">
                <div className="text-[#667085] font-medium flex items-center gap-1.5">
                  <Globe2 className="h-3.5 w-3.5 text-[#9E783B]" /> Countries Served
                </div>
                <div className="mt-1 font-semibold text-[#102B46]">
                  {profileTarget.countriesServed.join(', ')}
                </div>
              </div>
              <div className="rounded-lg border border-[#E4E7EC] p-3.5">
                <div className="text-[#667085] font-medium flex items-center gap-1.5">
                  <Languages className="h-3.5 w-3.5 text-[#9E783B]" /> Languages
                </div>
                <div className="mt-1 font-semibold text-[#102B46]">
                  {profileTarget.languages.join(', ')}
                </div>
              </div>
              <div className="rounded-lg border border-[#E4E7EC] p-3.5">
                <div className="text-[#667085] font-medium">Credential Field</div>
                <div className="mt-1 font-semibold text-[#102B46]">
                  {profileTarget.credentialPlaceholder}
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold text-[#102B46] mb-2.5">
                Illustrative Standardised Scope Packages
              </h4>
              <div className="space-y-2.5">
                {profileTarget.indicativeScopePackages.map((pkg) => (
                  <div
                    key={pkg.name}
                    className="rounded-lg border border-[#E4E7EC] bg-[#FAFBFD] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <div>
                      <div className="font-semibold text-[#102B46]">{pkg.name}</div>
                      <div className="text-xs text-[#667085] mt-0.5">{pkg.scope}</div>
                    </div>
                    <span className="shrink-0 rounded-md bg-white border border-[#E4E7EC] px-2.5 py-1 text-[11px] font-semibold text-[#7D5E29]">
                      {pkg.indicativeRange}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <Button
                variant="primary"
                className="flex-1"
                onClick={() => {
                  const target = profileTarget;
                  onCloseProfile();
                  onOpenQuoteFromProfile(target);
                }}
              >
                Request a Sample Quote
              </Button>
              <Button variant="secondary" onClick={onCloseProfile}>
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Request a Quote Modal */}
      <Modal
        open={Boolean(quoteTarget)}
        onClose={handleCloseQuote}
        title="Request a Scoped Quotation (Preview)"
        subtitle={quoteTarget ? `To: ${quoteTarget.displayName}` : ''}
      >
        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF3] text-[#027A48]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h4 className="font-display text-lg font-bold text-[#102B46]">
              Preview Quote Request Captured Locally
            </h4>
            <p className="mx-auto max-w-md text-sm text-[#667085] leading-relaxed">
              This is a frontend simulation. No message has been transmitted to a live
              backend or external professional yet. In production, this brief routes
              inside the shared workspace for formal engagement review.
            </p>
            <Button variant="primary" onClick={handleCloseQuote}>
              Return to Marketplace
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <div className="rounded-lg bg-[#F7F4ED] border border-[#E5DFD3] px-3.5 py-2.5 text-xs text-[#7D5E29]">
              <strong>Demo Mode:</strong> Submissions stay in your browser only — no live
              email or backend delivery occurs in this phase.
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Full Name *
                </label>
                <input
                  required
                  type="text"
                  value={formState.fullName}
                  onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                  placeholder="Alex Sato"
                  className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Business Email *
                </label>
                <input
                  required
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="name@company.example"
                  className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Parent Company Country
                </label>
                <select
                  value={formState.country}
                  onChange={(e) => setFormState({ ...formState, country: e.target.value })}
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option>Japan</option>
                  <option>United States</option>
                  <option>Singapore</option>
                  <option>Mauritius</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#102B46] mb-1">
                  Preferred Scope Package
                </label>
                <select
                  value={formState.packageName}
                  onChange={(e) =>
                    setFormState({ ...formState, packageName: e.target.value })
                  }
                  className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
                >
                  <option>Incorporation Only</option>
                  <option>Incorporation + Bank + FC-GPR</option>
                  <option>Full Year-1 Compliance</option>
                  <option>FEMA / FLA / Transfer Pricing Specific</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#102B46] mb-1">
                Brief Project Description *
              </label>
              <textarea
                required
                rows={3}
                value={formState.brief}
                onChange={(e) => setFormState({ ...formState, brief: e.target.value })}
                placeholder="e.g., WOS incorporation + first FC-GPR for a Singapore parent in IT services..."
                className="w-full rounded-lg border border-[#D0D5DD] px-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2.5 pt-2">
              <Button type="button" variant="secondary" onClick={handleCloseQuote}>
                Cancel
              </Button>
              <Button type="submit" variant="primary">
                Preview Submission
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
};
