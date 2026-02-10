import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';
import Button from './UI/Button';
import { formatTime } from '../utils/helpers';

const PomodoroTimer = ({ onSessionComplete, micro = false }) => {
  const initialMinutes = micro ? 2 : 25;
  const [seconds, setSeconds] = useState(initialMinutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  useEffect(() => {
    let interval = null;

    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds - 1);
      }, 1000);
    } else if (seconds === 0 && isActive) {
      setIsActive(false);
      setSessionsCompleted((prev) => prev + 1);
      onSessionComplete?.({
        duration: initialMinutes,
        focusType: micro ? 'micro' : 'full',
        completed: true,
      });
      // Play sound (optional)
      playNotificationSound();
    }

    return () => clearInterval(interval);
  }, [isActive, seconds, initialMinutes, micro, onSessionComplete]);

  const playNotificationSound = () => {
    // Create a simple beep sound
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.connect(gain);
    gain.connect(context.destination);
    osc.frequency.value = 800;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.3, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.5);
    osc.start(context.currentTime);
    osc.stop(context.currentTime + 0.5);
  };

  const handleReset = () => {
    setSeconds(initialMinutes * 60);
    setIsActive(false);
  };

  const progress = ((initialMinutes * 60 - seconds) / (initialMinutes * 60)) * 100;

  return (
    <div className="flex flex-col items-center justify-center gap-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-64 h-64 flex items-center justify-center"
      >
        {/* Circular progress */}
        <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 200 200">
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-gray-300 dark:text-gray-700"
          />
          <motion.circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            className="text-primary-500"
            strokeDasharray={`${2 * Math.PI * 90}`}
            strokeDashoffset={`${2 * Math.PI * 90 * (1 - progress / 100)}`}
            animate={{
              strokeDashoffset: `${2 * Math.PI * 90 * (1 - progress / 100)}`,
            }}
            transition={{ duration: 0.5 }}
          />
        </svg>

        {/* Time Display */}
        <div className="text-center">
          <motion.div
            key={seconds}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-6xl font-bold text-gray-900 dark:text-white"
          >
            {formatTime(seconds)}
          </motion.div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {micro ? 'Micro Focus' : 'Deep Focus'}
          </p>
        </div>
      </motion.div>

      {/* Controls */}
      <div className="flex gap-4">
        <Button
          onClick={() => setIsActive(!isActive)}
          variant="primary"
          size="lg"
          className="flex items-center gap-2"
        >
          {isActive ? <Pause size={20} /> : <Play size={20} />}
          {isActive ? 'Pause' : 'Start'}
        </Button>
        <Button onClick={handleReset} variant="secondary" size="lg">
          <RotateCcw size={20} />
        </Button>
      </div>

      {/* Session Counter */}
      <div className="text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">Sessions Completed</p>
        <motion.p
          key={sessionsCompleted}
          initial={{ scale: 1.5 }}
          animate={{ scale: 1 }}
          className="text-3xl font-bold text-primary-600"
        >
          {sessionsCompleted}
        </motion.p>
      </div>
    </div>
  );
};

export default PomodoroTimer;
