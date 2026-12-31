import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone, Info } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Button } from '../components/common/Button';
import { PLACEHOLDER_CONTACT } from '../data/siteData';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const topicParam = searchParams.get('topic');

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    country: 'Japan',
    companyName: '',
    assistanceArea:
      topicParam === 'partnerships'
        ? 'Professional Partnerships (CA / CS)'
        : 'New Subsidiary / Company Incorporation',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, business email, and message.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError('Please enter a valid business email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Enquiries & Partnerships"
        title="Contact Our India Market Entry & Setup Team"
        description="Questions about foreign company registration in India, FEMA compliance workflows, or partnering as an independent CA/CS? Submit your enquiry using the preview form below."
        breadcrumb="Contact Us"
      />

      <section className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
          {/* Contact Details Placeholders */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#E4E7EC] bg-white p-6 space-y-5">
              <div>
                <h2 className="font-display text-lg font-bold text-[#102B46]">
                  Editable Contact Placeholders
                </h2>
                <p className="mt-1 text-xs text-[#667085] leading-relaxed">
                  Actual legal entity details, registered office address, phone number,
                  and live mailboxes will be inserted prior to public launch.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F4ED] text-[#9E783B]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#102B46]">
                      Business Enquiries
                    </div>
                    <div className="text-xs text-[#667085] mt-0.5 break-all">
                      {PLACEHOLDER_CONTACT.email}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F4ED] text-[#9E783B]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#102B46]">Telephone</div>
                    <div className="text-xs text-[#667085] mt-0.5">
                      {PLACEHOLDER_CONTACT.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F4ED] text-[#9E783B]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#102B46]">
                      Registered Office
                    </div>
                    <div className="text-xs text-[#667085] mt-0.5">
                      {PLACEHOLDER_CONTACT.legalEntity}
                      <br />
                      {PLACEHOLDER_CONTACT.address}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#C69A55]/40 bg-[#F7F4ED] p-4 flex items-start gap-2.5 text-xs text-[#7D5E29] leading-relaxed">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#9E783B]" />
              <span>
                <strong>Frontend Preview Boundary:</strong> This contact form validates
                inputs and shows a confirmation state in your browser only. It does not
                transmit data to a live backend or email server.
              </span>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF3] text-[#027A48]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="font-display text-2xl font-bold text-[#102B46]">
                  Enquiry Preview Confirmed
                </h2>
                <p className="mx-auto max-w-md text-sm text-[#667085] leading-relaxed">
                  Thank you, <strong>{form.fullName}</strong>. Your enquiry draft for{' '}
                  <strong>{form.assistanceArea}</strong> has been validated locally. No
                  data was transmitted to a backend server in this preview build.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <Button variant="primary" onClick={() => setSubmitted(false)}>
                    Send Another Preview Message
                  </Button>
                  <Button to="/" variant="secondary">
                    Return Home
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#102B46]">
                    Send an Enquiry
                  </h2>
                  <p className="mt-1 text-xs text-[#667085]">
                    All fields marked with * are validated on the frontend.
                  </p>
                </div>

                {error && (
                  <div className="rounded-lg border border-[#FECDCA] bg-[#FEF3F2] px-4 py-2.5 text-xs font-medium text-[#B42318]">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#102B46] mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Kenji Takahashi"
                      className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#102B46] mb-1"
                    >
                      Business Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="name@company.example"
                      className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-country"
                      className="block text-xs font-semibold text-[#102B46] mb-1"
                    >
                      Country
                    </label>
                    <select
                      id="contact-country"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                      className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                    >
                      <option>Japan</option>
                      <option>United States</option>
                      <option>Singapore</option>
                      <option>Mauritius</option>
                      <option>India</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold text-[#102B46] mb-1"
                    >
                      Company Name
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                      placeholder="Company Ltd."
                      className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-area"
                    className="block text-xs font-semibold text-[#102B46] mb-1"
                  >
                    Area of Assistance
                  </label>
                  <select
                    id="contact-area"
                    value={form.assistanceArea}
                    onChange={(e) =>
                      setForm({ ...form, assistanceArea: e.target.value })
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  >
                    <option>New Subsidiary / Company Incorporation</option>
                    <option>FDI Eligibility &amp; FEMA Compliance</option>
                    <option>Foreign Document Readiness &amp; Apostille</option>
                    <option>Banking, Remittance &amp; FC-GPR</option>
                    <option>Ongoing Compliance &amp; FLA Return</option>
                    <option>Professional Partnerships (CA / CS)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#102B46] mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share a brief overview of your business activity, timeline, and questions..."
                    className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  Submit Preview Enquiry
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
