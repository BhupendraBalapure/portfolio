import { motion } from 'framer-motion';

export const Card = ({ as = 'div', className = '', hover = true, motionProps, children, ...rest }) => {
  const Tag = motionProps ? motion[as] : as;
  const cls = `term-box term-corners ${
    hover ? 'transition-colors duration-150 hover:border-accent/60' : ''
  } ${className}`;
  return (
    <Tag className={cls} {...motionProps} {...rest}>
      {children}
    </Tag>
  );
};
