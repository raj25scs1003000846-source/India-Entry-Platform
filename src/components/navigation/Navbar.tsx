import React, { useEffect, useState, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Building2,
  ShieldCheck,
  FileCheck2,
  Landmark,
  CalendarCheck,
  Users,
  UserPlus,
  Compass,
  Map as MapIcon,
} from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { Button } from '../common/Button';
import { AuthModal, type AuthMode } from '../common/AuthModal';

interface NavbarProps {
  isOverDarkHero?: boolean;
  onOpenOverview?: () => void;
}

const SERVICE_MENU_ITEMS = [
  { label: 'Company Incorporation', desc: 'SPICe+, WOS & LLP setup', to: '/services#company-incorporation', icon: Building2 },
  { label: 'FDI & FEMA Compliance', desc: 'Routes, LBC, FIRMS & FC-GPR', to: '/services#fdi-fema', icon: ShieldCheck },
  { label: 'Foreign Documentation', desc: 'Apostille, KYC & UBO checks', to: '/services#foreign-documentation', icon: FileCheck2 },
  { label: 'Banking & Capital Infusion', desc: 'AD bank, FIRC & allotment', to: '/services#banking-capital', icon: Landmark },
  { label: 'Ongoing Compliance', desc: 'INC-20A, ROC & FLA returns', to: '/services#post-incorporation', icon: CalendarCheck },
];

const PROFESSIONALS_MENU_ITEMS = [
  { label: 'Find a CA / CS Professional', desc: 'Explore the sample marketplace directory', to: '/professionals', icon: Users },
  { label: 'Join as a Professional', desc: 'Onboard as an independent CA or CS', to: '/join-professional', icon: UserPlus },
  { label: 'Start Entry Diagnostic', desc: 'Prepare a scoped project brief first', to: '/diagnostic', icon: Compass },
];

