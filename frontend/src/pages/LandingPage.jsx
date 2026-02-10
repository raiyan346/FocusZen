import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Target, BarChart3, Award, Moon, Smartphone } from 'lucide-react';
import Button from '../components/UI/Button';

const LandingPage = () => {
  const features = [
    {
      icon: Zap,
      title: 'Pomodoro Timer',
      description: 'Stay focused with 25-minute sessions and 5-minute breaks',
      color: 'primary',
    },
    {
      icon: Target,
      title: 'Smart Planning',
      description: 'Limit yourself to 3 priority tasks per day for maximum focus',
      color: 'accent',
    },
    {
      icon: Smartphone,
      title: 'Distraction Tracking',
      description: 'Log mobile distractions and identify your productivity patterns',
      color: 'blue',
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Visualize your focus time, sleep patterns, and productivity trends',
      color: 'green',
    },
    {
      icon: Award,
      title: 'Gamification',
      description: 'Earn XP, unlock levels, and unlock badges for achievements',
      color: 'purple',
    },
    {
      icon: Moon,
      title: 'Sleep Tracking',
      description: 'Monitor your sleep and energy levels to optimize productivity',
      color: 'indigo',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 dark:from-gray-900 dark:to-gray-800">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2"
        >
          <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
            Focus
          </span>
          <span className="text-2xl font-bold text-gray-900 dark:text-white">Zen</span>
        </motion.div>

        <div className="flex gap-3">
          <Link to="/login">
            <Button variant="ghost" size="md">
              Sign In
            </Button>
          </Link>
          <Link to="/signup">
            <Button variant="primary" size="md">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
            Reclaim Your
            <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
              {' '}
              Focus
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            FocusZen is a smart productivity platform designed for students and developers who
            struggle with distractions. Using Pomodoro technique and gamification, we help you
            build unstoppable focus habits.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button variant="primary" size="lg">
                Start For Free
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              Watch Demo
            </Button>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-16 rounded-2xl overflow-hidden shadow-2xl"
        >
          <div className="aspect-video bg-gradient-to-br from-primary-100 to-accent-100 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center">
            <div className="text-6xl">🎯</div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16"
        >
          Powerful Features
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="backdrop-blur-md bg-white/10 dark:bg-black/20 border border-white/20 dark:border-white/10 rounded-2xl p-8 hover:shadow-lg transition-all"
              >
                <Icon className="w-12 h-12 text-primary-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="backdrop-blur-md bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-12 text-white"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Level Up Your Productivity?</h2>
          <p className="text-lg opacity-90 mb-8">
            Join thousands of students and developers who have reclaimed their focus.
          </p>
          <Link to="/signup">
            <Button variant="primary" size="lg">
              Start Your Free Trial
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t dark:border-gray-800 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-gray-600 dark:text-gray-400">
          <p>© 2024 FocusZen. Built with ❤️ for focused minds.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
