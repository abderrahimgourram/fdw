import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audio } from '../audio';
import { StarSticker, Bow, Cloud, HeartSticker } from '../components/Stickers';

const notes = [
  { id: 1, text: "تدري إيش المميز بهاليوم؟", x: "15%", y: "25%", rotate: -6 },
  { id: 2, text: "أكيد تدري 🤭", x: "55%", y: "45%", rotate: 4 },
  { id: 3, text: "حبيت أقولك بطريقتي..", x: "20%", y: "65%", rotate: -3 },
];

export function StageScrapbook({ onComplete }: { onComplete: () => void }) {
  const [revealed, setRevealed] = useState<number[]>([]);

  useEffect(() => {
    if (revealed.length === notes.length) {
      const t = setTimeout(onComplete, 4000);
      return () => clearTimeout(t);
    }
  }, [revealed, onComplete]);

  const handleTap = (id: number) => {
    if (!revealed.includes(id)) {
      setRevealed(prev => [...prev, id]);
      audio.playSparkle();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 1 } }}
      className="w-full h-full relative overflow-hidden"
    >
      <motion.div 
        animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 left-10 text-[#c1e3ff] opacity-70"
      >
        <Cloud className="w-24 h-16 drop-shadow-sm" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 right-10 text-[#fff3b0] opacity-90"
      >
        <StarSticker className="w-12 h-12 drop-shadow-sm" />
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 10 }} 
        animate={{ opacity: revealed.length === 0 ? 0.8 : 0, y: revealed.length === 0 ? 0 : -10 }} 
        transition={{ delay: 1, duration: 1 }}
        className="absolute top-24 w-full text-center text-xl font-display text-[#ffb6c1] drop-shadow-sm"
      >
        افتحي الورق.. ✨
      </motion.div>

      {notes.map((note, index) => (
        <motion.div
          key={note.id}
          className="absolute p-4"
          style={{ right: note.x, top: note.y }}
          initial={{ opacity: 0, scale: 0.5, rotate: note.rotate - 20 }}
          animate={{ opacity: 1, scale: 1, rotate: note.rotate }}
          transition={{ type: "spring", damping: 12, delay: index * 0.3 + 0.8 }}
        >
          <motion.div 
            className={`relative bg-white p-5 rounded-2xl scrapbook-shadow cursor-pointer border-2 border-dashed ${revealed.includes(note.id) ? 'border-[#ffd6e0]' : 'border-[#e2e8f0]'}`}
            whileHover={{ scale: 1.05, rotate: note.rotate + 3 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => handleTap(note.id)}
          >
            {/* Cute tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-6 tape-effect rotate-2 rounded-sm" />
            
            <AnimatePresence mode="wait">
              {!revealed.includes(note.id) ? (
                <motion.div 
                  key="hidden"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ type: "spring" }}
                  className="w-20 h-10 flex items-center justify-center text-[#ffb6c1]"
                >
                  <HeartSticker className="w-8 h-8 drop-shadow-sm" />
                </motion.div>
              ) : (
                <motion.div
                  key="revealed"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="text-[#5c4d4d] font-body font-bold text-lg text-center whitespace-nowrap px-2"
                >
                  {note.text}
                </motion.div>
              )}
            </AnimatePresence>

            {revealed.includes(note.id) && (
              <motion.div 
                initial={{ opacity: 0, scale: 0, rotate: -45 }}
                animate={{ opacity: 1, scale: 1, rotate: 15 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="absolute -bottom-5 -right-5 text-[#e0c3fc]"
              >
                <Bow className="w-10 h-10 drop-shadow-sm" />
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      ))}
    </motion.div>
  );
}
