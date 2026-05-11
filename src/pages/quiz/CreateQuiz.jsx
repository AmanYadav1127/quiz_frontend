import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Save, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export default function CreateQuiz() {
  const navigate = useNavigate();
  const [quizData, setQuizData] = useState({ title: '', category: '' });
  const [questions, setQuestions] = useState([
    {
      id: 1,
      text: '',
      options: [
        { id: 1, text: '', isCorrect: true },
        { id: 2, text: '', isCorrect: false },
      ],
    },
  ]);
  const [isSaving, setIsSaving] = useState(false);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: Date.now(),
        text: '',
        options: [
          { id: 1, text: '', isCorrect: true },
          { id: 2, text: '', isCorrect: false },
        ],
      },
    ]);
  };

  const removeQuestion = (qId) => {
    if (questions.length === 1) return toast.error('You need at least one question.');
    setQuestions(questions.filter((q) => q.id !== qId));
  };

  const updateQuestionText = (qId, text) => {
    setQuestions(questions.map((q) => (q.id === qId ? { ...q, text } : q)));
  };

  const addOption = (qId) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === qId) {
          if (q.options.length >= 6) {
            toast.error('Maximum 6 options allowed');
            return q;
          }
          return {
            ...q,
            options: [...q.options, { id: Date.now(), text: '', isCorrect: false }],
          };
        }
        return q;
      })
    );
  };

  const removeOption = (qId, optId) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === qId) {
          if (q.options.length <= 2) {
            toast.error('Minimum 2 options required');
            return q;
          }
          return { ...q, options: q.options.filter((o) => o.id !== optId) };
        }
        return q;
      })
    );
  };

  const updateOptionText = (qId, optId, text) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === qId) {
          return {
            ...q,
            options: q.options.map((o) => (o.id === optId ? { ...o, text } : o)),
          };
        }
        return q;
      })
    );
  };

  const setCorrectOption = (qId, optId) => {
    setQuestions(
      questions.map((q) => {
        if (q.id === qId) {
          return {
            ...q,
            options: q.options.map((o) => ({ ...o, isCorrect: o.id === optId })),
          };
        }
        return q;
      })
    );
  };

  const handleSave = async () => {
    if (!quizData.title) return toast.error('Quiz title is required');
    
    // Basic validation
    for (const q of questions) {
      if (!q.text) return toast.error('All questions must have text');
      for (const o of q.options) {
        if (!o.text) return toast.error('All options must have text');
      }
    }

    setIsSaving(true);
    try {
      // Mock API call
      // await api.post('/api/quizzes', { ...quizData, questions });
      await new Promise(res => setTimeout(res, 1000));
      toast.success('Quiz created successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error('Failed to save quiz');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="px-2" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Create Quiz</h1>
            <p className="text-foreground/60">Manually add questions and options.</p>
          </div>
        </div>
        <Button onClick={handleSave} isLoading={isSaving} className="gap-2">
          <Save size={18} /> Save Quiz
        </Button>
      </div>

      <Card className="mb-8 space-y-4">
        <h2 className="text-xl font-semibold mb-4">Quiz Details</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input 
            label="Quiz Title" 
            placeholder="e.g. Advanced React Hooks" 
            value={quizData.title}
            onChange={(e) => setQuizData({ ...quizData, title: e.target.value })}
          />
          <Input 
            label="Category" 
            placeholder="e.g. Programming" 
            value={quizData.category}
            onChange={(e) => setQuizData({ ...quizData, category: e.target.value })}
          />
        </div>
      </Card>

      <div className="space-y-6">
        <AnimatePresence>
          {questions.map((q, index) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Card className="relative overflow-visible">
                <div className="absolute -left-3 -top-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shadow-lg">
                  {index + 1}
                </div>
                
                <div className="flex justify-between items-start gap-4 mb-4 pl-4">
                  <Input 
                    placeholder="Enter your question here..." 
                    className="flex-1"
                    value={q.text}
                    onChange={(e) => updateQuestionText(q.id, e.target.value)}
                  />
                  <Button variant="danger" size="sm" onClick={() => removeQuestion(q.id)} className="shrink-0 px-3">
                    <Trash2 size={16} />
                  </Button>
                </div>

                <div className="pl-4 space-y-3">
                  {q.options.map((opt, oIndex) => (
                    <div key={opt.id} className="flex items-center gap-3">
                      <button
                        onClick={() => setCorrectOption(q.id, opt.id)}
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                          opt.isCorrect ? 'border-emerald-500 bg-emerald-500/20 text-emerald-500' : 'border-border hover:border-emerald-500/50'
                        }`}
                      >
                        {opt.isCorrect && <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />}
                      </button>
                      <Input 
                        placeholder={`Option ${oIndex + 1}`} 
                        className={`flex-1 h-10 ${opt.isCorrect ? 'border-emerald-500/50 focus:border-emerald-500 focus:ring-emerald-500' : ''}`}
                        value={opt.text}
                        onChange={(e) => updateOptionText(q.id, opt.id, e.target.value)}
                      />
                      <button 
                        onClick={() => removeOption(q.id, opt.id)}
                        className="text-foreground/40 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  
                  <Button variant="ghost" size="sm" onClick={() => addOption(q.id)} className="text-sm mt-2">
                    <Plus size={16} className="mr-1" /> Add Option
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        <Button variant="secondary" className="w-full border-dashed border-2 py-8" onClick={addQuestion}>
          <Plus size={20} className="mr-2" /> Add Another Question
        </Button>
      </div>
    </div>
  );
}
