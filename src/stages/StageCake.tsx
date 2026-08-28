import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { audio } from '../audio';
import { Bow, Sparkle, HeartSticker } from '../components/Stickers';

export function StageCake({ onComplete }: { onComplete: () => void }) {
  const [lit, setLit] = useState<boolean[]>([true, true]);
  const allOut = lit.every(l => !l);
  const [celebrating, setCelebrating] = useState(false);

  const toggle = (i: number) => {
    setLit(prev => {
      if (!prev[i]) return prev;
      const n = [...prev];
      n[i] = false;
      audio.playPop();
      return n;
    });
  };

  useEffect(() => {
    if (allOut) {
      setCelebrating(true);
      audio.playSuccess();
      const t = setTimeout(onComplete, 6000);
      return () => clearTimeout(t);
    }
  }, [allOut, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20, transition: { duration: 1.5 } }}
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden"
    >
      <AnimatePresence>
        {!allOut && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-24 text-center z-20"
          >
            <p className="text-[#5c4d4d] font-display text-xl bg-white px-6 py-2 rounded-full scrapbook-shadow text-center">
              أمنية الـ ١٥ تستنى.. طفي الشمعة! ✨
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[320px] h-[350px] flex items-end justify-center pb-10"
      >
        <CuteCakeSVG />
        
        <div className="absolute top-[35%] w-full h-[60px] flex justify-center gap-6 z-10" dir="ltr">
          <NumberCandle lit={lit[0]} onExtinguish={() => toggle(0)} num="1" color="from-[#ffb6c1] to-[#ffd6e0]" />
          <NumberCandle lit={lit[1]} onExtinguish={() => toggle(1)} num="5" color="from-[#e0c3fc] to-[#f3e8ff]" />
        </div>
      </motion.div>
      
      {celebrating && <CelebrationParticles />}
    </motion.div>
  );
}

function CuteCakeSVG() {
  return (
    <svg viewBox="0 0 300 240" className="absolute bottom-0 w-full drop-shadow-xl overflow-visible">
      <defs>
        <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#ffb6c1" floodOpacity="0.3"/>
        </filter>
      </defs>
      
      {/* Plate */}
      <ellipse cx="150" cy="210" rx="130" ry="16" fill="#fff3b0" filter="url(#soft-shadow)" />
      <ellipse cx="150" cy="206" rx="120" ry="12" fill="#fff" />
      
      {/* Bottom Tier */}
      <path d="M 60 140 A 90 20 0 0 0 240 140 L 240 200 A 90 20 0 0 1 60 200 Z" fill="#ffd6e0" />
      <path d="M 60 140 Q 60 160 150 160 Q 240 160 240 140" fill="none" stroke="#ffb6c1" strokeWidth="4" />
      
      {/* Middle Tier Frosting Dripping */}
      <path d="M 60 140 Q 70 155 80 140 Q 90 160 100 140 Q 115 165 130 140 Q 150 170 170 140 Q 185 165 200 140 Q 210 160 220 140 Q 230 155 240 140 L 240 130 A 90 20 0 0 0 60 130 Z" fill="#fff" filter="url(#soft-shadow)" />
      
      {/* Top Tier */}
      <ellipse cx="150" cy="130" rx="90" ry="20" fill="#fff" />
      
      {/* Cute Face */}
      <circle cx="120" cy="165" r="4" fill="#5c4d4d" />
      <circle cx="180" cy="165" r="4" fill="#5c4d4d" />
      <path d="M 140 175 Q 150 185 160 175" fill="none" stroke="#5c4d4d" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="105" cy="170" rx="8" ry="4" fill="#ffb6c1" opacity="0.6" />
      <ellipse cx="195" cy="170" rx="8" ry="4" fill="#ffb6c1" opacity="0.6" />
      
      {/* Cherries / Berries */}
      <circle cx="90" cy="135" r="8" fill="#ff7b9c" />
      <circle cx="130" cy="145" r="8" fill="#ff7b9c" />
      <circle cx="170" cy="145" r="8" fill="#ff7b9c" />
      <circle cx="210" cy="135" r="8" fill="#ff7b9c" />
    </svg>
  );
}

function NumberCandle({ lit, onExtinguish, num, color }: { lit: boolean, onExtinguish: () => void, num: string, color: string }) {
  return (
    <div 
      className="relative flex flex-col items-center group cursor-pointer w-12 h-20" 
      onMouseEnter={onExtinguish} 
      onClick={onExtinguish}
      onTouchMove={onExtinguish}
      onTouchStart={onExtinguish}
    >
      {lit && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: [0.9, 1.1, 0.95, 1.1, 0.9], rotate: [-2, 2, -1, 1, -2] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-6 w-4 h-8 rounded-full bg-[#fff3b0] shadow-[0_0_15px_4px_rgba(255,243,176,0.8)] z-20"
          style={{ clipPath: "polygon(50% 0%, 100% 70%, 80% 100%, 20% 100%, 0% 70%)" }}
        />
      )}
      {/* Candle body with number */}
      <div className={`absolute bottom-0 w-10 h-14 bg-gradient-to-b ${color} rounded-xl shadow-inner border-2 border-white flex items-center justify-center`}>
        <span className="text-white font-display text-2xl drop-shadow-md pb-1">{num}</span>
      </div>
      {/* Wick */}
      <div className="absolute bottom-14 w-1 h-3 bg-[#5c4d4d] rounded-t-full" />
    </div>
  );
}

function CelebrationParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: "100%", x: `${Math.random() * 100}vw`, scale: 0, rotate: 0 }}
          animate={{ 
            opacity: [0, 1, 1, 0], 
            y: "-20%",
            x: `${Math.random() * 100}vw`,
            scale: Math.random() * 1 + 0.5,
            rotate: Math.random() * 360
          }}
          transition={{ 
            duration: 3 + Math.random() * 2, 
            delay: Math.random() * 0.5, 
            ease: "easeOut"
          }}
          className="absolute text-[#ffb6c1]"
        >
          {i % 3 === 0 ? <HeartSticker className="w-8 h-8" /> : i % 3 === 1 ? <Bow className="w-10 h-10 text-[#e0c3fc]" /> : <Sparkle className="w-6 h-6 text-[#fff3b0]" />}
        </motion.div>
      ))}
    </div>
  );
}
