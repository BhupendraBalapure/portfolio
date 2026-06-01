import { Link } from 'react-router-dom';
import { FiArrowUpRight, FiTerminal } from 'react-icons/fi';
import { contact, socialLinks } from '../data/contact';

const quickLinks = [
  { id: 'home', label: '/home' },
  { id: 'about', label: '/about-me' },
  { id: 'skills', label: '/skills' },
  { id: 'projects', label: '/projects' },
  { id: 'services', label: '/services' },
  { id: 'team', label: '/team' },
  { id: 'contact', label: '/contacts' },
];

const serviceLinks = [
  'Full Stack Development',
  'Laravel Development',
  'React Development',
  'API Integration',
  'Custom Web Apps',
];

export const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 border-t border-term-line bg-term-bg">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center border border-accent/60 bg-accent/10 text-accent">
                <FiTerminal className="h-4 w-4" />
              </span>
              <span className="font-mono text-base font-semibold tracking-wider text-term-bright">
                ./bhupendra<span className="text-accent">_</span>
              </span>
            </Link>
            <p className="mt-5 max-w-md font-mono text-xs leading-relaxed text-term-muted">
              <span className="text-term-dim">// </span>
              Full Stack Laravel Developer crafting scalable web apps, healthcare platforms,
              real estate portals, and digital experiences.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={s.name}
                    className="inline-flex h-9 w-9 items-center justify-center border border-term-line bg-term-panel text-term-muted transition-all hover:border-accent hover:text-accent"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10px] uppercase tracking-wider text-accent">
              /nav
            </h4>
            <ul className="mt-4 space-y-2.5 font-mono text-xs">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`/#${l.id}`}
                    className="text-term-muted transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h4 className="font-mono text-[10px] uppercase tracking-wider text-accent">
              /services
            </h4>
            <ul className="mt-4 space-y-2.5 font-mono text-xs">
              {serviceLinks.map((s) => (
                <li key={s} className="text-term-muted">
                  <span className="text-term-dim">- </span>{s}
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${contact.email}`}
              className="mt-5 inline-flex items-center gap-1.5 border border-accent/40 bg-accent/5 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-accent transition-all hover:bg-accent hover:text-term-bg"
            >
              [ start_project ]
              <FiArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-term-line pt-5 font-mono text-[11px] text-term-dim sm:flex-row">
          <p>{'//'} Â© {year} bhupendra-balapure. All rights reserved.</p>
          <p>
            Built with <span className="text-accent">React</span> Â·{' '}
            <span className="text-accent">Tailwind</span> Â·{' '}
            <span className="text-accent">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
