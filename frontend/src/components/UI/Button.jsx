import { motion } from 'framer-motion';

const Button = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  glow = false,
  ...props
}) => {
  const baseStyles =
    'font-medium rounded-lg transition-all duration-300 cursor-pointer focus:outline-none relative inline-flex items-center justify-center gap-2';

  const variants = {
    primary: `bg-neutral-white text-primary-900 hover:bg-neutral-white/90 font-semibold shadow-md hover:shadow-lg ${
      glow ? 'btn-glow' : ''
    }`,
    secondary: 'bg-neutral-gray text-primary-900 hover:bg-neutral-gray/80 font-semibold shadow-md hover:shadow-lg',
    ghost: 'text-neutral-white hover:bg-white/10',
    danger: 'text-red-400 border border-red-400/30 hover:bg-red-400/10',
    // Keep old variant names for backwards compatibility
    accent: `bg-neon-blue text-neutral-white hover:bg-neon-blue-light font-semibold shadow-glow hover:shadow-glow-md ${
      glow ? 'btn-glow' : ''
    }`,
    outline:
      'border border-neutral-gray text-neutral-white hover:bg-primary-800 hover:border-neutral-gray/60 transition-all duration-300',
    success: 'bg-green-600 text-neutral-white hover:bg-green-700 font-semibold shadow-md hover:shadow-lg',
  };

  const sizes = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  };

  const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.03 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ duration: 0.2 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabledStyles} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
