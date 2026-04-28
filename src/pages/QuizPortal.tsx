import React, { useState } from 'react';
import { QUIZ_BANK } from '../constants';
import { Button, Card } from '../components/ui/PlayfulUI';
import { Brain, Trophy, ChevronRight, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../hooks/useAuth';

export default function QuizPortal() {
  const [started, setStarted] = useState(false);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastAnswerCorrect, setLastAnswerCorrect] = useState(false);
  const [finished, setFinished] = useState(false);
  const { addPoints } = useAuth();

  const handleAnswer = (index: number) => {
    const isCorrect = QUIZ_BANK[currentQIndex].correctOptionIndex === index;
    setLastAnswerCorrect(isCorrect);
    if (isCorrect) setScore(s => s + QUIZ_BANK[currentQIndex].points);
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    setShowFeedback(false);
    if (currentQIndex < QUIZ_BANK.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      setFinished(true);
      addPoints(score);
    }
  };

  if (!started) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[80vh] text-center">
        <div className="w-24 h-24 bg-yellow-100 rounded-[2.5rem] flex items-center justify-center mb-6 shadow-lg shadow-yellow-100">
          <Brain className="text-yellow-600 w-12 h-12" />
        </div>
        <h1 className="text-4xl font-black mb-4">EcoDrop Quiz</h1>
        <p className="text-slate-500 mb-8 max-w-xs font-medium">Test your knowledge with {QUIZ_BANK.length}+ questions about our planet!</p>
        <Button variant="accent" size="lg" onClick={() => setStarted(true)}>Start Challenge</Button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[80vh] text-center">
        <Trophy className="text-yellow-500 w-24 h-24 mb-6" />
        <h1 className="text-4xl font-black mb-2">Quiz Complete!</h1>
        <p className="text-slate-500 mb-8 font-bold">You earned <span className="text-orange-500">{score} Eco-Points</span>!</p>
        <Button variant="primary" onClick={() => { setStarted(false); setFinished(false); setCurrentQIndex(0); setScore(0); }}>Try Again</Button>
      </div>
    );
  }

  const q = QUIZ_BANK[currentQIndex];

  return (
    <div className="p-6 pb-24">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <Brain className="text-yellow-500" />
          <span className="font-black text-xs uppercase tracking-widest text-slate-400">Question {currentQIndex + 1}/{QUIZ_BANK.length}</span>
        </div>
        <div className="bg-slate-100 px-3 py-1 rounded-full text-xs font-bold text-slate-600">
          Score: {score}
        </div>
      </div>

      <div className="w-full bg-slate-100 h-2 rounded-full mb-8 overflow-hidden">
        <motion.div 
          className="bg-yellow-400 h-full"
          initial={{ width: 0 }}
          animate={{ width: `${((currentQIndex + 1) / QUIZ_BANK.length) * 100}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQIndex}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
        >
          <h2 className="text-2xl font-black mb-8 leading-tight">{q.text}</h2>

          <div className="grid gap-4">
            {q.options.map((opt, i) => (
              <Button
                key={i}
                variant="ghost"
                disabled={showFeedback}
                className={`w-full text-left justify-start border-2 p-6 rounded-3xl transition-all ${
                  showFeedback 
                    ? i === q.correctOptionIndex 
                      ? 'bg-green-50 border-green-500 text-green-700' 
                      : 'bg-red-50 border-red-200 text-red-700 opacity-50'
                    : 'bg-white border-slate-100 hover:border-blue-200'
                }`}
                onClick={() => handleAnswer(i)}
              >
                <span className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center mr-4 shrink-0 font-black text-slate-400">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="font-bold">{opt}</span>
              </Button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {showFeedback && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="mt-8"
          >
            <Card className={lastAnswerCorrect ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}>
              <div className="flex gap-4 items-start">
                {lastAnswerCorrect ? <CheckCircle className="text-green-500 shrink-0" /> : <XCircle className="text-red-500 shrink-0" />}
                <div>
                  <p className="font-black text-slate-900 mb-1">{lastAnswerCorrect ? 'Terrific!' : 'Not quite...'}</p>
                  <p className="text-sm text-slate-600 font-medium mb-4">{q.explanation}</p>
                  <Button variant={lastAnswerCorrect ? 'secondary' : 'primary'} onClick={nextQuestion} className="w-full">
                    {currentQIndex === QUIZ_BANK.length - 1 ? 'See Results' : 'Next Question'}
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
