import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiSearch, FiX } from 'react-icons/fi';
import { SectionTitle } from '../ui/SectionTitle';
import { ProjectCard } from '../ProjectCard';
import { projects, PROJECT_CATEGORIES } from '../../data/projects';
import { fadeUp, viewportOnce } from '../../lib/motion';

export const Projects = () => {
  const [active, setActive] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = active === 'All' || p.category === active;
      if (!matchesCategory) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.category} ${p.type} ${p.tech.join(' ')} ${p.description}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [active, query]);

  return (
    <section id="projects" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-page">
        <SectionTitle
          path="/projects"
          title="ls ./featured-work/*"
          description="A selection of healthcare platforms, business sites, real estate portals, e-commerce stores, and custom web apps shipped over 4+ years."
        />

        {/* Controls */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="relative w-full lg:max-w-md">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-accent">
              $
            </span>
            <FiSearch className="pointer-events-none absolute left-8 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-term-dim" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="grep -r 'query'..."
              className="h-10 w-full border border-term-line bg-term-panel pl-12 pr-9 font-mono text-xs text-term-bright outline-none transition-all placeholder:text-term-dim focus:border-accent focus:ring-1 focus:ring-accent-ring"
              aria-label="Search projects"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center text-term-muted transition-colors hover:text-accent"
              >
                <FiX className="h-3 w-3" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PROJECT_CATEGORIES.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  className={`relative px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all ${
                    isActive
                      ? 'text-term-bg'
                      : 'border border-term-line bg-term-panel text-term-muted hover:border-accent hover:text-accent'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="proj-filter"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-accent shadow-term-glow"
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Meta */}
        <div className="mt-5 font-mono text-[11px] text-term-dim">
          <span className="text-accent">$</span> matched{' '}
          <span className="text-term-bright">{filtered.length}</span>{' '}
          {filtered.length === 1 ? 'project' : 'projects'}
          {active !== 'All' && <> in <span className="text-accent">{active}</span></>}
          {query && <> for <span className="text-accent">"{query}"</span></>}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-10 border border-dashed border-term-line bg-term-panel/40 p-10 text-center"
          >
            <p className="font-mono text-base font-semibold text-term-bright">
              <span className="text-accent">$</span> no results found
            </p>
            <p className="mt-2 font-mono text-xs text-term-muted">
              <span className="text-term-dim">// </span>
              try a different category or clear the search.
            </p>
            <button
              type="button"
              onClick={() => {
                setActive('All');
                setQuery('');
              }}
              className="mt-5 inline-flex items-center gap-1.5 border border-accent bg-accent/10 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-accent hover:bg-accent hover:text-term-bg"
            >
              [ reset_filters ]
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
