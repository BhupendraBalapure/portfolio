import { motion } from 'framer-motion';

export const PageLoader = () => (
  <div className="fixed inset-0 z-[200] flex items-center justify-center bg-term-bg">
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="font-mono text-xs uppercase tracking-wider text-term-muted"
    >
      <span className="text-accent">$</span> loading
      <span className="ml-1 text-accent animate-caret">▍</span>
    </motion.div>
  </div>
);
