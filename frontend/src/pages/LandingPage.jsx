import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Target, BarChart3, Award, Moon, Smartphone } from 'lucide-react';
import Button from '../components/UI/Button';

const LandingPage = () => {
  const features = [
    { icon: Zap, title: 'Pomodoro Timer', description: 'Stay focused with 25-minute sessions and 5-minute breaks' },
    { icon: Target, title: 'Smart Planning', description: 'Limit yourself to 3 priority tasks per day for maximum focus' },
    { icon: Smartphone, title: 'Distraction Tracking', description: 'Log mobile distractions and identify your productivity patterns' },
    { icon: BarChart3, title: 'Analytics', description: 'Visualize your focus time, sleep patterns, and productivity trends' },
    { icon: Award, title: 'Gamification', description: 'Earn XP, unlock levels, and unlock badges for achievements' },
    { icon: Moon, title: 'Sleep Tracking', description: 'Monitor your sleep and energy levels to optimize productivity' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Subtle background elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#3B82F6]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#A1A1AA]/5 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="relative flex items-center justify-between px-6 py-4 backdrop-blur-md bg-black/40 border-b border-white/10">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-center gap-2"
        >
          <span className="text-2xl font-bold text-white">Focus</span>
          <span className="text-2xl font-bold text-[#3B82F6]">Zen</span>
        </motion.div>
        <div className="flex gap-3">
          <Link to="/login">
            <Button variant="ghost" size="md" className="hover:bg-white/5 transition-colors duration-300">
              Sign In
            </Button>
          </Link>
          <Link to="/signup">
            <Button
              variant="primary"
              size="md"
              className="bg-[#3B82F6] hover:bg-[#3B82F6]/90 shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300 hover:scale-105"
            >
              Get Started
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Reclaim Your
              <span className="block text-[#3B82F6]">Focus</span>
            </h1>
          </motion.div>
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-[#A1A1AA] mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            FocusZen is a smart productivity platform designed for students and developers who struggle with distractions. Using Pomodoro technique and gamification, we help you build unstoppable focus habits.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button
                variant="primary"
                size="lg"
                className="bg-[#3B82F6] hover:bg-[#3B82F6]/90 shadow-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all duration-300 hover:scale-105"
              >
                Start For Free
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="lg"
              className="border border-white/20 hover:bg-white/5 transition-all duration-300"
            >
              Learn More
            </Button>
          </motion.div>
        </motion.div>

        {/* Hero Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-16 relative"
        >
          <div className="absolute inset-0 rounded-2xl blur-3xl bg-[#3B82F6]/10 opacity-30" />
          <div className="relative rounded-lg overflow-hidden backdrop-blur-xl bg-black/50 border border-white/10 shadow-2xl">
            <div className="aspect-video bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center">
              <div className="text-6xl">🎯</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative max-w-6xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl font-bold text-center text-white mb-16"
        >
          Powerful Features
        </motion.h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative"
              >
                <div className="absolute inset-0 rounded-lg blur-xl bg-[#3B82F6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative backdrop-blur-xl bg-black/40 rounded-lg p-8 h-full border border-white/10 hover:border-[#3B82F6]/30 transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                  <Icon className="w-12 h-12 text-[#3B82F6] mb-4" />
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-[#A1A1AA] leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="relative max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative group"
        >
          <div className="absolute inset-0 rounded-2xl blur-3xl bg-[#3B82F6]/10 opacity-40" />
          <div className="relative backdrop-blur-xl bg-black/60 rounded-lg p-12 border border-white/10 shadow-2xl">
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Level Up Your Productivity?</h2>
            <p className="text-lg text-[#A1A1AA] mb-8">Join thousands of students and developers who have reclaimed their focus.</p>
            <Link to="/signup">
              <Button
                variant="primary"
                size="lg"
                className="bg-[#3B82F6] hover:bg-[#3B82F6]/90 shadow-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all duration-300 hover:scale-105"
              >
                Start Your Free Trial
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-[#A1A1AA]">
          <p>© 2024 FocusZen. Built with focus for focused minds.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
