import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audio } from '../audio';

const memories = [
  { id: 1, text: "the exact tone of your laugh", x: "25%", y: "35%" },
  { id: 2, text: "how silence feels completely safe with you", x: "70%", y: "45%" },
  { id: 3, text: "the smallest details you remember", x: "35%", y: "65%" },
  { id: 4, text: "the way light catches your eyes", x: "65%", y: "25%" },
];

export function StageMemories({ onComplete }: { onComplete: () => void }) {
  const [revealed, setRevealed] = useState<number[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);

  useEffect(() => {
    if (revealed.length === memories.length && activeId === null) {
      const t = setTimeout(onComplete, 2500);
      return () => clearTimeout(t);
    }
  }, [revealed, activeId, onComplete]);

  const handleTap = (id: number) => {
    if (!revealed.includes(id)) {
      setRevealed(prev => [...prev, id]);
      audio.playSparkle();
    }
    setActiveId(id);
    setTimeout(() => setActiveId(null), 3500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(10px)", transition: { duration: 2.5 } }}
      className="w-full h-full relative"
    >
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: revealed.length === 0 ? 0.3 : 0 }} 
        transition={{ delay: 1.5, duration: 2 }}
        className="absolute top-1/4 w-full text-center text-[10px] font-sans tracking-[0.2em] text-neutral-500 uppercase pointer-events-none"
      >
        uncover
      </motion.div>

      {memories.map(m => (
        <motion.div
          key={m.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 p-6 cursor-pointer group"
          style={{ left: m.x, top: m.y }}
          initial={{ opacity: 0 }}
          animate={{ opacity: revealed.includes(m.id) ? 0 : 0.5 }}
          transition={{ duration: 2, delay: m.id * 0.4 }}
          onClick={() => handleTap(m.id)}
        >
          <div className="w-1 h-1 bg-neutral-300 rounded-full shadow-[0_0_12px_2px_rgba(255,255,255,0.3)] transition-transform duration-700 group-hover:scale-150" />
        </motion.div>
      ))}

      <AnimatePresence>
        {activeId !== null && (
          <motion.div
            key="msg"
            initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -15, filter: "blur(5px)" }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center p-8 pointer-events-none z-10"
          >
            <p className="text-lg md:text-xl font-serif text-neutral-200 text-center font-light italic max-w-xs leading-relaxed">
              {memories.find(m => m.id === activeId)?.text}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
