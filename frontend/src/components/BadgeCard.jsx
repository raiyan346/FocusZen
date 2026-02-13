import { motion } from 'framer-motion';
import Card from './UI/Card';
import { Award } from 'lucide-react';
import { getBadgeDescription } from '../utils/helpers';

const BadgeCard = ({ name, unlockedAt, locked = false }) => {
  return (
    <motion.div
      whileHover={{ scale: locked ? 1 : 1.05, y: locked ? 0 : -5 }}
      whileTap={{ scale: locked ? 1 : 0.95 }}
    >
      <div
        className={`flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all ${
          locked
            ? 'border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-gray-950/50 opacity-50'
            : 'border-gray-700 bg-accent-50 dark:bg-accent-900/20'
        }`}
      >
        <Award size={32} className={locked ? 'text-gray-400' : 'text-gray-800'} />
        <p className="text-sm font-semibold text-black dark:text-white mt-2 text-center">
          {name}
        </p>
        <p className="text-xs text-gray-600 dark:text-gray-400 text-center mt-1">
          {getBadgeDescription(name)}
        </p>
        {unlockedAt && (
          <p className="text-xs text-gray-800 dark:text-gray-600 mt-2">
            {new Date(unlockedAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </motion.div>
  );
};

export default BadgeCard;
