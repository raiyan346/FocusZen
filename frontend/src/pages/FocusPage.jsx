import { useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Modal from '../components/UI/Modal';
import PomodoroTimer from '../components/PomodoroTimer';
import { sessionAPI } from '../services/api';
import useFocusStore from '../stores/focusStore';

const FocusPage = ({ isDark, toggleDarkMode }) => {
  const [focusMode, setFocusMode] = useState(null); // 'full', 'micro', null
  const [showDistractionModal, setShowDistractionModal] = useState(false);
  const [hasDistraction, setHasDistraction] = useState(false);
  const [distractionType, setDistractionType] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { addSession } = useFocusStore();

  const handleSessionComplete = async (sessionData) => {
    setShowDistractionModal(true);
  };

  const submitDistractionData = async () => {
    setIsSubmitting(true);
    try {
      const response = await sessionAPI.createSession({
        duration: focusMode === 'micro' ? 2 : 25,
        focusType: focusMode,
        distractionOccurred: hasDistraction,
        distractionType: hasDistraction ? distractionType : null,
        notes,
      });

      addSession(response.data.session);
      setShowDistractionModal(false);
      setFocusMode(null);
      setHasDistraction(false);
      setDistractionType('');
      setNotes('');
    } catch (error) {
      console.error('Failed to submit session:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const distractionOptions = [
    { value: 'mobile', label: '📱 Mobile Phone' },
    { value: 'web', label: '🌐 Web Browsing' },
    { value: 'social', label: '👥 Social Media' },
    { value: 'email', label: '📧 Email' },
    { value: 'messages', label: '💬 Messaging' },
    { value: 'other', label: '🤔 Other' },
  ];

  return (
    <Layout isDark={isDark} toggleDarkMode={toggleDarkMode}>
      <div className="p-6 overflow-auto h-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Focus Mode ⚡
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Minimize distractions and maximize your productivity
          </p>
        </motion.div>

        {/* Mode Selection */}
        {!focusMode ? (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Full Focus */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFocusMode('full')}
                className="group"
              >
                <Card className="text-center h-full">
                  <div className="text-6xl mb-4">⏱️</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Deep Focus
                  </h3>
                  <p className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                    25 min
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Complete a full Pomodoro session with 5-minute break
                  </p>
                  <Button variant="primary" size="lg" className="w-full">
                    Start 25 Minutes
                  </Button>
                </Card>
              </motion.button>

              {/* Micro Focus */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFocusMode('micro')}
                className="group"
              >
                <Card className="text-center h-full">
                  <div className="text-6xl mb-4">⚡</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Micro Focus
                  </h3>
                  <p className="text-4xl font-bold text-accent-600 dark:text-accent-400 mb-2">
                    2 min
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Just getting started? Begin with a quick 2-minute session
                  </p>
                  <Button variant="accent" size="lg" className="w-full">
                    Start 2 Minutes
                  </Button>
                </Card>
              </motion.button>
            </div>

            {/* Tips */}
            <Card className="border-l-4 border-primary-500">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">💡 Pro Tips</h3>
              <ul className="space-y-2 text-gray-600 dark:text-gray-400 text-sm">
                <li>✓ Put your phone in another room</li>
                <li>✓ Close unnecessary browser tabs</li>
                <li>✓ Use Do Not Disturb mode</li>
                <li>✓ Let others know you're in focus mode</li>
              </ul>
            </Card>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto mb-8">
            <Card>
              <PomodoroTimer
                micro={focusMode === 'micro'}
                onSessionComplete={handleSessionComplete}
              />

              <div className="mt-8 text-center">
                <Button
                  onClick={() => setFocusMode(null)}
                  variant="ghost"
                  size="md"
                >
                  ← Back to Mode Selection
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Distraction Tracker Modal */}
        <Modal
          isOpen={showDistractionModal}
          onClose={() => setShowDistractionModal(false)}
          title="Session Complete! 🎉"
          size="md"
        >
          <div className="space-y-4">
            <p className="text-gray-700 dark:text-gray-300">
              Did you use your mobile phone during this session?
            </p>

            <div className="space-y-2 mb-4">
              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <input
                  type="radio"
                  checked={!hasDistraction}
                  onChange={() => {
                    setHasDistraction(false);
                    setDistractionType('');
                  }}
                  className="w-4 h-4"
                />
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  No, I stayed focused! 💪
                </span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
                <input
                  type="radio"
                  checked={hasDistraction}
                  onChange={() => setHasDistraction(true)}
                  className="w-4 h-4"
                />
                <span className="font-medium text-gray-700 dark:text-gray-300">
                  Yes, I got distracted
                </span>
              </label>
            </div>

            {hasDistraction && (
              <div className="space-y-3 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  What distracted you?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {distractionOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setDistractionType(option.value)}
                      className={`px-3 py-2 rounded text-sm font-medium transition-all ${
                        distractionType === option.value
                          ? 'bg-primary-600 text-white'
                          : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <textarea
              placeholder="Add notes about your session (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white"
              rows="3"
            />

            <Button
              onClick={submitDistractionData}
              variant="primary"
              size="lg"
              disabled={isSubmitting || (hasDistraction && !distractionType)}
              className="w-full"
            >
              {isSubmitting ? 'Saving...' : 'Save Session'}
            </Button>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};

export default FocusPage;
