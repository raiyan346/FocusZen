import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, variant = 'default', ...props }) => {
  const variantStyles = {
    default: 'glass-premium',
    glow: 'glass-premium shadow-glow hover:shadow-glow-md',
    gradient: 'glass-premium border-neon-blue/20 hover:border-neon-blue/40',
  };

  const baseStyles = 'rounded-md p-6 transition-all duration-300 border border-neutral-gray/20';
  const hoverStyles = hover ? 'hover:border-neutral-gray/40' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hover ? { scale: 1.02, y: -4 } : {}}
      className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
