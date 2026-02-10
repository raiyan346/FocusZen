import { motion } from 'framer-motion';

const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  ...props
}) => {
  const baseStyles =
    'font-semibold rounded-lg transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-gray-900 relative overflow-hidden';

  const variants = {
    primary: 'bg-black text-white hover:bg-gray-900 shadow-lg hover:shadow-xl focus:ring-gray-500',
    secondary: 'bg-gray-700 text-white hover:bg-gray-800 shadow-lg focus:ring-gray-600',
    accent: 'bg-gray-600 text-white hover:bg-gray-700 shadow-lg hover:shadow-xl focus:ring-gray-500',
    outline:
      'border-2 border-black text-black dark:border-white dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900 focus:ring-gray-500',
    ghost: 'text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-900 focus:ring-gray-500',
    success: 'bg-gray-800 text-white hover:bg-black shadow-lg hover:shadow-xl focus:ring-gray-500',
    danger: 'bg-gray-900 text-white hover:bg-black shadow-lg hover:shadow-xl focus:ring-gray-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  };

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center">
        {children}
      </span>
      {!disabled && (
        <motion.div
          className="absolute inset-0 bg-white/10 opacity-0 rounded-lg"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
};

export default Button;
