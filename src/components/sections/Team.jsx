import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiExternalLink,
  FiUsers,
  FiArrowUpRight,
  FiCheck,
  FiMail,
  FiHash,
  FiCpu,
  FiZap,
} from 'react-icons/fi';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { team } from '../../data/team';
import { contact } from '../../data/contact';
import { fadeUp, stagger, viewportOnce } from '../../lib/motion';

const scrollTo = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export const Team = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <section id="team" className="relative scroll-mt-24 py-20 sm:py-24">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="container-page">
        <SectionTitle
          path="/team"
          title="cat ./team.md"
          description="I also collaborate with a freelance studio for larger, multi-disciplinary builds."
        />

        {/* ── Member credential card ─────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 term-box overflow-hidden"
        >
          <div className="term-header">
            <FiHash className="h-3.5 w-3.5" />
            <span>$ cat ./membership.id</span>
            <span className="ml-auto text-accent">[ verified ]</span>
          </div>
          <div className="grid items-center gap-6 p-6 sm:grid-cols-12 sm:p-8">
            <div className="sm:col-span-7">
              <div className="font-mono text-[10px] uppercase tracking-wider text-term-dim">
                &gt; developer.identity
              </div>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-mono text-2xl font-bold text-term-bright sm:text-3xl">
                  {contact.name}
                </h3>
                <span className="font-mono text-xs text-term-muted">@ {team.name}</span>
              </div>
              <p className="mt-2 font-mono text-xs text-term-muted">
                <span className="text-term-dim">role: </span>
                <span className="text-accent">{team.memberRole}</span>
                <span className="ml-3 text-term-dim">since: </span>
                <span className="text-accent">{team.memberSince}</span>
              </p>
              <p className="mt-1 font-mono text-xs text-term-muted">
                <span className="text-term-dim">focus: </span>
                {team.memberFocus}
              </p>
            </div>
            <div className="sm:col-span-5">
              <div className="grid grid-cols-2 gap-px overflow-hidden border border-term-line bg-term-line">
                {team.stats.map((s) => (
                  <div key={s.label} className="bg-term-panel p-3">
                    <div className="font-mono text-[9px] uppercase tracking-wider text-term-dim">
                      &gt; {s.label}
                    </div>
                    <div className="mt-1 truncate font-mono text-xs font-semibold text-accent">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Main grid ──────────────────────────────────────────── */}
        <motion.div
          variants={stagger(0.05, 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-6 grid items-stretch gap-6 lg:grid-cols-12"
        >
          {/* Screenshot panel (left) */}
          <motion.a
            variants={fadeUp}
            href={team.url}
            target="_blank"
            rel="noreferrer"
            className="group relative block lg:col-span-7"
          >
            <div className="term-box overflow-hidden">
              {/* Browser-style header */}
              <div className="flex items-center gap-3 border-b border-term-line bg-term-panel-2 px-4 py-2.5">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
                </div>
                <div className="flex-1 truncate rounded-sm border border-term-line bg-term-bg px-2.5 py-1 text-center font-mono text-[10px] text-term-muted">
                  {team.url}
                </div>
                <FiArrowUpRight className="h-4 w-4 text-term-muted transition-colors group-hover:text-accent" />
              </div>

              {/* Screenshot */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-term-bg">
                {!loaded && <div className="absolute inset-0 skeleton" />}
                <img
                  src={team.screenshot}
                  alt={`${team.name} — freelance studio website screenshot`}
                  loading="lazy"
                  decoding="async"
                  onLoad={() => setLoaded(true)}
                  onError={() => setLoaded(true)}
                  className={`h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-[1.02] ${
                    loaded ? 'opacity-95' : 'opacity-0'
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-scan opacity-25" />
                {/* Hover overlay with CTA chip */}
                <div className="pointer-events-none absolute inset-0 flex items-end justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="inline-flex items-center gap-1.5 border border-accent bg-term-bg/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-accent backdrop-blur-sm">
                    <FiExternalLink className="h-3 w-3" />
                    open in new tab
                  </div>
                </div>
                {/* Corner brackets */}
                <div className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="pointer-events-none absolute left-2 bottom-2 h-3 w-3 border-l border-b border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between gap-3 border-t border-term-line bg-term-panel-2 px-4 py-2.5">
                <div className="min-w-0 truncate font-mono text-[11px] text-term-muted">
                  <span className="text-accent">$</span> live at {team.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </div>
                <span className="shrink-0 border border-accent/40 bg-accent/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent">
                  online
                </span>
              </div>
            </div>
          </motion.a>

          {/* Info panel (right) */}
          <motion.div variants={fadeUp} className="lg:col-span-5">
            <div className="term-box flex h-full flex-col">
              <div className="term-header">
                <FiUsers className="h-3.5 w-3.5" />
                <span>$ whois {team.handle}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <Badge variant="accent" className="self-start">
                  member · {team.memberRole.toLowerCase().replace(/\s+/g, '_')}
                </Badge>
                <h3 className="mt-3 font-mono text-2xl font-bold text-term-bright">
                  <span className="text-accent">&gt; </span>
                  {team.name}
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-term-muted">
                  <span className="text-term-dim">// </span>
                  {team.tagline}
                </p>

                {/* Services */}
                <div className="mt-5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    <FiZap className="h-3 w-3" />
                    services
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {team.services.map((s, i) => (
                      <li
                        key={s}
                        className="group flex items-center gap-2.5 border border-transparent bg-term-panel-2/40 px-2.5 py-1.5 font-mono text-xs text-term-text transition-colors hover:border-accent/40 hover:bg-accent/5"
                      >
                        <span className="font-mono text-[9px] tracking-wider text-term-dim">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <FiCheck className="h-3.5 w-3.5 shrink-0 text-accent" />
                        <span className="flex-1">{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack */}
                <div className="mt-5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                    <FiCpu className="h-3 w-3" />
                    stack
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {team.stack.map((t) => (
                      <Badge key={t} variant="default">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* ── CTA bar ────────────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-6 flex flex-col items-center justify-between gap-4 border border-accent/30 bg-accent/5 p-5 sm:flex-row sm:p-6"
        >
          <div className="text-center sm:text-left">
            <div className="font-mono text-sm font-bold text-term-bright">
              <span className="text-accent">&gt; </span>
              Need a multi-disciplinary team?
            </div>
            <p className="mt-1 font-mono text-xs text-term-muted">
              <span className="text-term-dim">// </span>
              Visit Web Studios for end-to-end design + engineering — or hire me directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              as="a"
              href={team.url}
              target="_blank"
              rel="noreferrer"
              variant="primary"
              size="lg"
            >
              <FiExternalLink className="h-3.5 w-3.5" />
              [ visit_team_site ]
            </Button>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => scrollTo('contact')}
            >
              <FiMail className="h-3.5 w-3.5" />
              [ hire_me_direct ]
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
