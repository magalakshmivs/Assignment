import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QuestionCard from "@/components/quiz/QuestionCard";
import ResultsPage from "@/components/quiz/ResultsPage";
import FloatingHeart from "@/components/FloatingHeart";
import { quizQuestions } from "@/data/quizQuestions";

const Index = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleSelectAnswer = useCallback((index: number) => {
    setSelectedAnswer(index);
  }, []);

  const handleSubmit = useCallback(() => {
    if (selectedAnswer === null) return;

    // Check if answer is correct
    if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
      setScore((prev) => prev + 1);
    }

    // Move to next question or complete
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      setIsComplete(true);
    }
  }, [selectedAnswer, currentQuestion]);

  const handleRestart = useCallback(() => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setIsComplete(false);
  }, []);

  return (
    <main className="gradient-bg min-h-screen flex items-center justify-center p-4 md:p-8">
      <FloatingHeart />
      <AnimatePresence mode="wait">
        {!isComplete ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full"
          >
            <QuestionCard
              question={quizQuestions[currentQuestion]}
              currentStep={currentQuestion + 1}
              totalSteps={quizQuestions.length}
              selectedAnswer={selectedAnswer}
              onSelectAnswer={handleSelectAnswer}
              onSubmit={handleSubmit}
            />
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl mx-auto quiz-card p-8 md:p-12"
          >
            <ResultsPage
              score={score}
              totalQuestions={quizQuestions.length}
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Index;
