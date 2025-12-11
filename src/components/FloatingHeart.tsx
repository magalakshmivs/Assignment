import { motion } from "framer-motion";

const FloatingHeart = () => {
  return (
    <motion.div
      className="fixed top-6 right-6 z-10 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        animate={{
          y: [0, -8, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative"
      >
        {/* Main heart */}
        <svg
          width="50"
          height="50"
          viewBox="0 0 24 24"
          fill="none"
          className="opacity-70"
        >
          <motion.path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="hsl(var(--primary))"
            animate={{
              filter: [
                "drop-shadow(0 0 4px hsl(var(--primary) / 0.4))",
                "drop-shadow(0 0 8px hsl(var(--primary) / 0.6))",
                "drop-shadow(0 0 4px hsl(var(--primary) / 0.4))",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </svg>

        {/* Tiny sparkles */}
        <motion.div
          className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-primary/50"
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: 0.5,
          }}
        />
        <motion.div
          className="absolute top-1 -left-2 w-1.5 h-1.5 rounded-full bg-primary/40"
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            delay: 1,
          }}
        />
      </motion.div>
    </motion.div>
  );
};

export default FloatingHeart;