export const Navbar: React.FC<NavbarProps> = ({
  isOverDarkHero = false,
  onOpenOverview,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'professionals' | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<'services' | 'professionals' | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const location = useLocation();
  const dropdownTimerRef = useRef<number | null>(null);

  const openAuth = (mode: AuthMode) => {
    setMobileOpen(false);
    setAuthMode(mode);
    setAuthOpen(true);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  const useTransparent = isOverDarkHero && !scrolled && !mobileOpen;

  const handleEnter = (key: 'services' | 'professionals') => {
    if (dropdownTimerRef.current) window.clearTimeout(dropdownTimerRef.current);
    setOpenDropdown(key);
  };

  const handleLeave = () => {
    dropdownTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13.5px] font-medium transition-colors ${
      useTransparent
        ? isActive
          ? 'text-[#E7C88D]'
          : 'text-white/90 hover:text-white'
        : isActive
        ? 'text-[#102B46] font-semibold'
        : 'text-[#475467] hover:text-[#102B46]'
    }`;

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useTransparent
          ? 'bg-gradient-to-b from-[#0A1B2E]/65 to-transparent border-b border-white/10'
          : 'bg-white/96 backdrop-blur-md border-b border-[#E4E7EC] shadow-[0_1px_12px_rgba(16,43,70,0.06)]'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        {/* Left: Brand */}
        <Link to="/" aria-label="India Entry Platform Home" className="shrink-0">
          <BrandLogo variant={useTransparent ? 'light' : 'dark'} />
        </Link>

        {/* Middle: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Main navigation">
          {onOpenOverview && (
            <button
              type="button"
              onClick={onOpenOverview}
              className={`inline-flex items-center gap-1.5 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                useTransparent
                  ? 'text-[#F3DFB8] hover:text-white'
                  : 'text-[#9E783B] hover:text-[#102B46]'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Overview</span>
            </button>
          )}
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/how-it-works" className={linkClass}>
            How It Works
          </NavLink>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter('services')}
            onMouseLeave={handleLeave}
          >
            <NavLink
              to="/services"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 py-2 ${linkClass({ isActive })}`
              }
              aria-expanded={openDropdown === 'services'}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
              />
            </NavLink>

            {openDropdown === 'services' && (
              <div className="absolute left-1/2 top-full pt-2.5 -translate-x-1/2 w-[340px]">
                <div className="rounded-xl border border-[#E4E7EC] bg-white p-2 shadow-xl">
                  {SERVICE_MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-[#F7F4ED]"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#102B46]/6 text-[#102B46]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-[13px] font-semibold text-[#102B46]">
                            {item.label}
                          </div>
                          <div className="text-[12px] text-[#667085]">{item.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                  <div className="mt-1 border-t border-[#F2F4F7] pt-1.5 px-2.5 pb-1">
                    <Link
                      to="/services"
                      className="text-xs font-semibold text-[#9E783B] hover:text-[#102B46]"
                    >
                      View all 7 service categories →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Professionals Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleEnter('professionals')}
            onMouseLeave={handleLeave}
          >
            <NavLink
              to="/professionals"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 py-2 ${linkClass({ isActive })}`
              }
              aria-expanded={openDropdown === 'professionals'}
            >
              <span>Professionals</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openDropdown === 'professionals' ? 'rotate-180' : ''
                }`}
              />
            </NavLink>

            {openDropdown === 'professionals' && (
              <div className="absolute left-1/2 top-full pt-2.5 -translate-x-1/2 w-[320px]">
                <div className="rounded-xl border border-[#E4E7EC] bg-white p-2 shadow-xl">
                  <div className="px-2.5 pt-1.5 pb-2">
                    <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#9E783B]">
                      “Yaha CA Aayega” Marketplace
                    </span>
                  </div>
                  {PROFESSIONALS_MENU_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-start gap-3 rounded-lg p-2.5 transition hover:bg-[#F7F4ED]"
                      >
                        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#C69A55]/15 text-[#8A672F]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-[13px] font-semibold text-[#102B46]">
                            {item.label}
                          </div>
                          <div className="text-[12px] text-[#667085]">{item.desc}</div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/resources" className={linkClass}>
            Resources
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About Us
          </NavLink>
        </nav>

        {/* Right: Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => openAuth('signin')}
            className={`px-2.5 py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
              useTransparent
                ? 'text-white/90 hover:text-white'
                : 'text-[#475467] hover:text-[#102B46]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => openAuth('signup')}
            className={`rounded-lg border px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap ${
              useTransparent
                ? 'border-white/35 bg-white/8 text-white hover:bg-white/18'
                : 'border-[#D0D5DD] bg-white text-[#102B46] hover:border-[#C69A55] hover:bg-[#F7F4ED]'
            }`}
          >
            Sign Up
          </button>
          <Button
            to="/diagnostic"
            variant={useTransparent ? 'gold' : 'primary'}
            size="sm"
            className="px-4 py-2.5 text-[13.5px]"
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex lg:hidden items-center justify-center rounded-lg p-2.5 transition ${
            useTransparent
              ? 'text-white hover:bg-white/10'
              : 'text-[#102B46] hover:bg-[#F2F4F7]'
          }`}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E4E7EC] bg-white px-5 pb-6 pt-4 shadow-xl max-h-[calc(100vh-74px)] overflow-y-auto">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {onOpenOverview && (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenOverview();
                }}
                className="flex items-center gap-2 rounded-lg px-3 py-3 text-left text-[15px] font-semibold text-[#9E783B] hover:bg-[#F7F4ED] hover:text-[#102B46]"
              >
                <MapIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>India Overview</span>
              </button>
            )}
            <NavLink
              to="/"
              end
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#102B46] hover:bg-[#F7F4ED]"
            >
              Home
            </NavLink>
            <NavLink
              to="/how-it-works"
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#102B46] hover:bg-[#F7F4ED]"
            >
              How It Works
            </NavLink>

            {/* Mobile Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded((prev) => (prev === 'services' ? null : 'services'))
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-medium text-[#102B46] hover:bg-[#F7F4ED]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileExpanded === 'services' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'services' && (
                <div className="ml-3 flex flex-col space-y-1 border-l border-[#E4E7EC] pl-3 pb-2">
                  {SERVICE_MENU_ITEMS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="rounded-md px-2 py-2.5 text-sm text-[#475467] hover:bg-[#F7F4ED] hover:text-[#102B46]"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    to="/services"
                    className="px-2 py-2 text-xs font-semibold text-[#9E783B]"
                  >
                    View all services →
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Professionals Accordion */}
            <div>
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded((prev) =>
                    prev === 'professionals' ? null : 'professionals'
                  )
                }
                className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-medium text-[#102B46] hover:bg-[#F7F4ED]"
              >
                <span>Professionals</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileExpanded === 'professionals' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {mobileExpanded === 'professionals' && (
                <div className="ml-3 flex flex-col space-y-1 border-l border-[#E4E7EC] pl-3 pb-2">
                  {PROFESSIONALS_MENU_ITEMS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="rounded-md px-2 py-2.5 text-sm text-[#475467] hover:bg-[#F7F4ED] hover:text-[#102B46]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/resources"
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#102B46] hover:bg-[#F7F4ED]"
            >
              Resources
            </NavLink>
            <NavLink
              to="/about"
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#102B46] hover:bg-[#F7F4ED]"
            >
              About Us
            </NavLink>
            <NavLink
              to="/contact"
              className="rounded-lg px-3 py-3 text-[15px] font-medium text-[#102B46] hover:bg-[#F7F4ED]"
            >
              Contact Us
            </NavLink>
          </nav>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-[#E4E7EC] pt-4">
            <Button to="/diagnostic" variant="primary" size="lg" className="w-full">
              Get Started — Free Diagnostic
            </Button>
            <div className="grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => openAuth('signin')}
              >
                Sign In
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => openAuth('signup')}
              >
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
    <AuthModal open={authOpen} initialMode={authMode} onClose={() => setAuthOpen(false)} />
    </>
  );
};
