import { motion } from 'framer-motion';

const ProgressRing = ({ progress, size = 120, color = 'primary', children }) => {
  const circumference = 2 * Math.PI * (size / 2 - 8);
  const offset = circumference - (progress / 100) * circumference;

  const colors = {
    primary: '#0ea5e9',
    accent: '#a855f7',
    green: '#10b981',
    red: '#ef4444',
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
          className="text-gray-200 dark:text-gray-700"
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
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        />
      </svg>
      <div className="flex items-center justify-center">{children}</div>
    </div>
  );
};

export default ProgressRing;
