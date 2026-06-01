export const GlassPanel = ({ className = '', children, ...rest }) => (
  <div className={`term-box ${className}`} {...rest}>
    {children}
  </div>
);
