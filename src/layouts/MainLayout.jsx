import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ScrollProgress } from '../components/ScrollProgress';
import { BackToTop } from '../components/BackToTop';

export const MainLayout = () => {
  const location = useLocation();

  // Scroll restoration: anchor on home, top on route change.
  useEffect(() => {
    const { pathname, hash } = location;
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        // small delay so layout settles
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
        return;
      }
    }
    if (pathname !== '/') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location]);

  return (
    <div className="relative flex min-h-screen flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1 pt-16 sm:pt-[72px]">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};
