import { motion } from 'framer-motion';

// Terminal-styled buttons: square corners, monospace, [bracketed] feel.

const base =
  'inline-flex items-center justify-center gap-2 font-mono uppercase tracking-wider transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap select-none';

const sizes = {
  sm: 'h-8 px-3 text-[11px]',
  md: 'h-10 px-4 text-xs',
  lg: 'h-11 px-5 text-xs',
};

const variants = {
  primary:
    'border border-accent bg-accent/10 text-accent hover:bg-accent hover:text-term-bg hover:shadow-term-glow',
  secondary:
    'border border-term-line bg-term-panel text-term-bright hover:border-accent hover:text-accent',
  outline:
    'border border-term-line bg-transparent text-term-text hover:border-accent hover:text-accent',
  ghost:
    'bg-transparent text-term-muted hover:text-accent',
  // Light-mode aware
  light:
    'border border-ink-300 bg-white text-ink-700 hover:border-accent hover:text-accent',
};

const bracketize = (children) => {
  if (typeof children !== 'string') return children;
  return children;
};

export const Button = ({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  className = '',
  prefix = '',
  children,
  motionProps,
  ...rest
}) => {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  if (motionProps) {
    const MotionTag = motion(Tag);
    return (
      <MotionTag className={cls} {...motionProps} {...rest}>
        {prefix && <span className="opacity-60">{prefix}</span>}
        {bracketize(children)}
      </MotionTag>
    );
  }
  return (
    <Tag className={cls} {...rest}>
      {prefix && <span className="opacity-60">{prefix}</span>}
      {bracketize(children)}
    </Tag>
  );
};
