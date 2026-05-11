import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

// Mock data for a single quiz
const mockQuiz = {
  id: 1,
  title: 'React Fundamentals',
  timeLimit: 10 * 60, // 10 minutes in seconds
  questions: [
    {
      id: 101,
      text: 'What hook is used to manage side effects in React?',
      options: [
        { id: 'A', text: 'useState' },
        { id: 'B', text: 'useEffect' },
        { id: 'C', text: 'useContext' },
        { id: 'D', text: 'useReducer' },
      ],
    },
    {
      id: 102,
      text: 'Which of the following is true about React components?',
      options: [
        { id: 'A', text: 'They must be class-based' },
        { id: 'B', text: 'They must return a single root element' },
        { id: 'C', text: 'They cannot receive props' },
        { id: 'D', text: 'They can only return HTML strings' },
      ],
    },
    {
      id: 103,
      text: 'How do you pass data from a parent to a child component?',
      options: [
        { id: 'A', text: 'Using Context API only' },
        { id: 'B', text: 'Using Redux' },
        { id: 'C', text: 'Using props' },
        { id: 'D', text: 'Using state' },
      ],
    },
  ],
};

export default function AttemptQuiz() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionId: optionId }
  const [timeLeft, setTimeLeft] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Fetch quiz data by id
    // api.get(`/api/quizzes/${id}`).then(res => setQuiz(res.data));
    setQuiz(mockQuiz);
    setTimeLeft(mockQuiz.timeLimit);
  }, [id]);

  useEffect(() => {
    if (!isStarted || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isStarted, timeLeft]);

  useEffect(() => {
    if (timeLeft === 0 && isStarted) {
      toast.error('Time is up!');
      handleSubmit();
    }
  }, [timeLeft]);

  const handleSelectOption = (questionId, optionId) => {
    setAnswers({ ...answers, [questionId]: optionId });
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Mock submit
      await new Promise(res => setTimeout(res, 1500));
      toast.success('Quiz submitted successfully!');
      // Navigate to results page (Phase 4)
      navigate(`/quiz/result/${id}`);
    } catch (error) {
      toast.error('Failed to submit quiz');
      setIsSubmitting(false);
    }
  };

  if (!quiz) return <div className="p-8 text-center">Loading quiz...</div>;

  const currentQuestion = quiz.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;
  
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (!isStarted) {
    return (
      <div className="max-w-3xl mx-auto pt-12 flex flex-col items-center text-center">
        <h1 className="text-4xl font-bold mb-4">{quiz.title}</h1>
        <p className="text-foreground/60 mb-8 text-lg">
          This quiz contains {quiz.questions.length} questions. You have {Math.floor(quiz.timeLimit / 60)} minutes to complete it.
        </p>
        <Button size="lg" onClick={() => setIsStarted(true)} className="px-12">
          Start Quiz Now
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-12">
      {/* Header & Progress */}
      <div className="mb-8 sticky top-20 z-20 bg-background/80 backdrop-blur-md py-4 border-b border-border/50">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">{quiz.title}</h2>
          <div className="flex items-center gap-2 text-primary font-mono bg-primary/10 px-3 py-1 rounded-full">
            <Clock size={16} />
            {formatTime(timeLeft)}
          </div>
        </div>
        <div className="w-full h-2 bg-surface rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="flex justify-between mt-2 text-sm text-foreground/50">
          <span>Question {currentQuestionIndex + 1} of {quiz.questions.length}</span>
          <span>{Math.round(progress)}% Completed</span>
        </div>
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="p-6 sm:p-8 mb-8">
            <h3 className="text-2xl font-medium mb-8 leading-snug">
              {currentQuestion.text}
            </h3>

            <div className="space-y-4">
              {currentQuestion.options.map((opt) => {
                const isSelected = answers[currentQuestion.id] === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(currentQuestion.id, opt.id)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all ${
                      isSelected 
                        ? 'border-primary bg-primary/10' 
                        : 'border-border bg-surface hover:border-primary/50'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm border ${
                      isSelected ? 'bg-primary text-white border-primary' : 'bg-background border-border text-foreground/70'
                    }`}>
                      {opt.id}
                    </div>
                    <span className="text-lg">{opt.text}</span>
                    {isSelected && <CheckCircle2 className="ml-auto text-primary" size={20} />}
                  </button>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <Button 
          variant="secondary" 
          onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
          disabled={currentQuestionIndex === 0}
        >
          <ChevronLeft size={18} className="mr-1" /> Previous
        </Button>

        {currentQuestionIndex === quiz.questions.length - 1 ? (
          <Button 
            onClick={handleSubmit} 
            isLoading={isSubmitting}
            className="bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/25"
          >
            Submit Quiz <CheckCircle2 size={18} className="ml-2" />
          </Button>
        ) : (
          <Button 
            onClick={() => setCurrentQuestionIndex(Math.min(quiz.questions.length - 1, currentQuestionIndex + 1))}
          >
            Next <ChevronRight size={18} className="ml-1" />
          </Button>
        )}
      </div>
    </div>
  );
}
