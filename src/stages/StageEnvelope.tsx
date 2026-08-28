import { useState } from 'react';
import { motion } from 'motion/react';
import { audio } from '../audio';
import { Sparkle, HeartSticker } from '../components/Stickers';

export function StageEnvelope({ onInteract }: { onInteract: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleTap = () => {
    if (isOpen) return;
    setIsOpen(true);
    audio.playPop();
    setTimeout(() => {
      onInteract();
    }, 1500);
  };

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="w-full h-full flex flex-col items-center justify-center cursor-pointer relative"
      onClick={handleTap}
    >
      <motion.div
        animate={isOpen ? { scale: 1.2, opacity: 0, y: -20 } : { y: [0, -8, 0] }}
        transition={isOpen ? { duration: 0.8 } : { duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        {/* Soft shadow under the envelope */}
        {!isOpen && (
          <motion.div
            animate={{ scale: [1, 0.85, 1], opacity: [0.15, 0.05, 0.15] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-4 w-24 h-4 bg-[#ffb6c1] rounded-full blur-md"
          />
        )}
        <div className="relative w-32 h-24 bg-[#ffd6e0] rounded-xl shadow-lg border-4 border-white flex items-center justify-center overflow-hidden">
          <div className="absolute top-0 w-0 h-0 border-l-[60px] border-l-transparent border-r-[60px] border-r-transparent border-t-[40px] border-t-[#ffb6c1] drop-shadow-sm" />
          {!isOpen && (
            <motion.div 
              whileHover={{ scale: 1.15, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="absolute z-20 text-[#ffb6c1]"
            >
              <HeartSticker className="w-10 h-10 drop-shadow-sm" />
            </motion.div>
          )}
        </div>
      </motion.div>

      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0, y: 0, scale: 0 }}
            animate={{ opacity: 1, y: -80, scale: 1 }}
            transition={{ type: "spring", damping: 12 }}
            className="absolute z-20 text-4xl text-[#ffb6c1]"
          >
            ✨
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: -60, y: -60, rotate: -20 }}
            className="absolute z-0 text-[#c1e3ff]"
          >
            <Sparkle className="w-8 h-8" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 60, y: -40, rotate: 15 }}
            className="absolute z-0 text-[#fff3b0]"
          >
            <Sparkle className="w-12 h-12" />
          </motion.div>
        </>
      )}

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 20 : 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute bottom-32 text-lg font-display text-[#5c4d4d]"
      >
        في شيء ناعم.. انعمل عشانك 🎀
      </motion.div>
    </motion.div>
  );
}
