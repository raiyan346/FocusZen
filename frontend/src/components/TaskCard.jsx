import { motion } from 'framer-motion';
import { Trash2, Edit2, Check } from 'lucide-react';
import Card from './UI/Card';

const TaskCard = ({ task, onComplete, onDelete, onEdit }) => {
  const priorityColors = {
    1: 'bg-red-500/20 text-red-300 border border-red-500/30',
    2: 'bg-amber-500/20 text-amber-300 border border-amber-500/30',
    3: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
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
                  ? 'bg-emerald-500 border-emerald-500'
                  : 'border-neutral-gray/50 hover:border-neon-blue'
              }`}
            >
              {task.completed && <Check size={16} className="text-primary-900" />}
            </motion.button>
            <h3
              className={`text-lg font-semibold ${
                task.completed
                  ? 'line-through text-neutral-gray/50'
                  : 'text-neutral-white'
              }`}
            >
              {task.title}
            </h3>
          </div>

          {task.description && (
            <p className="text-sm text-neutral-gray/70 ml-9 mb-2">
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-2 ml-9">
            <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${priorityColors[task.priority]}`}>
              {priorityLabels[task.priority]} Priority
            </span>
            <span className="px-2.5 py-1 rounded-full text-xs bg-primary-700/40 text-neutral-gray border border-neutral-gray/20 capitalize font-medium">
              {task.category}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit(task)}
            className="p-2 text-neon-blue hover:bg-neon-blue/10 rounded-lg transition-colors duration-200"
          >
            <Edit2 size={18} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(task._id)}
            className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors duration-200"
          >
            <Trash2 size={18} />
          </motion.button>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
