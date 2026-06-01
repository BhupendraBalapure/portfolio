import { motion } from 'framer-motion';
import { fadeUp, viewportOnce } from '../../lib/motion';

/**
 * Terminal-style section title:
 *
 *   /path-name â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
 *   $ section_title_here
 *   // optional description
 */
export const SectionTitle = ({ path, title, description, align = 'left', className = '' }) => {
  const alignment =
    align === 'center'
      ? 'text-center items-center'
      : align === 'right'
      ? 'text-right items-end'
      : 'text-left items-start';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={`flex flex-col gap-3 ${alignment} ${className}`}
    >
      {path && (
        <div className="flex w-full items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-wider text-accent">
            {path}
          </span>
          <span
            aria-hidden
            className="h-px flex-1 bg-gradient-to-r from-term-line via-term-line to-transparent"
          />
        </div>
      )}
      <h2 className="font-mono text-2xl font-bold leading-tight text-term-bright sm:text-3xl lg:text-4xl text-balance">
        <span className="text-accent">$</span> {title}
      </h2>
      {description && (
        <p className="max-w-2xl font-mono text-sm leading-relaxed text-term-muted">
          <span className="text-term-dim">// </span>
          {description}
        </p>
      )}
    </motion.div>
  );
};
