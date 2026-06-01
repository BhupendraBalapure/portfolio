import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiTerminal } from 'react-icons/fi';
import { ThemeToggle } from './ThemeToggle';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { Button } from './ui/Button';

const links = [
  { id: 'home', label: '/home' },
  { id: 'about', label: '/about-me' },
  { id: 'skills', label: '/skills' },
  { id: 'projects', label: '/projects' },
  { id: 'services', label: '/services' },
  { id: 'team', label: '/team' },
  { id: 'contact', label: '/contacts' },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const activeIds = links.map((l) => l.id);
  const active = useScrollSpy(activeIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const go = (id) => {
    setOpen(false);
    if (!isHome) {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-term-line bg-term-bg/85 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <div className="container-page flex h-14 items-center justify-between gap-4 sm:h-16">
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5"
          aria-label="Bhupendra Balapure"
        >
          <span className="relative inline-flex h-8 w-8 items-center justify-center border border-accent/60 bg-accent/10 text-accent transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-term-bg">
            <FiTerminal className="h-4 w-4" />
          </span>
          <span className="hidden font-mono text-sm font-semibold tracking-wider text-term-bright sm:inline-block">
            ./bhupendra<span className="text-accent animate-caret">_</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const isActive = isHome && active === link.id;
            return (
              <button
                key={link.id}
                onClick={() => go(link.id)}
                className={`relative px-3 py-1.5 font-mono text-xs tracking-wider transition-colors ${
                  isActive
                    ? 'text-accent'
                    : 'text-term-muted hover:text-term-bright'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 border border-accent/40 bg-accent/5"
                  />
                )}
                <span className="relative">{link.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex"
            onClick={() => go('contact')}
          >
            [ hire_me ]
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-9 w-9 items-center justify-center border border-term-line bg-term-panel text-term-text transition-all hover:border-accent hover:text-accent lg:hidden"
          >
            {open ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="lg:hidden"
          >
            <div className="border-t border-term-line bg-term-bg/95 backdrop-blur-md">
              <nav className="container-page flex flex-col gap-1 py-4">
                {links.map((link) => {
                  const isActive = isHome && active === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => go(link.id)}
                      className={`flex items-center justify-between border-l-2 px-4 py-2.5 text-left font-mono text-sm transition-colors ${
                        isActive
                          ? 'border-accent bg-accent/5 text-accent'
                          : 'border-transparent text-term-muted hover:border-term-line hover:bg-term-panel hover:text-term-bright'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs opacity-50">â†µ</span>
                    </button>
                  );
                })}
                <Button
                  variant="primary"
                  className="mt-3 w-full sm:hidden"
                  onClick={() => go('contact')}
                >
                  [ hire_me ]
                </Button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
