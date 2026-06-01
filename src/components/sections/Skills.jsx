import { motion } from 'framer-motion';
import { FiFolder } from 'react-icons/fi';
import { SectionTitle } from '../ui/SectionTitle';
import { skillGroups, additionalSkills } from '../../data/skills';
import { fadeUp, stagger, viewportOnce } from '../../lib/motion';

const SkillRow = ({ skill }) => {
  const Icon = skill.icon;
  return (
    <motion.div variants={fadeUp} className="group">
      <div className="mb-1.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: skill.color }} />
          <span className="font-mono text-xs font-medium text-term-text">{skill.name}</span>
        </div>
        <span className="font-mono text-[10px] text-term-dim">{skill.level}%</span>
      </div>
      <div className="relative h-[3px] overflow-hidden bg-term-line">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-accent"
        />
      </div>
    </motion.div>
  );
};

export const Skills = () => {
  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-24">
      <div className="container-page">
        <SectionTitle
          path="/skills"
          title="ls -la ./tech-stack"
          description="A versatile toolkit honed across 4+ years of shipping production web apps."
        />

        <motion.div
          variants={stagger(0.05, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {skillGroups.map((group) => (
            <motion.div key={group.title} variants={fadeUp} className="term-box">
              <div className="term-header">
                <FiFolder className="h-3.5 w-3.5" />
                <span>/{group.title.toLowerCase()}</span>
              </div>
              <div className="space-y-3.5 p-5">
                {group.skills.map((s) => (
                  <SkillRow key={s.name} skill={s} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-8 term-box"
        >
          <div className="term-header">
            <span>$ echo $EXTRA_SKILLS</span>
          </div>
          <div className="flex flex-wrap gap-2 p-5">
            {additionalSkills.map((s) => (
              <span
                key={s}
                className="border border-term-line bg-term-panel-2 px-3 py-1 font-mono text-[11px] text-term-muted transition-colors hover:border-accent hover:text-accent"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
