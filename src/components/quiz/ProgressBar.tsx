import { motion } from "framer-motion";

interface ProgressBarProps {
  totalSteps: number;
  currentStep: number;
}

const ProgressBar = ({ totalSteps, currentStep }: ProgressBarProps) => {
  return (
    <div className="flex items-center justify-center gap-3 w-full max-w-md mx-auto">
      {Array.from({ length: totalSteps }, (_, index) => (
        <motion.div
          key={index}
          className={`progress-segment flex-1 h-1 rounded-full ${
            index < currentStep ? "progress-active" : "progress-inactive"
          }`}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        />
      ))}
    </div>
  );
};

export default ProgressBar;
