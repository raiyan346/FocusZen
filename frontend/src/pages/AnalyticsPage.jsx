import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Layout from '../components/Layout';
import Card from '../components/UI/Card';
import StatCard from '../components/StatCard';
import { analyticsAPI } from '../services/api';
import { TrendingUp, PieChart as PieChartIcon, BarChart3 } from 'lucide-react';

const AnalyticsPage = ({ isDark, toggleDarkMode }) => {
  const [weeklyData, setWeeklyData] = useState([]);
  const [focusData, setFocusData] = useState([]);
  const [distractionStats, setDistractionStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [weeklyRes, focusRes, distractionRes] = await Promise.all([
        analyticsAPI.getWeekly(),
        analyticsAPI.getFocusTime(),
        analyticsAPI.getDistraction(),
      ]);

      // Format weekly data for charts
      const formattedWeekly = Object.entries(weeklyRes.data.weeklyStats).map(
        ([date, stats]) => ({
          date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
          minutes: Math.round(stats.minutes),
          xp: stats.xp,
          distractions: stats.distractions,
        })
      );

      setWeeklyData(formattedWeekly);
      setFocusData(focusRes.data.chartData);
      setDistractionStats(distractionRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
      setLoading(false);
    }
  };

  const COLORS = ['#0ea5e9', '#a855f7', '#ec4899', '#f59e0b', '#10b981', '#6366f1'];

  const renderDistractionsChart = () => {
    if (!distractionStats || Object.keys(distractionStats.distractionTypes).length === 0) {
      return (
        <Card>
          <p className="text-center text-gray-600 dark:text-gray-400">No distraction data</p>
        </Card>
      );
    }

    const chartData = Object.entries(distractionStats.distractionTypes).map(([type, count]) => ({
      name: type.charAt(0).toUpperCase() + type.slice(1),
      value: count,
    }));

    return (
      <Card>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
          Distraction Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, value }) => `${name}: ${value}`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Card>
    );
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Analytics Dashboard 📊
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Track your productivity trends and patterns
          </p>
        </motion.div>

        {loading ? (
          <Card className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400">Loading analytics...</p>
          </Card>
        ) : (
          <>
            {/* Key Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <StatCard
                title="Distraction Rate"
                value={`${distractionStats?.distractionRate || 0}%`}
                icon={TrendingUp}
                color="red"
              />
              <StatCard
                title="Total Sessions"
                value={distractionStats?.totalSessions || 0}
                icon={BarChart3}
                color="primary"
              />
              <StatCard
                title="Focus Time"
                value={`${Math.round((focusData.reduce((sum, d) => sum + d.minutes, 0)) / 60)}h`}
                icon={PieChartIcon}
                color="green"
              />
            </div>

            {/* Weekly Focus Time Chart */}
            <Card className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                Weekly Focus Time
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: isDark ? '#1f2937' : '#ffffff',
                      border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="minutes"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    dot={{ fill: '#0ea5e9', r: 6 }}
                    activeDot={{ r: 8 }}
                    name="Focus Minutes"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* XP Progress */}
              <Card>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Weekly XP Earned
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" stroke="#6b7280" />
                    <YAxis stroke="#6b7280" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: isDark ? '#1f2937' : '#ffffff',
                        border: `1px solid ${isDark ? '#374151' : '#e5e7eb'}`,
                      }}
                    />
                    <Bar dataKey="xp" fill="#a855f7" name="XP" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Distractions Chart */}
              {renderDistractionsChart()}
            </div>

            {/* Detailed Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Focus Statistics
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-400">Total Sessions</span>
                    <span className="text-2xl font-bold text-primary-600">
                      {distractionStats?.totalSessions}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b dark:border-gray-700">
                    <span className="text-gray-600 dark:text-gray-400">Focused Sessions</span>
                    <span className="text-2xl font-bold text-green-600">
                      {distractionStats?.totalSessions -
                        distractionStats?.distractedSessions}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">Distracted Sessions</span>
                    <span className="text-2xl font-bold text-red-600">
                      {distractionStats?.distractedSessions}
                    </span>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Main Distractions
                </h3>
                <div className="space-y-3">
                  {Object.entries(distractionStats?.distractionTypes || {})
                    .sort(([, a], [, b]) => b - a)
                    .slice(0, 5)
                    .map(([type, count]) => (
                      <div key={type} className="flex justify-between items-center">
                        <span className="capitalize text-gray-700 dark:text-gray-300">
                          {type}
                        </span>
                        <div className="flex items-center gap-2">
                          <div className="w-32 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-red-500 to-orange-500"
                              initial={{ width: 0 }}
                              animate={{
                                width: `${(count / Math.max(...Object.values(distractionStats.distractionTypes))) * 100}%`,
                              }}
                              transition={{ duration: 0.8 }}
                            />
                          </div>
                          <span className="text-sm font-semibold w-8">{count}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default AnalyticsPage;
