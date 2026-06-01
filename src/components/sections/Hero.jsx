import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiDownload,
  FiMail,
  FiGithub,
  FiLinkedin,
  FiTerminal,
} from 'react-icons/fi';
import { Button } from '../ui/Button';
import { contact, socialLinks } from '../../data/contact';
import { fadeUp, stagger } from '../../lib/motion';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const iconFor = (name) =>
  name === 'GitHub' ? FiGithub : name === 'LinkedIn' ? FiLinkedin : FiMail;

export const Hero = () => {
  return (
    <section id="home" className="relative isolate overflow-hidden scroll-mt-24">
      {/* Background grid + corner ASCII */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid mask-fade-b" />

      <div className="container-page grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-14 lg:py-28">
        {/* LEFT: text */}
        <motion.div
          variants={stagger(0.05, 0.1)}
          initial="hidden"
          animate="show"
          className="lg:col-span-7"
        >
          <motion.div variants={fadeUp} className="mb-4 inline-flex items-center gap-2 border border-term-line bg-term-panel px-3 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 bg-accent" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-term-muted">
              status: <span className="text-accent">available for projects</span>
            </span>
          </motion.div>

          <motion.div variants={fadeUp} className="font-mono text-xs uppercase tracking-wider text-term-muted">
            <span className="text-accent">$</span> whoami
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-3 font-mono text-3xl font-bold leading-[1.15] tracking-tight text-term-bright sm:text-4xl lg:text-[44px] text-balance"
          >
            <span className="text-accent">{contact.name.split(' ')[0]}</span>{' '}
            <span>{contact.name.split(' ').slice(1).join(' ')}</span>
            <span className="block mt-2 text-xl text-term-muted sm:text-2xl lg:text-3xl">
              is a <span className="text-term-bright">Full Stack</span>{' '}
              <span className="text-accent">Laravel</span> &{' '}
              <span className="text-accent">React</span> developer
              <span className="ml-1 text-accent animate-caret">â–</span>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl font-mono text-sm leading-relaxed text-term-muted"
          >
            <span className="text-term-dim">// </span>
            I build scalable web applications, business websites, booking systems,
            healthcare platforms, and modern digital experiences using Laravel, React,
            and modern technologies.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-2">
            <Button
              as="a"
              href={contact.resumeUrl}
              download
              variant="primary"
              size="lg"
            >
              <FiDownload className="h-3.5 w-3.5" />
              [ download_resume ]
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollTo('projects')}
            >
              [ view_projects ]
              <FiArrowRight className="h-3.5 w-3.5" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollTo('contact')}>
              <FiMail className="h-3.5 w-3.5" />
              [ contact_me ]
            </Button>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex items-center gap-4">
            <span className="font-mono text-[10px] uppercase tracking-wider text-term-dim">
              connect:
            </span>
            <span aria-hidden className="h-px w-8 bg-term-line" />
            <div className="flex items-center gap-2">
              {socialLinks.map((s) => {
                const Icon = iconFor(s.name);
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
          </motion.div>
        </motion.div>

        {/* RIGHT: hooded card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-sm">
            {/* Header bar */}
            <div className="term-header">
              <FiTerminal className="h-3.5 w-3.5" />
              <span>~/developer.session</span>
              <span className="ml-auto text-term-dim">[ active ]</span>
            </div>

            {/* Image frame */}
            <div className="border border-t-0 border-term-line bg-term-panel">
              <div className="relative aspect-[4/5] overflow-hidden bg-term-bg">
                <img
                  src="/profile.jpg"
                  alt={`${contact.name} â€” ${contact.role}`}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = '/hooded.svg';
                  }}
                />
                {/* Scanline overlay */}
                <div className="pointer-events-none absolute inset-0 bg-scan opacity-50" />
                {/* Corner brackets */}
                <div className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l border-t border-accent/60" />
                <div className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-accent/60" />
                <div className="pointer-events-none absolute left-3 bottom-3 h-4 w-4 border-l border-b border-accent/60" />
                <div className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-accent/60" />
              </div>

              {/* Footer line */}
              <div className="flex items-center justify-between border-t border-term-line px-4 py-2.5">
                <div>
                  <div className="font-mono text-xs font-semibold text-term-bright">
                    {contact.name}
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-term-dim">
                    4+ yrs Â· laravel Â· react
                  </div>
                </div>
                <span className="border border-accent/40 bg-accent/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent">
                  open_to_work
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
