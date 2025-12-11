import { motion } from "framer-motion";
import OptionButton from "./OptionButton";
import ProgressBar from "./ProgressBar";
import { Question } from "@/data/quizQuestions";

interface QuestionCardProps {
  question: Question;
  currentStep: number;
  totalSteps: number;
  selectedAnswer: number | null;
  onSelectAnswer: (index: number) => void;
  onSubmit: () => void;
}

const QuestionCard = ({
  question,
  currentStep,
  totalSteps,
  selectedAnswer,
  onSelectAnswer,
  onSubmit,
}: QuestionCardProps) => {
  return (
    <motion.div
      className="quiz-card w-full max-w-2xl mx-auto p-8 md:p-12"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
    >
      {/* Title */}
      <motion.h1
        className="font-playfair text-4xl md:text-5xl text-center text-primary mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <span className="italic">Test Your</span>{" "}
        <span className="font-semibold">Knowledge</span>
      </motion.h1>

      {/* Subtitle Pill */}
      <motion.div
        className="flex justify-center mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <span className="pill-badge">Answer all questions to see your results</span>
      </motion.div>

      {/* Progress Bar */}
      <div className="mb-10">
        <ProgressBar totalSteps={totalSteps} currentStep={currentStep} />
      </div>

      {/* Question */}
      <motion.div
        key={question.id}
        className="question-box py-4 px-6 mb-6"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        <p className="text-center font-inter text-base font-medium">
          {currentStep}. {question.question}
        </p>
      </motion.div>

      {/* Options */}
      <div className="space-y-3 mb-8">
        {question.options.map((option, index) => (
          <OptionButton
            key={index}
            text={option}
            isSelected={selectedAnswer === index}
            onClick={() => onSelectAnswer(index)}
            index={index}
          />
        ))}
      </div>

      {/* Submit Button */}
      <motion.div
        className="flex justify-end"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.5 }}
      >
        <button
          onClick={onSubmit}
          disabled={selectedAnswer === null}
          className="submit-button px-8 py-3 font-inter font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Submit
        </button>
      </motion.div>
    </motion.div>
  );
};

export default QuestionCard;
