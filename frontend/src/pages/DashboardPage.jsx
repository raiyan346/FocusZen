import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Target, BookOpen, TrendingUp, Clock, CalendarDays, Play, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import QuickStat from '../components/QuickStat';
import BadgeCard from '../components/BadgeCard';
import ProgressRing from '../components/UI/ProgressRing';
import useAuthStore from '../stores/authStore';
import useFocusStore from '../stores/focusStore';
import useTaskStore from '../stores/taskStore';
import { analyticsAPI, sessionAPI, taskAPI } from '../services/api';
import { getGreeting } from '../utils/helpers';

const DashboardPage = ({ isDark, toggleDarkMode }) => {
  const { user } = useAuthStore();
  const { todayStats, setTodayStats } = useFocusStore();
  const { todaysTasks, setTodaysTasks } = useTaskStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [todayRes, tasksRes] = await Promise.all([
        sessionAPI.getTodayStats(),
        taskAPI.getTodaysTasks(),
      ]);

      setTodayStats(todayRes.data);
      setTodaysTasks(tasksRes.data.tasks);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch dashboard:', error);
      setLoading(false);
    }
  };

  const taskProgress = todaysTasks.length > 0 ? (todaysTasks.filter(t => t.completed).length / todaysTasks.length) * 100 : 0;
  const xpForNextLevel = (user?.level || 1) * 100;
  const currentLevelXP = ((user?.level || 1) - 1) * 100;
  const levelProgress = ((user?.totalXP || 0) - currentLevelXP) / (xpForNextLevel - currentLevelXP) * 100;

  const allBadges = [
    { name: 'Early Bird', unlockedAt: null },
    { name: 'Deep Focus', unlockedAt: null },
    { name: 'No Distraction Day', unlockedAt: null },
    { name: 'Week Warrior', unlockedAt: null },
  ];

  const unlockedBadges = user?.badges || [];
  const displayBadges = allBadges.map((badge) => ({
    ...badge,
    locked: !unlockedBadges.find((b) => b.name === badge.name),
    unlockedAt: unlockedBadges.find((b) => b.name === badge.name)?.unlockedAt,
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  if (loading) {
    return (
      <Layout isDark={isDark} toggleDarkMode={toggleDarkMode}>
        <div className="p-6 h-full flex items-center justify-center">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity }}>
            <div className="w-12 h-12 border-4 border-gray-200 dark:border-gray-700 border-t-primary-500 rounded-full" />
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout isDark={isDark} toggleDarkMode={toggleDarkMode}>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="p-6 overflow-auto h-full"
      >
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
            <div className="flex-1">
              <motion.h1
                className="text-5xl md:text-6xl font-black bg-gradient-to-r from-primary-500 via-accent-500 to-rose-500 bg-clip-text text-transparent mb-3 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                {getGreeting()}, {user?.username}! 👋
              </motion.h1>
              <motion.p
                className="text-lg text-gray-600 dark:text-gray-300 font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                ✨ Ready to crush your goals today?
              </motion.p>
            </div>
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', delay: 0.3, stiffness: 100 }}
              className="w-full md:w-auto"
            >
              <div className="text-center glass-enhanced rounded-3xl p-8 border-white/30 dark:border-white/20 bg-gradient-to-br from-primary-500/20 to-accent-500/20">
                <p className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-2 uppercase tracking-widest">Level</p>
                <p className="text-5xl font-black bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent animate-pulse">
                  {user?.level || 1}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Next Level: {xpForNextLevel} XP</p>
              </div>
            </motion.div>
          </div>

          {/* Enhanced XP Progress Bar */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-enhanced rounded-2xl p-6 border-white/30 dark:border-white/20 hover:shadow-glow-primary transition-all"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Level Progress</p>
              <motion.p
                className="text-sm font-bold gradient-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {Math.round((user?.totalXP || 0) - currentLevelXP)}/{xpForNextLevel - currentLevelXP} XP
              </motion.p>
            </div>
            <div className="w-full h-3 bg-gray-200/30 dark:bg-gray-700/30 rounded-full overflow-hidden border border-white/10 dark:border-white/5">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 rounded-full shadow-glow-primary"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(levelProgress, 100)}%` }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
        >
          <Link to="/focus">
            <Button variant="primary" size="lg" className="w-full flex items-center justify-center gap-2">
              <Play size={18} />
              <span className="hidden sm:inline">Focus</span>
            </Button>
          </Link>
          <Link to="/planner">
            <Button variant="accent" size="lg" className="w-full flex items-center justify-center gap-2">
              <Plus size={18} />
              <span className="hidden sm:inline">Task</span>
            </Button>
          </Link>
          <Link to="/analytics">
            <Button variant="outline" size="lg" className="w-full flex items-center justify-center gap-2">
              <TrendingUp size={18} />
              <span className="hidden sm:inline">Stats</span>
            </Button>
          </Link>
          <Link to="/settings">
            <Button variant="ghost" size="lg" className="w-full flex items-center justify-center gap-2">
              <span className="text-lg">⚙️</span>
              <span className="hidden sm:inline">Settings</span>
            </Button>
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <motion.div variants={itemVariants}>
            <QuickStat
              icon={Zap}
              label="Today's Sessions"
              value={todayStats?.sessionsToday || 0}
              subtext={`${todayStats?.totalMinutes || 0} minutes`}
              color="primary"
              trend={todayStats?.sessionsToday ? 12 : 0}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <QuickStat
              icon={Target}
              label="Tasks Completed"
              value={`${Math.round(taskProgress)}%`}
              subtext={`${todaysTasks.filter(t => t.completed).length}/${todaysTasks.length} tasks`}
              color="accent"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <QuickStat
              icon={BookOpen}
              label="Distractions"
              value={todayStats?.distractions || 0}
              subtext="Lower is better"
              color="red"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <QuickStat
              icon={TrendingUp}
              label="XP Earned"
              value={todayStats?.totalXP || 0}
              subtext={`${user?.level || 1} lvl today`}
              color="green"
            />
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
        >
          {/* Today's Tasks */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Today's Tasks</h2>
                <Link to="/planner">
                  <Button variant="outline" size="sm">View All</Button>
                </Link>
              </div>

              {todaysTasks.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-8"
                >
                  <p className="text-gray-600 dark:text-gray-400 mb-4">No tasks for today</p>
                  <Link to="/planner">
                    <Button variant="primary" size="sm">Add Your First Task</Button>
                  </Link>
                </motion.div>
              ) : (
                <div className="space-y-3">
                  {todaysTasks.slice(0, 5).map((task, idx) => (
                    <motion.div
                      key={task._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          task.completed
                            ? 'bg-green-500 border-green-500'
                            : 'border-gray-300 dark:border-gray-600'
                        }`}
                      >
                        {task.completed && <span className="text-white text-sm">✓</span>}
                      </motion.div>
                      <div className="flex-1">
                        <p className={`font-medium ${task.completed ? 'line-through text-gray-400' : ''}`}>
                          {task.title}
                        </p>
                        <div className="flex gap-2 mt-1">
                          <span className="px-2 py-0.5 rounded text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                            {task.category}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Focus Time Ring */}
          <Card>
            <div className="h-full flex flex-col items-center justify-center">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Focus Time Today</h3>
              <ProgressRing
                progress={Math.min((todayStats?.totalMinutes || 0) / 150 * 100, 100)}
                size={140}
                color="primary"
              >
                <div className="text-center">
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">
                    {todayStats?.totalMinutes || 0}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">minutes</p>
                </div>
              </ProgressRing>
              <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
                Goal: 150 min/day
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <motion.h2
            className="text-3xl font-black bg-gradient-to-r from-amber-500 to-rose-500 bg-clip-text text-transparent mb-6 flex items-center gap-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            🏆 Achievements
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {displayBadges.map((badge, idx) => (
              <motion.div
                key={badge.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
              >
                <BadgeCard
                  name={badge.name}
                  unlockedAt={badge.unlockedAt}
                  locked={badge.locked}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Motivational Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, type: 'spring' }}
          className="relative overflow-hidden rounded-3xl p-12 text-white text-center"
        >
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-accent-500 via-rose-500 to-primary-600 animate-gradient-shift" />

          {/* Animated Blur Circles */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -mr-32 -mt-32"
          />
          <motion.div
            animate={{ scale: [1, 1.3, 1], x: [0, -30, 0], y: [0, 20, 0] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-64 h-64 bg-white/15 rounded-full blur-3xl -ml-32 -mb-32"
          />

          {/* Content */}
          <div className="relative z-10">
            <motion.p
              className="text-5xl md:text-6xl font-black mb-4"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              You're on a roll! 🔥
            </motion.p>
            <motion.p
              className="text-lg md:text-xl text-white/90 mb-8 font-medium max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Keep up the momentum – one more focus session and you'll unlock a new badge! 🎯
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link to="/focus">
                <Button
                  variant="primary"
                  size="lg"
                  className="bg-white text-primary-600 hover:from-gray-100 hover:to-gray-100 shadow-xl font-bold uppercase tracking-wider"
                >
                  ⚡ Start Focus Session →
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </Layout>
  );
};

export default DashboardPage;
