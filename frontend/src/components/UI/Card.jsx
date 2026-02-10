import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, variant = 'default', ...props }) => {
  const variantStyles = {
    default: 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800',
    glow: 'bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 shadow-lg',
    gradient: 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800',
  };

  const baseStyles =
    'rounded-2xl p-6 transition-all duration-300';
  const hoverStyles = hover ? 'hover:shadow-lg hover:scale-[1.01] hover:border-gray-300 dark:hover:border-gray-700' : '';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={hover ? { y: -4 } : {}}
      className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
