// Format time from seconds to MM:SS
export const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

// Format hours and minutes
export const formatDuration = (minutes) => {
  if (minutes < 60) {
    return `${minutes}m`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}m`;
};

// Get current date as YYYY-MM-DD
export const getCurrentDate = () => {
  const today = new Date();
  return today.toISOString().split('T')[0];
};

// Get week start and end dates
export const getWeekRange = () => {
  const today = new Date();
  const day = today.getDay();
  const diff = today.getDate() - day;
  const weekStart = new Date(today.setDate(diff));
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);
  return { weekStart, weekEnd };
};

// Format date
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

// Format date and time
export const formatDateTime = (date) => {
  return new Date(date).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

// Get greeting based on time of day
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
};

// Calculate productivity score
export const calculateProductivityScore = (focusMinutes, distractions, sleepHours) => {
  let score = 0;

  // Focus contribution (max 40 points)
  score += Math.min(40, (focusMinutes / 60) * 40);

  // Distraction contribution (negative)
  score -= Math.min(20, distractions * 5);

  // Sleep contribution (max 40 points)
  if (sleepHours >= 8) {
    score += 40;
  } else if (sleepHours >= 6) {
    score += sleepHours * 5;
  } else {
    score += sleepHours * 3;
  }

  return Math.max(0, Math.min(100, Math.round(score)));
};

// Get badge description
export const getBadgeDescription = (badgeName) => {
  const descriptions = {
    'Early Bird': 'Started a session before 8 AM',
    'Deep Focus': 'Completed 10 uninterrupted sessions',
    'No Distraction Day': 'Completed a full day without distractions',
    'Week Warrior': 'Maintained a 7-day streak',
    'Night Owl': 'Completed late night focus sessions',
  };
  return descriptions[badgeName] || 'Unknown badge';
};

// Get level color
export const getLevelColor = (level) => {
  if (level <= 5) return 'text-green-500';
  if (level <= 10) return 'text-blue-500';
  if (level <= 15) return 'text-purple-500';
  if (level <= 20) return 'text-pink-500';
  return 'text-red-500';
};

// Validate email
export const isValidEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate password
export const isValidPassword = (password) => {
  return password.length >= 6;
};
