import { motion } from 'framer-motion';

const GlowCard = ({
  children,
  className = '',
  glowColor = 'primary',
  onClick,
  ...props
}) => {
  const glowColorMap = {
    primary: 'shadow-glow',
    accent: 'shadow-glow hover:shadow-glow-md',
    emerald: 'shadow-emerald-500/30',
    rose: 'shadow-rose-500/30',
    amber: 'shadow-amber-500/30',
  };

  const borderColorMap = {
    primary: 'border-neon-blue/30 hover:border-neon-blue/60',
    accent: 'border-neutral-gray/30 hover:border-neutral-gray/60',
    emerald: 'border-emerald-500/30 hover:border-emerald-500/60',
    rose: 'border-rose-500/30 hover:border-rose-500/60',
    amber: 'border-amber-500/30 hover:border-amber-500/60',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      onClick={onClick}
      className={`relative rounded-lg p-6 backdrop-blur-xl transition-all duration-300 cursor-pointer
        glass-premium border ${borderColorMap[glowColor]}
        ${glowColorMap[glowColor]} hover:shadow-xl
        ${onClick ? 'hover:scale-105' : ''} ${className}`}
      {...props}
    >
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlowCard;
