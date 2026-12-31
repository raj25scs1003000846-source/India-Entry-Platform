import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/navigation/Navbar';
import { Footer } from '../components/footer/Footer';
import { useRouteSeoManager } from '../hooks/usePageSeo';

interface MainLayoutProps {
  children: React.ReactNode;
  onReplayIntro: () => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, onReplayIntro }) => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  useRouteSeoManager();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#172536]">
      <Navbar isOverDarkHero={isHome} onOpenOverview={onReplayIntro} />
      <main className="flex-1">{children}</main>
      <Footer onReplayIntro={onReplayIntro} />
    </div>
  );
};
