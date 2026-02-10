import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import { userAPI } from '../services/api';
import useAuthStore from '../stores/authStore';
import { Bell, User, Sliders } from 'lucide-react';

const SettingsPage = ({ isDark, toggleDarkMode }) => {
  const { user, setUser } = useAuthStore();
  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');
  const [notifications, setNotifications] = useState(user?.notifications || {});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleProfileUpdate = async () => {
    setIsLoading(true);
    try {
      const response = await userAPI.updateProfile({
        username,
        email,
      });

      setUser({ ...user, username, email });
      setSuccessMessage('Profile updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNotificationsUpdate = async () => {
    setIsLoading(true);
    try {
      await userAPI.updateSettings({
        notifications,
      });

      setSuccessMessage('Notification settings updated!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Failed to update settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleNotification = (type) => {
    setNotifications({
      ...notifications,
      [type]: !notifications[type],
    });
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
            Settings ⚙️
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage your account and preferences
          </p>
        </motion.div>

        {/* Success Message */}
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg text-green-600 dark:text-green-400"
          >
            {successMessage}
          </motion.div>
        )}

        {/* Profile Settings */}
        <Card className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <User size={24} className="text-primary-600" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Profile Settings
            </h2>
          </div>

          <div className="space-y-4 mb-6">
            <Input
              label="Username"
              placeholder="Your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="pt-4 border-t dark:border-gray-700">
            <Button
              onClick={handleProfileUpdate}
              variant="primary"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save Profile Changes'}
            </Button>
          </div>
        </Card>

        {/* Theme Settings */}
        <Card className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Sliders size={24} className="text-accent-600" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Appearance
            </h2>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <div>
              <p className="font-semibold text-gray-900 dark:text-white">Dark Mode</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Toggle dark mode for comfortable viewing
              </p>
            </div>
            <button
              onClick={toggleDarkMode}
              className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                isDark ? 'bg-primary-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                  isDark ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Bell size={24} className="text-green-600" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Notifications
            </h2>
          </div>

          <div className="space-y-4 mb-6">
            {/* Email Notifications */}
            <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  Email Notifications
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Get email updates about your progress
                </p>
              </div>
              <button
                onClick={() => toggleNotification('email')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  notifications.email ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    notifications.email ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Push Notifications */}
            <div className="flex items-center justify-between p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">
                  Push Notifications
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Get browser notifications for reminders
                </p>
              </div>
              <button
                onClick={() => toggleNotification('push')}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  notifications.push ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    notifications.push ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="pt-4 border-t dark:border-gray-700">
            <Button
              onClick={handleNotificationsUpdate}
              variant="primary"
              size="lg"
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save Notification Settings'}
            </Button>
          </div>
        </Card>

        {/* About Section */}
        <Card>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            About FocusZen
          </h2>
          <div className="space-y-4 text-gray-600 dark:text-gray-400">
            <p>
              FocusZen is a modern productivity platform designed to help students and developers
              reclaim their focus and build consistent work habits.
            </p>
            <p>
              Using the Pomodoro Technique, gamification, and intelligent distraction tracking,
              FocusZen makes it easy to stay focused and productive.
            </p>
            <div className="pt-4 border-t dark:border-gray-700">
              <p className="text-sm">
                <strong>Version:</strong> 1.0.0
              </p>
              <p className="text-sm mt-2">
                <strong>Support:</strong> contact@focuszen.com
              </p>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default SettingsPage;
