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
    primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white',
    accent: 'bg-gradient-to-r from-accent-500 to-accent-600 text-white',
    emerald: 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white',
    rose: 'bg-gradient-to-r from-rose-500 to-rose-600 text-white',
    amber: 'bg-gradient-to-r from-amber-500 to-amber-600 text-white',
    outline: 'bg-transparent border-2 border-primary-500 text-primary-600 dark:text-primary-400',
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
        ${animated ? 'animate-pulse' : ''}
        ${className}
      `}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {Icon && <Icon size={16} className="flex-shrink-0" />}
      <span>{label}</span>
    </motion.div>
  );
};

export default GradientBadge;
