import React, { useMemo, useRef, useState, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { INTERNATIONAL_COUNTRIES } from '../../data/intelligenceData';

interface SearchableCountrySelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
}

export const SearchableCountrySelect: React.FC<SearchableCountrySelectProps> = ({
  id = 'country-origin',
  value,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INTERNATIONAL_COUNTRIES;
    return INTERNATIONAL_COUNTRIES.filter((c) => c.toLowerCase().includes(q));
  }, [query]);

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((p) => !p)}
        className="flex w-full items-center justify-between rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-left text-sm text-[#172536] transition hover:border-[#C69A55] focus:border-[#C69A55] focus:outline-none"
      >
        <span className="truncate">{value || 'Select country of origin'}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#667085] transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-40 rounded-xl border border-[#E4E7EC] bg-white p-2 shadow-xl">
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#98A2B3]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country..."
              aria-label="Search country"
              className="w-full rounded-lg border border-[#E4E7EC] bg-[#FAFBFD] pl-8 pr-3 py-1.5 text-xs focus:border-[#C69A55] focus:outline-none"
            />
          </div>
          <ul
            role="listbox"
            className="max-h-52 overflow-y-auto divide-y divide-[#F2F4F7]"
          >
            {filtered.length > 0 ? (
              filtered.map((country) => {
                const selected = country === value;
                return (
                  <li key={country}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onChange(country);
                        setOpen(false);
                        setQuery('');
                      }}
                      className={`w-full rounded-md px-3 py-2 text-left text-xs transition ${
                        selected
                          ? 'bg-[#102B46] font-semibold text-white'
                          : 'text-[#344054] hover:bg-[#F7F4ED]'
                      }`}
                    >
                      {country}
                    </button>
                  </li>
                );
              })
            ) : (
              <li className="px-3 py-3 text-center text-xs text-[#667085]">
                No matching countries
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
