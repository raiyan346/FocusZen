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
    <div className="min-h-screen bg-primary-900">
      {/* Soft background gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-900 to-primary-800 opacity-40" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-blue/5 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="relative flex items-center justify-between px-6 py-4 border-b border-neutral-gray/10 glass-light">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
          <span className="text-2xl font-bold text-neutral-white">Focus</span>
          <span className="text-2xl font-bold text-neon-blue">Zen</span>
        </motion.div>
        <div className="flex gap-3">
          <Link to="/login"><Button variant="ghost" size="md">Sign In</Button></Link>
          <Link to="/signup"><Button variant="primary" size="md" glow>Get Started</Button></Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants}>
            <h1 className="text-5xl md:text-7xl font-black text-neutral-white mb-6 leading-tight">
              Reclaim Your
              <span className="block bg-gradient-to-r from-neon-blue to-neon-blue-light bg-clip-text text-transparent">Focus</span>
            </h1>
          </motion.div>
          <motion.p variants={itemVariants} className="text-lg md:text-xl text-neutral-gray mb-8 max-w-2xl mx-auto leading-relaxed">
            FocusZen is a smart productivity platform designed for students and developers who struggle with distractions. Using Pomodoro technique and gamification, we help you build unstoppable focus habits.
          </motion.p>
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup"><Button variant="primary" size="lg" glow>Start For Free</Button></Link>
            <Button variant="ghost" size="lg">Learn More</Button>
          </motion.div>
        </motion.div>

        {/* Hero Visual - Soft Layered Card */}
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.5 }} className="mt-16 relative">
          <div className="absolute inset-0 rounded-2xl blur-3xl bg-gradient-to-br from-neon-blue/20 to-transparent opacity-30" />
          <div className="relative rounded-md overflow-hidden glass-enhanced border border-neutral-gray/20">
            <div className="aspect-video bg-gradient-to-br from-primary-800 via-primary-900 to-primary-900 flex items-center justify-center">
              <div className="text-6xl animate-float">🎯</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative max-w-6xl mx-auto px-6 py-20">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="text-4xl font-bold text-center text-neutral-white mb-16">
          Powerful Features
        </motion.h2>
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={itemVariants} className="group relative">
                <div className="absolute inset-0 rounded-md blur-xl bg-gradient-to-br from-neon-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative glass-premium rounded-md p-8 h-full border border-neutral-gray/20 hover:border-neutral-gray/40 transition-all duration-300 hover:scale-102">
                  <Icon className="w-12 h-12 text-neon-blue mb-4" />
                  <h3 className="text-xl font-bold text-neutral-white mb-3">{feature.title}</h3>
                  <p className="text-neutral-gray leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="relative max-w-4xl mx-auto px-6 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="relative group">
          <div className="absolute inset-0 rounded-2xl blur-3xl bg-gradient-to-r from-neon-blue/20 via-transparent to-neon-blue/20 opacity-40" />
          <div className="relative glass-enhanced rounded-md p-12 border border-neutral-gray/20">
            <h2 className="text-4xl font-bold text-neutral-white mb-4">Ready to Level Up Your Productivity?</h2>
            <p className="text-lg text-neutral-gray mb-8">Join thousands of students and developers who have reclaimed their focus.</p>
            <Link to="/signup"><Button variant="primary" size="lg" glow>Start Your Free Trial</Button></Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-neutral-gray/10 py-8 px-6">
        <div className="max-w-6xl mx-auto text-center text-neutral-gray">
          <p>© 2024 FocusZen. Built with focus for focused minds.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
