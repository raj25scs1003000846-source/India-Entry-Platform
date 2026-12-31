import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, BookOpen, CheckCircle2, Clock, FileText } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { Modal } from '../components/common/Modal';
import { ProvisionalBadge } from '../components/common/SectionHeader';
import {
  RESOURCES,
  RESOURCE_CATEGORIES,
  type ResourceArticle,
} from '../data/resources';

export const ResourcesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'All';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(
    initialCat === 'All' || RESOURCE_CATEGORIES.includes(initialCat as any)
      ? initialCat
      : 'All'
  );
  const [activeArticle, setActiveArticle] = useState<ResourceArticle | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (q) {
        const hay = `${item.title} ${item.summary} ${item.category} ${item.keyPoints.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [query, category]);

  return (
    <div>
      <PageHeader
        eyebrow="India Business Knowledge Centre"
        title="FDI Regulations in India, FEMA Guides & Country Notes"
        description="Structured guides on FDI policy, FEMA compliance, SPICe+ company incorporation, import-export rules (IEC), apostille checklists, and country-specific India market entry notes."
        breadcrumb="Resources"
        badge={
          <ProvisionalBadge
            label="Working Draft Library — Verify Against Current Law"
            className="bg-white/10 text-[#F3DFB8] border-[#C69A55]/45"
          />
        }
      />

      <section className="py-12 sm:py-16 bg-[#F8FAFC] min-h-[60vh]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 space-y-6">
          {/* Search + Category Pills */}
          <div className="rounded-xl border border-[#E4E7EC] bg-white p-5 space-y-4 shadow-sm">
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98A2B3]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search FEMA, FC-GPR, SPICe+, apostille, Japan..."
                aria-label="Search knowledge centre"
                className="w-full rounded-lg border border-[#D0D5DD] pl-9 pr-3 py-2 text-sm focus:border-[#C69A55] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', ...RESOURCE_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold border transition ${
                    category === cat
                      ? 'bg-[#102B46] text-white border-[#102B46]'
                      : 'bg-[#FAFBFD] text-[#475467] border-[#E4E7EC] hover:border-[#C69A55]/70'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs font-medium text-[#667085]">
            Showing <strong className="text-[#102B46]">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'guide' : 'guides'}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article) => (
              <article
                key={article.id}
                onClick={() => setActiveArticle(article)}
                className="group cursor-pointer flex h-full flex-col justify-between rounded-xl border border-[#E4E7EC] bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#C69A55]/70 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#F7F4ED] border border-[#E5DFD3] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-[#7D5E29]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#667085]">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-[17px] font-bold text-[#102B46] group-hover:text-[#9E783B] transition-colors leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#667085]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F2F4F7] flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#102B46]">
                    <BookOpen className="h-3.5 w-3.5 text-[#9E783B]" />
                    Read summary
                  </span>
                  <span className="text-[11px] text-[#98A2B3] truncate max-w-[140px]">
                    {article.effectiveDate}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      <Modal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        title={activeArticle?.title || ''}
        subtitle={activeArticle ? `${activeArticle.category} • ${activeArticle.readTime}` : ''}
      >
        {activeArticle && (
          <div className="space-y-5 text-sm">
            <ProvisionalBadge label={activeArticle.reviewStatus} />
            <p className="text-[#475467] leading-relaxed">{activeArticle.summary}</p>

            <div>
              <h3 className="font-display text-sm font-bold text-[#102B46] mb-2.5">
                Key Working Reference Points
              </h3>
              <ul className="space-y-2 text-[#344054]">
                {activeArticle.keyPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#9E783B] mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] p-4 space-y-1.5 text-xs text-[#475467]">
              <div className="flex items-center gap-1.5 font-semibold text-[#102B46] mb-1">
                <FileText className="h-3.5 w-3.5 text-[#9E783B]" />
                Centralised Knowledge Governance Metadata
              </div>
              <p><strong>Source Authority:</strong> {activeArticle.sourceAuthority}</p>
              <p><strong>Reference / Notification:</strong> {activeArticle.reference}</p>
              <p><strong>Effective Date:</strong> {activeArticle.effectiveDate}</p>
              <p><strong>Review Status:</strong> {activeArticle.reviewStatus}</p>
              <p><strong>Reviewer:</strong> [Pending Qualified CA/CS Sign-Off]</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
