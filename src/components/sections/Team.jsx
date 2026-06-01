import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiExternalLink,
  FiUsers,
  FiArrowUpRight,
  FiCheck,
} from 'react-icons/fi';
import { SectionTitle } from '../ui/SectionTitle';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { team } from '../../data/team';
import { fadeUp, stagger, viewportOnce } from '../../lib/motion';

export const Team = () => {
  const [loaded, setLoaded] = useState(false);
  return (
    <section id="team" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-page">
        <SectionTitle
          path="/team"
          title="cat ./team.md"
          description="I also collaborate with a freelance studio for larger, multi-disciplinary builds."
        />

        <motion.div
          variants={stagger(0.05, 0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid items-stretch gap-6 lg:grid-cols-12"
        >
          {/* Screenshot panel */}
          <motion.a
            variants={fadeUp}
            href={team.url}
            target="_blank"
            rel="noreferrer"
            className="group relative block lg:col-span-7"
          >
            <div className="term-box overflow-hidden">
              <div className="term-header">
                <FiUsers className="h-3.5 w-3.5" />
                <span>~/team/{team.handle}.url</span>
                <span className="ml-auto text-accent">[ active ]</span>
              </div>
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
                {/* corner brackets on hover */}
                <div className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l border-t border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="pointer-events-none absolute left-2 bottom-2 h-3 w-3 border-l border-b border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <div className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              </div>
              <div className="flex items-center justify-between border-t border-term-line bg-term-panel-2 px-4 py-2.5">
                <div className="font-mono text-[11px] text-term-muted">
                  <span className="text-accent">$</span> open {team.url.replace(/^https?:\/\//, '')}
                </div>
                <FiArrowUpRight className="h-4 w-4 text-term-muted transition-colors group-hover:text-accent" />
              </div>
            </div>
          </motion.a>

          {/* Info panel */}
          <motion.div variants={fadeUp} className="lg:col-span-5">
            <div className="term-box h-full flex flex-col">
              <div className="term-header">
                <span>$ whois {team.handle}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2">
                  <Badge variant="accent">{team.role}</Badge>
                </div>
                <h3 className="mt-3 font-mono text-2xl font-bold text-term-bright">
                  <span className="text-accent">&gt; </span>
                  {team.name}
                </h3>
                <p className="mt-3 font-mono text-xs leading-relaxed text-term-muted">
                  <span className="text-term-dim">// </span>
                  {team.tagline}
                </p>

                <div className="mt-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    &gt; services
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
                    {team.services.map((s) => (
                      <li
                        key={s}
                        className="flex items-start gap-2 font-mono text-xs leading-relaxed text-term-text"
                      >
                        <FiCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
                    &gt; stack
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {team.stack.map((t) => (
                      <Badge key={t} variant="default">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <Button
                    as="a"
                    href={team.url}
                    target="_blank"
                    rel="noreferrer"
                    variant="primary"
                    size="lg"
                    className="w-full"
                  >
                    <FiExternalLink className="h-3.5 w-3.5" />
                    [ visit_team_site ]
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
