import { motion } from 'framer-motion';
import { Trash2, Edit2, Check } from 'lucide-react';
import Card from './UI/Card';

const TaskCard = ({ task, onComplete, onDelete, onEdit }) => {
  const priorityColors = {
    1: 'bg-red-500',
    2: 'bg-yellow-500',
    3: 'bg-green-500',
  };

  const priorityLabels = {
    1: 'High',
    2: 'Medium',
    3: 'Low',
  };

  return (
    <Card className="mb-3">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onComplete(task._id, !task.completed)}
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                task.completed
                  ? 'bg-green-500 border-green-500'
                  : 'border-gray-400 dark:border-gray-600 hover:border-green-500'
              }`}
            >
              {task.completed && <Check size={16} className="text-white" />}
            </motion.button>
            <h3
              className={`text-lg font-semibold ${
                task.completed
                  ? 'line-through text-gray-400 dark:text-gray-600'
                  : 'text-gray-900 dark:text-white'
              }`}
            >
              {task.title}
            </h3>
          </div>

          {task.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 ml-9 mb-2">
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-2 ml-9">
            <span className={`px-2 py-1 rounded text-xs text-white font-semibold ${priorityColors[task.priority]}`}>
              {priorityLabels[task.priority]} Priority
            </span>
            <span className="px-2 py-1 rounded text-xs bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 capitalize">
              {task.category}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit(task)}
            className="p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"
          >
            <Edit2 size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(task._id)}
            className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
          >
            <Trash2 size={18} />
          </motion.button>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
