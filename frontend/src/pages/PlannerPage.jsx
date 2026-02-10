import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Modal from '../components/UI/Modal';
import TaskCard from '../components/TaskCard';
import { taskAPI } from '../services/api';
import useTaskStore from '../stores/taskStore';

const PlannerPage = ({ isDark, toggleDarkMode }) => {
  const { todaysTasks, setTodaysTasks, updateTask, deleteTask } = useTaskStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState(1);
  const [category, setCategory] = useState('work');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchTodaysTasks();
  }, []);

  const fetchTodaysTasks = async () => {
    try {
      const response = await taskAPI.getTodaysTasks();
      setTodaysTasks(response.data.tasks);
      setIsLoading(false);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      setIsLoading(false);
    }
  };

  const handleAddTask = async () => {
    if (!title.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await taskAPI.createTask({
        title,
        description,
        priority,
        category,
      });

      setTodaysTasks([response.data.task, ...todaysTasks]);
      setTitle('');
      setDescription('');
      setPriority(1);
      setCategory('work');
      setIsModalOpen(false);
    } catch (error) {
      console.error('Failed to add task:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteTask = async (taskId, completed) => {
    try {
      await taskAPI.updateTask(taskId, { completed });
      updateTask(taskId, { completed });
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async (taskId) => {
    try {
      await taskAPI.deleteTask(taskId);
      deleteTask(taskId);
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleEditTask = (task) => {
    setTitle(task.title);
    setDescription(task.description);
    setPriority(task.priority);
    setCategory(task.category);
    handleDeleteTask(task._id); // For simplicity, delete and add new
  };

  const completedCount = todaysTasks.filter((t) => t.completed).length;
  const totalCount = todaysTasks.length;
  const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const categorizedTasks = {
    work: todaysTasks.filter((t) => t.category === 'work'),
    study: todaysTasks.filter((t) => t.category === 'study'),
    personal: todaysTasks.filter((t) => t.category === 'personal'),
    health: todaysTasks.filter((t) => t.category === 'health'),
  };

  return (
    <Layout isDark={isDark} toggleDarkMode={toggleDarkMode}>
      <div className="p-6 overflow-auto h-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
                Today's Planner 📝
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Maximum 3 priority tasks per day to stay focused
              </p>
            </div>
            <Button
              onClick={() => setIsModalOpen(true)}
              variant="primary"
              size="lg"
              disabled={todaysTasks.length >= 3}
              className="w-full md:w-auto"
            >
              + Add Task
            </Button>
          </div>

          {/* Progress */}
          <Card>
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Today's Progress</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {completedCount}/{totalCount} Tasks
                </p>
              </div>
              <div className="text-right">
                <motion.p
                  key={progress}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-4xl font-bold text-primary-600"
                >
                  {progress}%
                </motion.p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </Card>
        </motion.div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">Loading tasks...</p>
          </div>
        ) : todaysTasks.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
              No tasks yet
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Add up to 3 priority tasks to get started
            </p>
            <Button
              onClick={() => setIsModalOpen(true)}
              variant="primary"
              size="lg"
            >
              Create Your First Task
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Tasks by Category */}
            {Object.entries(categorizedTasks).map(([categoryName, tasks]) =>
              tasks.length > 0 ? (
                <div key={categoryName}>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 capitalize">
                    {categoryName === 'work' && '💼'} {categoryName === 'study' && '📚'}{' '}
                    {categoryName === 'personal' && '🎯'} {categoryName === 'health' && '💪'}{' '}
                    {categoryName}
                  </h3>
                  <div className="space-y-3">
                    {tasks.map((task) => (
                      <TaskCard
                        key={task._id}
                        task={task}
                        onComplete={handleCompleteTask}
                        onDelete={handleDeleteTask}
                        onEdit={handleEditTask}
                      />
                    ))}
                  </div>
                </div>
              ) : null
            )}
          </div>
        )}

        {/* Add Task Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Add New Task"
          size="md"
        >
          <div className="space-y-3">
            <Input
              label="Task Title"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <div>
              <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                Description (optional)
              </label>
              <textarea
                placeholder="Add more details..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-1.5 text-sm rounded-lg border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-primary-500 transition-colors resize-none"
                rows="2"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="flex flex-col">
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(Number(e.target.value))}
                  className="w-full px-2 py-1.5 text-xs rounded-lg border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-primary-500 cursor-pointer transition-colors"
                >
                  <option value={1}>🔴 High</option>
                  <option value={2}>🟡 Medium</option>
                  <option value={3}>🟢 Low</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-2 py-1.5 text-xs rounded-lg border-2 border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-primary-500 cursor-pointer transition-colors"
                >
                  <option value="work">💼 Work</option>
                  <option value="study">📚 Study</option>
                  <option value="personal">🎯 Personal</option>
                  <option value="health">💪 Health</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-3">
              <Button
                onClick={handleAddTask}
                variant="primary"
                size="sm"
                disabled={!title.trim() || isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? 'Adding...' : 'Add'}
              </Button>
              <Button
                onClick={() => setIsModalOpen(false)}
                variant="secondary"
                size="sm"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};

export default PlannerPage;
