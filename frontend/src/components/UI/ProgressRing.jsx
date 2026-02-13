import { motion } from 'framer-motion';

const ProgressRing = ({ progress, size = 120, color = 'primary', children }) => {
  const circumference = 2 * Math.PI * (size / 2 - 8);
  const offset = circumference - (progress / 100) * circumference;

  const colors = {
    primary: '#3B82F6',      // Neon blue
    accent: '#A1A1AA',       // Soft gray
    danger: '#ef4444',       // Subtle red
  };

  const glow = {
    primary: 'rgba(59, 130, 246, 0.4)',
    accent: 'rgba(161, 161, 170, 0.3)',
    danger: 'rgba(239, 68, 68, 0.3)',
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="absolute -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 8}
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          className="text-primary-700"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={size / 2 - 8}
          fill="none"
          stroke={colors[color]}
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={circumference}
          strokeLinecap="round"
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          filter={`drop-shadow(0 0 8px ${glow[color]})`}
        />
      </svg>
      <div className="flex items-center justify-center">{children}</div>
    </div>
  );
};

export default ProgressRing;
