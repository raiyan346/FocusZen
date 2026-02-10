import { motion } from 'framer-motion';
import { TrendingUp, Clock } from 'lucide-react';

const QuickStat = ({ icon: Icon, label, value, subtext, color = 'primary', trend }) => {
  const colorMap = {
    primary: {
      bg: 'bg-primary-100 dark:bg-primary-900/20',
      icon: 'text-primary-600 dark:text-primary-400',
      hover: 'group-hover:scale-110',
    },
    accent: {
      bg: 'bg-accent-100 dark:bg-accent-900/20',
      icon: 'text-accent-600 dark:text-accent-400',
      hover: 'group-hover:scale-110',
    },
    red: {
      bg: 'bg-red-100 dark:bg-red-900/20',
      icon: 'text-red-600 dark:text-red-400',
      hover: 'group-hover:scale-110',
    },
    green: {
      bg: 'bg-green-100 dark:bg-green-900/20',
      icon: 'text-green-600 dark:text-green-400',
      hover: 'group-hover:scale-110',
    },
  };

  const colors = colorMap[color] || colorMap.primary;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group glass rounded-2xl p-6 h-full cursor-pointer hover:shadow-lg transition-all flex flex-col"
    >
      <div className="flex items-start justify-between mb-4 flex-1">
        <div className={`p-3 rounded-lg ${colors.bg} ${colors.hover} transition-transform flex-shrink-0`}>
          <Icon className={`${colors.icon}`} size={24} />
        </div>
        {trend && trend > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex items-center gap-1 text-green-600 dark:text-green-400 text-sm font-semibold flex-shrink-0"
          >
            <TrendingUp size={16} />
            {trend}%
          </motion.div>
        )}
      </div>

      <div className="flex-1">
        <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-2">{label}</h3>
        <motion.p
          key={value}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-3xl font-bold text-gray-900 dark:text-white mb-3"
        >
          {value}
        </motion.p>
      </div>

      {subtext && (
        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
          <Clock size={14} />
          {subtext}
        </p>
      )}
    </motion.div>
  );
};

export default QuickStat;
