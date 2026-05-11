import { motion } from 'framer-motion';
import { Play, Plus, Brain, Trophy, Target, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

export default function Dashboard() {
  const stats = [
    { title: 'Total Quizzes', value: '12', icon: Brain, color: 'text-primary' },
    { title: 'Average Score', value: '85%', icon: Target, color: 'text-emerald-500' },
    { title: 'Time Spent', value: '4.5h', icon: Clock, color: 'text-purple-500' },
    { title: 'Achievements', value: '7', icon: Trophy, color: 'text-yellow-500' },
  ];

  const recentQuizzes = [
    { id: 1, title: 'React Fundamentals', category: 'Programming', score: '90%', date: '2 days ago' },
    { id: 2, title: 'World History', category: 'History', score: '75%', date: '1 week ago' },
    { id: 3, title: 'Machine Learning Basics', category: 'AI', score: '88%', date: '2 weeks ago' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-foreground/60 mt-1">Welcome back! Here's your learning overview.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/quiz/ai-gen">
            <Button variant="secondary" className="gap-2">
              <Brain size={18} />
              AI Generate
            </Button>
          </Link>
          <Link to="/quiz/create">
            <Button className="gap-2">
              <Plus size={18} />
              Create Quiz
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
      >
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={i} variants={itemVariants}>
              <Card className="p-5 flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-surface border border-border ${stat.color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground/60">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-xl font-semibold mb-4">Recent Quizzes</h2>
        <div className="grid gap-4">
          {recentQuizzes.map((quiz) => (
            <Card key={quiz.id} className="p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-colors hover:border-primary/50">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-medium">{quiz.title}</h3>
                  <span className="text-xs px-2 py-1 rounded-full bg-surface border border-border text-foreground/70">
                    {quiz.category}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-foreground/50">
                  <span>Score: <span className="font-medium text-foreground">{quiz.score}</span></span>
                  <span>•</span>
                  <span>{quiz.date}</span>
                </div>
              </div>
              
              <Link to={`/quiz/attempt/${quiz.id}`} className="w-full sm:w-auto">
                <Button variant="secondary" size="sm" className="w-full gap-2">
                  <Play size={16} className="text-primary" />
                  Retake
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
