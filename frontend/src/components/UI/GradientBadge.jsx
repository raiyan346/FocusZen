import { motion } from 'framer-motion';

const GradientBadge = ({
  label,
  variant = 'primary',
  size = 'md',
  icon: Icon = null,
  animated = false,
  className = '',
  ...props
}) => {
  const variants = {
    primary: 'glass-premium border border-neutral-gray/30 text-neutral-white',
    accent: 'glass border border-neutral-gray/20 text-neutral-gray',
    outline: 'bg-transparent border border-neutral-white text-neutral-white',
    neon: 'glass-premium border border-neon-blue/50 text-neon-blue-light shadow-glow',
    // Legacy variants for backwards compatibility
    emerald: 'glass-premium border border-neutral-gray/30 text-neutral-white',
    rose: 'glass-premium border border-neutral-gray/30 text-neutral-white',
    amber: 'glass-premium border border-neutral-gray/30 text-neutral-white',
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`
        inline-flex items-center gap-2 rounded-full font-semibold
        transition-all duration-300
        ${variants[variant]} ${sizes[size]}
        ${animated ? 'animate-glow-pulse' : ''}
        ${className}
      `}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {Icon && <Icon size={16} className="flex-shrink-0" />}
      <span>{label}</span>
    </motion.div>
  );
};

export default GradientBadge;
