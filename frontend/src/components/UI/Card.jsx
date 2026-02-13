import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, variant = 'default', ...props }) => {
  const variantStyles = {
    default: 'backdrop-blur-xl bg-black/50',
    glow: 'backdrop-blur-xl bg-black/50 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]',
    gradient: 'backdrop-blur-xl bg-black/50 border-blue/20 hover:border-blue/40',
  };

  const baseStyles = 'rounded-lg p-6 transition-all duration-300 border border-white/10';
  const hoverStyles = hover ? 'hover:border-white/20' : '';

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
