import User from '../models/User.js';

export const getProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        theme: user.theme,
        level: user.level,
        totalXP: user.totalXP,
        badges: user.badges,
        stats: user.stats,
        notifications: user.notifications,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { username, email } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (username) user.username = username;
    if (email) user.email = email;

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const userId = req.userId;
    const { theme, notifications } = req.body;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (theme) user.theme = theme;
    if (notifications) user.notifications = notifications;

    await user.save();

    res.json({
      message: 'Settings updated successfully',
      settings: {
        theme: user.theme,
        notifications: user.notifications,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const addSleepLog = async (req, res) => {
  try {
    const userId = req.userId;
    const { sleepTime, wakeTime, quality, notes } = req.body;

    const user = await User.findById(userId);

    user.sleep.lastSleepTime = sleepTime;
    user.sleep.lastWakeTime = wakeTime;

    // Calculate duration
    const sleep = new Date(sleepTime);
    const wake = new Date(wakeTime);
    const duration = (wake - sleep) / (1000 * 60 * 60); // in hours

    user.sleep.averageSleep = (user.sleep.averageSleep + duration) / 2;

    await user.save();

    res.json({
      message: 'Sleep logged successfully',
      sleep: user.sleep,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
