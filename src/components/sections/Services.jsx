import { motion } from 'framer-motion';
import { FiCpu } from 'react-icons/fi';
import { SectionTitle } from '../ui/SectionTitle';
import { services } from '../../data/services';
import { fadeUp, stagger, viewportOnce } from '../../lib/motion';

export const Services = () => {
  return (
    <section id="services" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-page">
        <SectionTitle
          path="/services"
          title="exec ./services.sh"
          description="From a single landing page to a multi-role admin platform â€” idea to production."
        />

        <motion.div
          variants={stagger(0.04, 0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                variants={fadeUp}
                className="group relative border border-term-line bg-term-panel p-5 transition-colors duration-150 hover:border-accent/60"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-accent/40 bg-accent/5 text-accent transition-all group-hover:bg-accent group-hover:text-term-bg">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-term-dim">
                    [{String(i + 1).padStart(2, '0')}]
                  </span>
                </div>
                <h3 className="font-mono text-base font-bold text-term-bright transition-colors group-hover:text-accent">
                  <span className="text-accent">&gt; </span>
                  {s.title}
                </h3>
                <p className="mt-2 font-mono text-xs leading-relaxed text-term-muted">
                  <span className="text-term-dim">// </span>
                  {s.description}
                </p>
                <div className="mt-4 flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <FiCpu className="h-3 w-3" />
                  exec â†’ ./discuss
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
