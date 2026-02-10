import { motion } from 'framer-motion';

const GlowCard = ({
  children,
  className = '',
  glowColor = 'primary',
  onClick,
  ...props
}) => {
  const glowColorMap = {
    primary: 'shadow-glow-primary',
    accent: 'shadow-glow-accent',
    emerald: 'shadow-glow-emerald',
    rose: 'shadow-glow-rose',
    amber: 'shadow-glow-amber',
  };

  const borderColorMap = {
    primary: 'border-primary-500/50 hover:border-primary-400',
    accent: 'border-accent-500/50 hover:border-accent-400',
    emerald: 'border-emerald-500/50 hover:border-emerald-400',
    rose: 'border-rose-500/50 hover:border-rose-400',
    amber: 'border-amber-500/50 hover:border-amber-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className={`relative rounded-2xl p-6 backdrop-blur-lg transition-all duration-300 cursor-pointer
        bg-white/10 dark:bg-black/20 border-2 ${borderColorMap[glowColor]}
        ${glowColorMap[glowColor]} hover:shadow-xl
        ${onClick ? 'hover:scale-105' : ''} ${className}`}
      {...props}
    >
      {/* Animated glow background */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlowCard;
