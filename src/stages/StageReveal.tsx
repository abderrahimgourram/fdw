import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const lines = [
  "i've been thinking about time.",
  "how it slips through our fingers without a sound.",
  "how days blur into weeks, and weeks into years.",
  "but there are moments...",
  "quiet, simple ones...",
  "that i want to hold onto.",
  "today is one of those."
];

export function StageReveal({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= lines.length) {
      const t = setTimeout(onComplete, 1500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setIndex(i => i + 1);
    }, 4500);
    return () => clearTimeout(t);
  }, [index, onComplete]);

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      <AnimatePresence mode="wait">
        {index < lines.length && (
          <motion.p
            key={index}
            initial={{ opacity: 0, filter: "blur(6px)", y: 8 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, filter: "blur(6px)", y: -8 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="text-lg md:text-2xl font-serif tracking-wide text-neutral-300 text-center font-light italic leading-relaxed max-w-sm"
          >
            {lines[index]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
