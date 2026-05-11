import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, ArrowLeft, CheckCircle2, XCircle, RotateCcw, LayoutDashboard } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';

// Mock Result Data
const mockResult = {
  quizTitle: 'React Fundamentals',
  score: 85,
  totalQuestions: 10,
  correctAnswers: 8,
  incorrectAnswers: 2,
  timeTaken: '4:30',
  questions: [
    {
      id: 1,
      text: 'What hook is used to manage side effects in React?',
      userAnswer: 'useEffect',
      correctAnswer: 'useEffect',
      isCorrect: true,
    },
    {
      id: 2,
      text: 'How do you pass data from a parent to a child component?',
      userAnswer: 'Using Context API only',
      correctAnswer: 'Using props',
      isCorrect: false,
    },
    // ... more
  ]
};

export default function Result() {
  const { id } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    // Fetch result from API based on quiz attempt id
    // api.get(`/api/results/${id}`).then(res => setResult(res.data));
    setResult(mockResult);
  }, [id]);

  if (!result) return <div className="p-8 text-center">Loading results...</div>;

  const scoreColor = 
    result.score >= 80 ? 'text-emerald-500' :
    result.score >= 60 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/dashboard">
          <Button variant="ghost" className="px-2">
            <ArrowLeft size={20} />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Quiz Results</h1>
          <p className="text-foreground/60">{result.quizTitle}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:col-span-1"
        >
          <Card className="h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-surface/50 to-background border-primary/20">
            <div className="w-32 h-32 rounded-full border-8 border-surface flex items-center justify-center mb-4 relative">
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                  className="text-surface"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="56"
                  fill="transparent"
                  stroke="currentColor"
                  strokeWidth="8"
                  strokeDasharray={351.8}
                  strokeDashoffset={351.8 - (351.8 * result.score) / 100}
                  className={`${scoreColor} transition-all duration-1000 ease-out`}
                />
              </svg>
              <span className={`text-4xl font-bold ${scoreColor}`}>{result.score}%</span>
            </div>
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Trophy className={scoreColor} size={24} />
              {result.score >= 80 ? 'Excellent!' : result.score >= 60 ? 'Good Job!' : 'Keep Trying!'}
            </h2>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="md:col-span-2 grid grid-cols-2 gap-4"
        >
          <Card className="p-6 flex flex-col justify-center">
            <p className="text-foreground/60 text-sm mb-1">Total Questions</p>
            <p className="text-3xl font-bold">{result.totalQuestions}</p>
          </Card>
          <Card className="p-6 flex flex-col justify-center">
            <p className="text-foreground/60 text-sm mb-1">Time Taken</p>
            <p className="text-3xl font-bold text-primary">{result.timeTaken}</p>
          </Card>
          <Card className="p-6 flex flex-col justify-center bg-emerald-500/5 border-emerald-500/20">
            <p className="text-emerald-500/80 text-sm mb-1">Correct Answers</p>
            <p className="text-3xl font-bold text-emerald-500">{result.correctAnswers}</p>
          </Card>
          <Card className="p-6 flex flex-col justify-center bg-red-500/5 border-red-500/20">
            <p className="text-red-500/80 text-sm mb-1">Incorrect Answers</p>
            <p className="text-3xl font-bold text-red-500">{result.incorrectAnswers}</p>
          </Card>
        </motion.div>
      </div>

      <h3 className="text-xl font-semibold mb-4">Detailed Review</h3>
      <div className="space-y-4">
        {result.questions.map((q, index) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Card className={`p-6 border-l-4 ${q.isCorrect ? 'border-l-emerald-500' : 'border-l-red-500'}`}>
              <div className="flex gap-4">
                <div className="mt-1">
                  {q.isCorrect ? (
                    <CheckCircle2 className="text-emerald-500" size={24} />
                  ) : (
                    <XCircle className="text-red-500" size={24} />
                  )}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-lg mb-4">{index + 1}. {q.text}</p>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="p-3 rounded-lg bg-surface border border-border">
                      <span className="text-foreground/50 block mb-1">Your Answer</span>
                      <span className={q.isCorrect ? 'text-emerald-500 font-medium' : 'text-red-500 font-medium'}>
                        {q.userAnswer}
                      </span>
                    </div>
                    {!q.isCorrect && (
                      <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30">
                        <span className="text-emerald-500/70 block mb-1">Correct Answer</span>
                        <span className="text-emerald-500 font-medium">
                          {q.correctAnswer}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-end gap-4 mt-8">
        <Link to={`/quiz/attempt/${id}`}>
          <Button variant="secondary" className="gap-2">
            <RotateCcw size={18} />
            Retake Quiz
          </Button>
        </Link>
        <Link to="/dashboard">
          <Button className="gap-2">
            <LayoutDashboard size={18} />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
