import React from 'react';
import {
  Building2,
  ShieldCheck,
  FileCheck2,
  Landmark,
  CalendarCheck,
  Calculator,
  Briefcase,
  Scale,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Button } from '../components/common/Button';
import { ProvisionalBadge } from '../components/common/SectionHeader';
import { SERVICES } from '../data/siteData';

const ICONS = {
  Building2,
  ShieldCheck,
  Scale,
  FileCheck2,
  Landmark,
  CalendarCheck,
  Calculator,
  Briefcase,
};

export const ServicesPage: React.FC = () => {
  return (
    <div>
      <PageHeader
        eyebrow="Seven Core Service Categories"
        title="Foreign Company Registration & FEMA Compliance Services"
        description="Explore end-to-end Wholly Owned Subsidiary setup, SPICe+ incorporation, FEMA/RBI reporting, document apostille, banking, and tax workflows for foreign companies entering India."
        breadcrumb="Services"
        badge={
          <ProvisionalBadge
            label="Indicative Timelines — Final Scope Confirmed by Engaged Professional"
            className="bg-white/10 text-[#F3DFB8] border-[#C69A55]/45"
          />
        }
      />

      {/* Quick Jump Nav */}
      <div className="sticky top-[74px] z-30 border-b border-[#E4E7EC] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 py-3 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            {SERVICES.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="rounded-lg border border-[#E4E7EC] bg-[#FAFBFD] px-3 py-1.5 text-xs font-medium text-[#344054] transition hover:border-[#C69A55] hover:text-[#102B46]"
              >
                {svc.category}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Service Sections */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-8">
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.iconName];
            return (
              <article
                id={service.id}
                key={service.id}
                className="scroll-mt-36 rounded-2xl border border-[#E4E7EC] bg-white p-6 sm:p-8 shadow-[0_4px_20px_rgba(16,43,70,0.03)]"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102B46] text-[#D9B67A]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9E783B]">
                          0{index + 1} / {service.category}
                        </span>
                        <h2 className="font-display text-2xl font-bold text-[#102B46] leading-tight">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-[15px] leading-relaxed text-[#475467]">
                      {service.fullDescription}
                    </p>

                    <div className="inline-flex items-center gap-2 rounded-lg bg-[#F7F4ED] border border-[#E5DFD3] px-3.5 py-2 text-xs text-[#7D5E29]">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>Indicative timeline:</strong> {service.indicativeTimeline}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-2">
                      <Button to="/diagnostic" variant="primary" size="sm" withArrow>
                        Assess Requirements
                      </Button>
                      <Button to="/professionals" variant="secondary" size="sm">
                        Find a Specialist
                      </Button>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-4">
                    <div className="rounded-xl border border-[#E4E7EC] bg-[#FAFBFD] p-5">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#102B46] mb-3">
                        Typical Scope &amp; Deliverables
                      </h3>
                      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-sm text-[#344054]">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9E783B] mt-0.5" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-[13px]">
                      <div className="rounded-xl border border-[#E4E7EC] bg-white p-4">
                        <div className="font-semibold text-[#102B46] mb-1">
                          Platform Technology Role
                        </div>
                        <p className="text-[#667085] leading-relaxed">
                          {service.platformRole}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#E5DFD3] bg-[#F7F4ED]/65 p-4">
                        <div className="font-semibold text-[#102B46] mb-1">
                          Independent CA / CS Role
                        </div>
                        <p className="text-[#344054] leading-relaxed">
                          {service.professionalRole}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
