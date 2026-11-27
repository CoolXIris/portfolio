import { motion } from "framer-motion";

const letters = ["M", "N", "U", "R", "."];

function Preloader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ y: "-100%", transition: { duration: 0.6, ease: [0.7, 0, 0.3, 1] } }}
      className="theme-background fixed inset-0 z-[100] flex flex-col items-center justify-center"
    >
      <div className="flex overflow-hidden">
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              delay: 0.1 + index * 0.09,
              duration: 0.5,
              ease: "easeOut",
            }}
            className={`font-heading text-5xl font-bold tracking-tight sm:text-6xl ${
              letter === "." ? "text-violet-500" : "theme-primary"
            }`}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      <div className="mt-6 h-px w-40 overflow-hidden rounded-full bg-[var(--color-border)]">
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: "0%" }}
          transition={{ delay: 0.3, duration: 0.9, ease: "easeInOut" }}
          className="h-full w-full bg-gradient-to-r from-violet-500 to-cyan-400"
        />
      </div>
    </motion.div>
  );
}

export default Preloader;