export const Badge = ({ children, variant = 'default', className = '' }) => {
  const variants = {
    default:
      'border border-term-line bg-term-panel-2 text-term-muted',
    accent:
      'border border-accent/40 bg-accent/10 text-accent',
    outline:
      'border border-term-line text-term-muted',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
