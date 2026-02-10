import FocusSession from '../models/FocusSession.js';
import Sleep from '../models/Sleep.js';
import EnergyLevel from '../models/EnergyLevel.js';
import User from '../models/User.js';
import { getWeekStart } from '../utils/helpers.js';

export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const sessionsToday = await FocusSession.find({
      userId,
      startTime: { $gte: today },
    });

    const totalMinutesToday = sessionsToday.reduce((sum, s) => sum + s.duration, 0);
    const distractionsToday = sessionsToday.filter((s) => s.distractionOccurred).length;

    const sleep = await Sleep.findOne({ userId, date: today });

    res.json({
      user: {
        username: user.username,
        level: user.level,
        totalXP: user.totalXP,
        badges: user.badges,
      },
      todayStats: {
        sessionsCompleted: sessionsToday.length,
        totalMinutes: totalMinutesToday,
        distractions: distractionsToday,
        sleep: sleep ? sleep.duration : 0,
      },
      stats: user.stats,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getWeeklyStats = async (req, res) => {
  try {
    const userId = req.userId;
    const weekStart = getWeekStart();

    const sessions = await FocusSession.find({
      userId,
      startTime: { $gte: weekStart },
    });

    const sleepData = await Sleep.find({
      userId,
      date: { $gte: weekStart },
    });

    // Group by day
    const dailyStats = {};
    for (let i = 0; i < 7; i++) {
      const date = new Date(weekStart);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];

      dailyStats[dateStr] = {
        sessions: 0,
        minutes: 0,
        distractions: 0,
        sleep: 0,
        xp: 0,
      };
    }

    sessions.forEach((session) => {
      const dateStr = session.startTime.toISOString().split('T')[0];
      if (dailyStats[dateStr]) {
        dailyStats[dateStr].sessions += 1;
        dailyStats[dateStr].minutes += session.duration;
        dailyStats[dateStr].xp += session.xpEarned;
        if (session.distractionOccurred) {
          dailyStats[dateStr].distractions += 1;
        }
      }
    });

    sleepData.forEach((sleep) => {
      const dateStr = sleep.date.toISOString().split('T')[0];
      if (dailyStats[dateStr]) {
        dailyStats[dateStr].sleep = sleep.duration / 60; // Convert to hours
      }
    });

    res.json({ weeklyStats: dailyStats });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getDistractionStats = async (req, res) => {
  try {
    const userId = req.userId;
    const { days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const sessions = await FocusSession.find({
      userId,
      startTime: { $gte: startDate },
    });

    const totalSessions = sessions.length;
    const distractedSessions = sessions.filter((s) => s.distractionOccurred).length;
    const distractionRate = totalSessions > 0 ? (distractedSessions / totalSessions) * 100 : 0;

    const distractionTypes = {};
    sessions.forEach((session) => {
      if (session.distractionOccurred && session.distractionType) {
        distractionTypes[session.distractionType] =
          (distractionTypes[session.distractionType] || 0) + 1;
      }
    });

    res.json({
      totalSessions,
      distractedSessions,
      distractionRate: Math.round(distractionRate),
      distractionTypes,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getFocusTimeChart = async (req, res) => {
  try {
    const userId = req.userId;
    const { days = 30 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const sessions = await FocusSession.find({
      userId,
      startTime: { $gte: startDate },
    });

    const data = {};
    for (let i = 0; i < days; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      data[dateStr] = 0;
    }

    sessions.forEach((session) => {
      const dateStr = session.startTime.toISOString().split('T')[0];
      if (data[dateStr] !== undefined) {
        data[dateStr] += session.duration;
      }
    });

    const chartData = Object.entries(data)
      .reverse()
      .map(([date, minutes]) => ({
        date,
        minutes,
      }));

    res.json({ chartData });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
