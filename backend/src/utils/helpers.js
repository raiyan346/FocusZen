import jwt from 'jsonwebtoken';

export const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

export const generateRefreshToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRE || '30d',
  });
};

export const calculateXP = (focusType, distractionOccurred) => {
  let xp = 0;

  if (focusType === 'full') {
    xp = 25; // 25 minutes = 25 XP
  } else if (focusType === 'micro') {
    xp = 2; // 2 minutes = 2 XP
  }

  // Bonus for no distraction
  if (!distractionOccurred) {
    xp += 10;
  }

  return xp;
};

export const getCurrentDate = () => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
};

export const getWeekStart = (date = new Date()) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  return new Date(d.setDate(diff));
};

export const calculateSleepDuration = (sleepTime, wakeTime) => {
  const sleep = new Date(sleepTime);
  const wake = new Date(wakeTime);
  return Math.round((wake - sleep) / (1000 * 60)); // in minutes
};
