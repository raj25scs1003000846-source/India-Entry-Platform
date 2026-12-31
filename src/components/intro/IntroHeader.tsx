import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { SkipIntroButton } from './SkipIntroButton';
import type { AuthMode } from '../common/AuthModal';

interface IntroHeaderProps {
  onSkip: () => void;
  onJumpToSection: (sectionId: string) => void;
  onOpenAuth: (mode: AuthMode) => void;
  showSkip?: boolean;
}

const NAV_LINKS = [
  { id: 'business-assessment', label: 'Business Assessment' },
  { id: 'business-explorer', label: 'Explore Industries' },
  { id: 'metro-cities', label: 'Metro Hubs' },
  { id: 'journey-path', label: '7-Stage Journey' },
];

export const IntroHeader: React.FC<IntroHeaderProps> = ({
  onSkip,
  onJumpToSection,
  onOpenAuth,
  showSkip = true,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onJumpToSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#102B46]/12 bg-[#F7F4ED]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1340px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('unified-hero')}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69A55] rounded-lg"
          aria-label="India Entry Platform overview top"
        >
          <BrandLogo variant="dark" />
        </button>

        {/* Desktop Anchor Navigation */}
        <nav
          aria-label="Landing page sections"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="text-[13.5px] font-medium text-[#244D73] transition-colors hover:text-[#102B46] whitespace-nowrap"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop Auth + Enter Site Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onOpenAuth('signin')}
            className="rounded-lg px-3 py-2 text-[13px] font-medium text-[#102B46] transition-colors hover:bg-[#102B46]/6 whitespace-nowrap"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => onOpenAuth('signup')}
            className="rounded-lg border border-[#102B46]/25 bg-white px-3.5 py-2 text-[13px] font-semibold text-[#102B46] transition hover:border-[#C69A55] hover:bg-[#FAF7F0] whitespace-nowrap"
          >
            Sign Up
          </button>
          {showSkip && (
            <SkipIntroButton onClick={onSkip} label="Full Site" className="py-2 px-3.5" />
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-[#102B46] transition hover:bg-[#102B46]/8"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#102B46]/12 bg-[#FAF8F3] px-5 pb-5 pt-3 shadow-lg">
          <nav className="flex flex-col space-y-1" aria-label="Mobile landing navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="rounded-lg px-3 py-2.5 text-left text-[15px] font-medium text-[#102B46] transition hover:bg-white"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-[#102B46]/10 pt-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('signin');
                }}
                className="rounded-lg border border-[#102B46]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#102B46]"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth('signup');
                }}
                className="rounded-lg bg-[#102B46] px-3 py-2.5 text-xs font-semibold text-[#F7F4ED]"
              >
                Sign Up
              </button>
            </div>
            {showSkip && (
              <SkipIntroButton
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSkip();
                }}
                label="Enter Main Platform"
                className="w-full justify-center py-2.5"
              />
            )}
          </div>
        </div>
      )}
    </header>
  );
};
