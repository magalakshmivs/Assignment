import { motion } from "framer-motion";

interface OptionButtonProps {
  text: string;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

const OptionButton = ({ text, isSelected, onClick, index }: OptionButtonProps) => {
  return (
    <motion.button
      onClick={onClick}
      className={`option-button w-full py-4 px-6 text-center font-inter text-base font-medium transition-all duration-200 ${
        isSelected ? "selected ring-2 ring-primary/30" : ""
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      {text}
    </motion.button>
  );
};

export default OptionButton;
