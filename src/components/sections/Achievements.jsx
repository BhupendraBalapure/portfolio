import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiActivity } from 'react-icons/fi';
import { achievements } from '../../data/achievements';
import { useCountUp } from '../../hooks/useCountUp';

const StatTile = ({ item, inView, index }) => {
  const Icon = item.icon;
  const value = useCountUp(item.value, { enabled: inView, duration: 1400 });
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
      className="border border-term-line bg-term-panel p-5 transition-colors hover:border-accent/60 sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="inline-flex h-9 w-9 items-center justify-center border border-accent/40 bg-accent/5 text-accent">
          <Icon className="h-4 w-4" />
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-term-dim">
          ./stat_{String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="font-mono text-4xl font-bold text-accent text-glow-accent sm:text-5xl">
          {value}
        </span>
        <span className="font-mono text-2xl font-bold text-accent/80 sm:text-3xl">
          {item.suffix}
        </span>
      </div>
      <div className="mt-2 font-mono text-sm font-semibold text-term-bright">
        {item.label}
      </div>
      <div className="mt-1 font-mono text-[11px] text-term-muted">
        <span className="text-term-dim">// </span>
        {item.description}
      </div>
    </motion.div>
  );
};

export const Achievements = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="container-page">
        <div ref={ref} className="term-box">
          <div className="term-header">
            <FiActivity className="h-3.5 w-3.5" />
            <span>$ runtime --stats</span>
            <span className="ml-auto text-accent">[ live ]</span>
          </div>

          <div className="border-b border-term-line bg-term-panel-2 px-6 py-5 sm:px-8">
            <h2 className="font-mono text-xl font-bold text-term-bright sm:text-2xl">
              <span className="text-accent">$</span> by the numbers
            </h2>
            <p className="mt-2 max-w-xl font-mono text-xs text-term-muted">
              <span className="text-term-dim">// </span>
              Business, healthcare, real estate, e-commerce, hospitality, agriculture â€”
              across industries and across the stack.
            </p>
          </div>

          <div className="grid gap-px bg-term-line sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((a, i) => (
              <StatTile key={a.label} item={a} inView={inView} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
