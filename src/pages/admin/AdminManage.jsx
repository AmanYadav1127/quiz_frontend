import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Users, FileText, Trash2, Edit3, ShieldAlert } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import toast from 'react-hot-toast';

export default function AdminManage() {
  const [quizzes, setQuizzes] = useState([
    { id: 1, title: 'React Fundamentals', creator: 'admin@quiz.ai', plays: 120, status: 'Active' },
    { id: 2, title: 'World History', creator: 'teacher@school.edu', plays: 45, status: 'Active' },
    { id: 3, title: 'Machine Learning Basics', creator: 'admin@quiz.ai', plays: 300, status: 'Draft' },
  ]);

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this quiz?')) {
      setQuizzes(quizzes.filter(q => q.id !== id));
      toast.success('Quiz deleted successfully');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-2">
        <ShieldAlert className="text-primary" size={28} />
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
      </div>
      <p className="text-foreground/60">Manage all quizzes, users, and system settings.</p>

      <div className="grid sm:grid-cols-3 gap-6">
        <Card className="p-6 flex items-center gap-4 border-primary/20">
          <div className="p-3 bg-primary/10 text-primary rounded-xl"><FileText size={24} /></div>
          <div>
            <p className="text-sm text-foreground/60">Total Quizzes</p>
            <p className="text-2xl font-bold">{quizzes.length}</p>
          </div>
        </Card>
        <Card className="p-6 flex items-center gap-4">
          <div className="p-3 bg-surface border border-border text-foreground rounded-xl"><Users size={24} /></div>
          <div>
            <p className="text-sm text-foreground/60">Total Users</p>
            <p className="text-2xl font-bold">1,204</p>
          </div>
        </Card>
        <Card className="p-6 flex items-center gap-4">
          <div className="p-3 bg-surface border border-border text-foreground rounded-xl"><Settings size={24} /></div>
          <div>
            <p className="text-sm text-foreground/60">System Status</p>
            <p className="text-2xl font-bold text-emerald-500">Healthy</p>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-6 border-b border-border flex justify-between items-center">
          <h2 className="text-xl font-semibold">Manage Quizzes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface/50 border-b border-border text-foreground/60">
              <tr>
                <th className="px-6 py-4 font-medium">Quiz Title</th>
                <th className="px-6 py-4 font-medium">Creator</th>
                <th className="px-6 py-4 font-medium">Plays</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {quizzes.map((quiz, index) => (
                <motion.tr 
                  key={quiz.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="hover:bg-surface/30 transition-colors"
                >
                  <td className="px-6 py-4 font-medium">{quiz.title}</td>
                  <td className="px-6 py-4 text-foreground/70">{quiz.creator}</td>
                  <td className="px-6 py-4">{quiz.plays}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      quiz.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-surface border-border text-foreground/60'
                    }`}>
                      {quiz.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="sm" className="px-2">
                        <Edit3 size={16} />
                      </Button>
                      <Button variant="danger" size="sm" className="px-2" onClick={() => handleDelete(quiz.id)}>
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
