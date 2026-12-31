import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  badge?: React.ReactNode;
  children?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  breadcrumb,
  badge,
  children,
}) => {
  return (
    <section className="relative bg-[#0A1B2E] text-white pt-[118px] pb-14 sm:pb-16 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 subtle-grid-pattern opacity-40" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 85% 25%, rgba(198,154,85,0.16) 0%, transparent 48%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#B6C2D1] mb-5">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-white/35" />
          <span className="text-[#E7C88D] font-medium">{breadcrumb}</span>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D9B67A]">
            <span className="h-px w-5 bg-[#C69A55]" aria-hidden="true" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.15] text-white">
            {title}
          </h1>
          <p className="mt-4 text-[15px] sm:text-base leading-[1.68] text-[#CBD5E1]">
            {description}
          </p>
          {badge && <div className="mt-5">{badge}</div>}
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
};
