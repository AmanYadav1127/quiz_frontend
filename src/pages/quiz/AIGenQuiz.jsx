import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wand2, Sparkles, CheckCircle2, ArrowRight, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';

export default function AIGenQuiz() {
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [textData, setTextData] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedQuiz, setGeneratedQuiz] = useState(null);

  const handleGenerate = async () => {
    if (!topic || !textData) {
      return toast.error('Please provide a topic and some text content.');
    }

    setIsGenerating(true);
    try {
      // Mock API call to ML backend
      // const response = await api.post('/api/quizzes/generate', { topic, content: textData });
      
      await new Promise(res => setTimeout(res, 3000)); // Simulate ML processing time
      
      setGeneratedQuiz({
        title: `${topic} Quiz`,
        category: 'AI Generated',
        questions: [
          {
            id: 1,
            text: 'What is the main concept discussed in the text?',
            options: [
              { id: 1, text: 'Core concept A', isCorrect: true },
              { id: 2, text: 'Distractor B', isCorrect: false },
              { id: 3, text: 'Distractor C', isCorrect: false },
              { id: 4, text: 'Distractor D', isCorrect: false },
            ]
          },
          {
            id: 2,
            text: 'Which of the following is a direct consequence mentioned?',
            options: [
              { id: 1, text: 'Unrelated outcome', isCorrect: false },
              { id: 2, text: 'Expected result', isCorrect: true },
              { id: 3, text: 'Random event', isCorrect: false },
            ]
          }
        ]
      });
      toast.success('Quiz generated successfully!');
    } catch (error) {
      toast.error('Failed to generate quiz. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveQuiz = async () => {
    // Save to backend logic
    toast.success('Quiz saved to your dashboard!');
    navigate('/dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-4 text-sm font-medium">
          <Sparkles size={16} /> AI Powered
        </div>
        <h1 className="text-3xl font-bold tracking-tight">Generate Quiz from Text</h1>
        <p className="text-foreground/60 mt-2">
          Paste your study material, article, or documentation, and our ML models will create a comprehensive quiz instantly.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {!generatedQuiz ? (
          <motion.div
            key="input-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <Card className="space-y-6">
              <Input 
                label="Topic / Subject" 
                placeholder="e.g. Photosynthesis" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-foreground/80">
                  Source Material
                </label>
                <textarea
                  className="w-full h-48 rounded-lg border border-border bg-surface/50 p-4 text-sm text-foreground transition-all focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-foreground/40 resize-none"
                  placeholder="Paste your paragraph or text content here..."
                  value={textData}
                  onChange={(e) => setTextData(e.target.value)}
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button 
                  onClick={handleGenerate} 
                  isLoading={isGenerating} 
                  size="lg" 
                  className="gap-2 w-full sm:w-auto"
                >
                  <Wand2 size={18} />
                  Generate Questions
                </Button>
              </div>
            </Card>

            {isGenerating && (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="flex flex-col items-center justify-center p-12 space-y-4"
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
                  <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary w-5 h-5 animate-pulse" />
                </div>
                <p className="text-foreground/60 font-medium animate-pulse">Analyzing text and generating questions...</p>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card className="border-emerald-500/30 bg-emerald-500/5">
              <div className="flex items-center gap-3 text-emerald-500 mb-2">
                <CheckCircle2 size={24} />
                <h2 className="text-xl font-semibold">Generation Complete!</h2>
              </div>
              <p className="text-foreground/70">
                We've generated {generatedQuiz.questions.length} questions based on your text. Review them below and save your quiz.
              </p>
            </Card>

            <div className="space-y-4">
              {generatedQuiz.questions.map((q, index) => (
                <Card key={q.id} className="p-6">
                  <div className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-4">
                      <p className="font-medium text-lg">{q.text}</p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {q.options.map((opt, oIndex) => (
                          <div 
                            key={opt.id} 
                            className={`p-3 rounded-lg border flex items-center gap-3 text-sm transition-colors ${
                              opt.isCorrect 
                                ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500 font-medium' 
                                : 'bg-surface border-border text-foreground/70'
                            }`}
                          >
                            <span className="w-6 h-6 rounded-md bg-background flex items-center justify-center text-xs border border-border">
                              {String.fromCharCode(65 + oIndex)}
                            </span>
                            {opt.text}
                            {opt.isCorrect && <CheckCircle2 size={16} className="ml-auto" />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-4 pt-4">
              <Button variant="secondary" onClick={() => setGeneratedQuiz(null)}>
                Generate Another
              </Button>
              <Button onClick={handleSaveQuiz} className="gap-2">
                <Save size={18} />
                Save Quiz to Dashboard
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
