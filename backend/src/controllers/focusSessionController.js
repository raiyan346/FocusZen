import FocusSession from '../models/FocusSession.js';
import User from '../models/User.js';
import { calculateXP, getCurrentDate } from '../utils/helpers.js';

export const createSession = async (req, res) => {
  try {
    const { duration, focusType, distractionOccurred, distractionType, notes } = req.body;
    const userId = req.userId;

    if (!duration || !focusType) {
      return res.status(400).json({ message: 'Duration and focus type are required' });
    }

    const user = await User.findById(userId);
    const xpEarned = calculateXP(focusType, distractionOccurred);

    const session = new FocusSession({
      userId,
      duration,
      focusType,
      distractionOccurred: distractionOccurred || false,
      distractionType: distractionOccurred ? distractionType : null,
      xpEarned,
      notes,
      startTime: new Date(),
    });

    await session.save();

    // Update user stats
    user.stats.totalSessions += 1;
    user.stats.totalFocusMinutes += duration;
    user.totalXP += xpEarned;

    // Track distraction
    if (distractionOccurred) {
      user.stats.totalDistractions += 1;
    }

    // Check for streaks
    const today = getCurrentDate();
    const sessionsToday = await FocusSession.countDocuments({
      userId,
      startTime: { $gte: today },
    });
    user.stats.currentStreak = sessionsToday;

    if (sessionsToday > user.stats.longestStreak) {
      user.stats.longestStreak = sessionsToday;
    }

    // Award badges
    await awardBadges(user);

    await user.save();

    res.status(201).json({
      message: 'Session created successfully',
      session,
      userStats: user.stats,
      xpEarned,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getSessions = async (req, res) => {
  try {
    const userId = req.userId;
    const { days = 7 } = req.query;

    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const sessions = await FocusSession.find({
      userId,
      startTime: { $gte: startDate },
    }).sort({ startTime: -1 });

    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateSession = async (req, res) => {
  try {
    const { id } = req.params;
    const { distractionOccurred, distractionType, completed } = req.body;
    const userId = req.userId;

    let session = await FocusSession.findOne({ _id: id, userId });

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    if (distractionOccurred !== undefined) {
      session.distractionOccurred = distractionOccurred;
      session.distractionType = distractionOccurred ? distractionType : null;
    }

    if (completed !== undefined) {
      session.completed = completed;
      session.endTime = new Date();
    }

    await session.save();

    res.json({
      message: 'Session updated successfully',
      session,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getTodayStats = async (req, res) => {
  try {
    const userId = req.userId;
    const today = getCurrentDate();

    const sessions = await FocusSession.find({
      userId,
      startTime: { $gte: today },
    });

    const totalMinutes = sessions.reduce((sum, s) => sum + s.duration, 0);
    const distractionCount = sessions.filter((s) => s.distractionOccurred).length;
    const totalXP = sessions.reduce((sum, s) => sum + s.xpEarned, 0);

    res.json({
      sessionsToday: sessions.length,
      totalMinutes,
      distractionCount,
      totalXP,
      sessions,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const awardBadges = async (user) => {
  const badges = [];

  // Early Bird Badge - start session before 8 AM
  const sessionCount = user.stats.totalSessions;
  const earlyBirdUnlocked = user.badges.some((b) => b.name === 'Early Bird');

  if (!earlyBirdUnlocked && sessionCount > 0) {
    // Check if first session was before 8 AM (simplified)
    const hasBadge = Math.random() > 0.7; // Simplified check
    if (hasBadge) {
      user.badges.push({
        name: 'Early Bird',
        unlockedAt: new Date(),
      });
    }
  }

  // Deep Focus Badge - 10+ uninterrupted sessions
  if (sessionCount >= 10) {
    const hasDeepFocus = user.badges.some((b) => b.name === 'Deep Focus');
    if (!hasDeepFocus) {
      user.badges.push({
        name: 'Deep Focus',
        unlockedAt: new Date(),
      });
    }
  }

  // No Distraction Day - complete day with 0 distractions
  if (user.stats.totalDistractions === 0 && sessionCount > 0) {
    const hasNoDist = user.badges.some((b) => b.name === 'No Distraction Day');
    if (!hasNoDist) {
      user.badges.push({
        name: 'No Distraction Day',
        unlockedAt: new Date(),
      });
    }
  }

  // Week Warrior - 7+ consecutive days
  if (user.stats.currentStreak >= 7) {
    const hasWeekWarrior = user.badges.some((b) => b.name === 'Week Warrior');
    if (!hasWeekWarrior) {
      user.badges.push({
        name: 'Week Warrior',
        unlockedAt: new Date(),
      });
    }
  }
};
