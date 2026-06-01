import { motion } from 'framer-motion';
import { FiTerminal, FiUser } from 'react-icons/fi';
import { SectionTitle } from '../ui/SectionTitle';
import { fadeUp, stagger, viewportOnce } from '../../lib/motion';

const stats = [
  { label: 'years_xp', value: '4+' },
  { label: 'live_projects', value: '18+' },
  { label: 'industries', value: '9+' },
  { label: 'focus', value: '100%' },
];

const highlight = (text) => {
  const keywords = ['Laravel', 'Livewire', 'PHP', 'MySQL', 'JavaScript', 'React', 'REST APIs'];
  let html = text;
  keywords.forEach((kw) => {
    const re = new RegExp(`\\b(${kw})\\b`, 'g');
    html = html.replace(re, `<span class="text-accent">$1</span>`);
  });
  return html;
};

export const About = () => {
  const body =
    "I am a Full Stack Laravel Developer with 4+ years of experience in building modern web applications, healthcare platforms, business websites, real estate portals, and booking systems. I specialize in Laravel, Livewire, PHP, MySQL, JavaScript, React, REST APIs, and modern frontend technologies. I focus on creating scalable, secure, responsive, and user-friendly digital solutions.";

  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-page">
        <SectionTitle
          path="/about-me"
          title="cat ./about.md"
          description="A short story about who I am and the craft behind the work."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Body */}
          <motion.div
            variants={stagger(0.05, 0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-7"
          >
            <motion.div variants={fadeUp} className="term-box">
              <div className="term-header">
                <FiUser className="h-3.5 w-3.5" />
                <span>~/about-me.txt</span>
              </div>
              <div className="p-6 sm:p-8">
                <p
                  className="font-mono text-sm leading-relaxed text-term-text sm:text-base"
                  dangerouslySetInnerHTML={{ __html: highlight(body) }}
                />
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="border border-term-line bg-term-panel-2 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      &gt; what_i_do
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-term-muted">
                      Full-stack web apps, business sites, healthcare & real estate portals,
                      custom CMS, booking systems, admin dashboards.
                    </p>
                  </div>
                  <div className="border border-term-line bg-term-panel-2 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      &gt; how_i_work
                    </div>
                    <p className="mt-2 font-mono text-xs leading-relaxed text-term-muted">
                      Clean architecture, performance-first delivery, mobile-first UI,
                      relentless UX focus.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={stagger(0.05, 0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="lg:col-span-5"
          >
            <div className="term-box">
              <div className="term-header">
                <FiTerminal className="h-3.5 w-3.5" />
                <span>$ stats --all</span>
              </div>
              <div className="grid grid-cols-2 divide-x divide-y divide-term-line">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    variants={fadeUp}
                    className={`p-6 ${i < 2 ? 'border-b border-term-line' : ''}`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-wider text-term-dim">
                      &gt; {s.label}
                    </div>
                    <div className="mt-2 font-mono text-3xl font-bold text-accent text-glow-accent sm:text-4xl">
                      {s.value}
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="border-t border-term-line bg-term-panel-2 px-6 py-3">
                <div className="font-mono text-[10px] tracking-wider text-term-dim">
                  exit code <span className="text-accent">0</span> Â· process complete
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
