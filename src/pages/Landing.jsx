import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Zap, Shield, Sparkles, ChevronRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function Landing() {
  const features = [
    {
      icon: <Brain className="text-primary" size={24} />,
      title: 'AI-Powered Generation',
      description: 'Transform any text or document into a comprehensive quiz instantly using our advanced ML models.',
    },
    {
      icon: <Zap className="text-yellow-500" size={24} />,
      title: 'Real-time Analytics',
      description: 'Track your performance with detailed statistics and insights to identify areas for improvement.',
    },
    {
      icon: <Shield className="text-emerald-500" size={24} />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security ensuring your data and assessment results are always protected.',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navbar placeholder */}
      <nav className="absolute top-0 w-full p-6 flex justify-between items-center z-50">
        <div className="flex items-center gap-2 text-2xl font-bold tracking-tighter">
          <Sparkles className="text-primary" />
          <span>Quiz<span className="text-primary">AI</span></span>
        </div>
        <div className="flex gap-4">
          <Link to="/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link to="/signup">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 lg:pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 space-y-8 max-w-4xl"
        >
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
            Master Any Topic with <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
              Intelligent Quizzes
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-foreground/70 max-w-2xl mx-auto">
            Create, share, and attempt quizzes seamlessly. Leverage our AI to generate tests from paragraphs or build them manually for your audience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/signup">
              <Button size="lg" className="w-full sm:w-auto gap-2 text-lg">
                Start Creating Free <ChevronRight size={20} />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto text-lg">
                View Dashboard
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Dashboard Preview / Abstract Image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mt-20 w-full max-w-5xl rounded-2xl glass p-2"
        >
          <div className="rounded-xl overflow-hidden border border-white/5 bg-surface/50 aspect-video flex items-center justify-center">
            {/* Placeholder for an actual dashboard screenshot */}
            <div className="text-foreground/30 flex flex-col items-center gap-4">
              <Brain size={64} />
              <p className="text-xl font-medium tracking-wide uppercase">App Interface Preview</p>
            </div>
          </div>
        </motion.div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-32 w-full text-left">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex flex-col gap-4"
            >
              <div className="p-3 bg-surface rounded-xl w-fit border border-border">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
