import { motion } from 'framer-motion';
import { FiBriefcase, FiCheck, FiClock } from 'react-icons/fi';
import { SectionTitle } from '../ui/SectionTitle';
import { experience } from '../../data/experience';
import { fadeUp, stagger, viewportOnce } from '../../lib/motion';

export const Experience = () => {
  return (
    <section id="experience" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-page">
        <SectionTitle
          path="/experience"
          title="git log --author=bhupendra"
          description="What I've been building, and the responsibilities I own end-to-end."
        />

        <div className="mx-auto mt-12 max-w-4xl">
          {experience.map((exp) => (
            <motion.article
              key={exp.role}
              variants={stagger(0.05, 0.06)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="relative pl-7"
            >
              <div className="absolute left-2 top-1 h-full w-px bg-gradient-to-b from-accent via-term-line to-transparent" />
              <div className="absolute left-1 top-1 h-2.5 w-2.5 -translate-x-1/2 border border-accent bg-term-bg">
                <div className="h-full w-full bg-accent" />
              </div>

              <motion.div variants={fadeUp} className="term-box">
                <div className="term-header">
                  <FiBriefcase className="h-3.5 w-3.5" />
                  <span>commit ./role</span>
                  <span className="ml-auto text-accent">{exp.period}</span>
                </div>
                <div className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-mono text-xl font-bold text-term-bright">
                        <span className="text-accent">&gt; </span>
                        {exp.role}
                      </h3>
                      <p className="mt-2 max-w-2xl font-mono text-xs leading-relaxed text-term-muted">
                        <span className="text-term-dim">// </span>
                        {exp.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 border border-accent/40 bg-accent/5 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                      <FiClock className="h-3 w-3" />
                      {exp.duration}
                    </span>
                  </div>

                  <motion.ul
                    variants={stagger(0.02, 0.04)}
                    className="mt-5 grid gap-2 sm:grid-cols-2"
                  >
                    {exp.responsibilities.map((r) => (
                      <motion.li
                        key={r}
                        variants={fadeUp}
                        className="flex items-start gap-2 font-mono text-xs leading-relaxed text-term-text"
                      >
                        <FiCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{r}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </motion.div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
