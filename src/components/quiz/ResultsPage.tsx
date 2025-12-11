import { motion } from "framer-motion";

interface ResultsPageProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultsPage = ({ score, totalQuestions, onRestart }: ResultsPageProps) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Keep Learning Pill */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <span className="pill-badge">Keep Learning!</span>
      </motion.div>

      {/* Score Heading */}
      <motion.h2
        className="font-playfair text-3xl md:text-4xl text-primary mt-8 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <span className="italic">Your</span>{" "}
        <span className="font-semibold">Final score is</span>
      </motion.h2>

      {/* Large Percentage */}
      <motion.div
        className="flex items-baseline justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <span className="font-playfair text-8xl md:text-9xl font-bold text-primary">
          {percentage}
        </span>
        <span className="font-playfair text-4xl md:text-5xl text-primary ml-2">%</span>
      </motion.div>

      {/* Start Again Button */}
      <motion.button
        onClick={onRestart}
        className="submit-button px-10 py-4 mt-10 font-inter font-medium text-lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        Start Again
      </motion.button>
    </motion.div>
  );
};

export default ResultsPage;
