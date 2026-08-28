import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Cloud, HeartSticker } from '../components/Stickers';

export function StageOutro() {
  const [showSecond, setShowSecond] = useState(false);
  const [showThird, setShowThird] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowSecond(true), 3000);
    const t2 = setTimeout(() => setShowThird(true), 6000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 3 }}
      className="w-full h-full flex flex-col items-center justify-center p-8 relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <CuteParticles />
      </div>

      <motion.div 
        animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 text-[#c1e3ff] opacity-60"
      >
        <Cloud className="w-28 h-20 drop-shadow-sm" />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 right-10 text-[#ffd6e0] opacity-60"
      >
        <HeartSticker className="w-16 h-16 drop-shadow-sm" />
      </motion.div>

      <div className="max-w-md text-center flex flex-col items-center justify-center space-y-12 z-10 px-4">
        <motion.p
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", delay: 1 }}
          className="text-3xl font-display text-[#ffb6c1] leading-tight"
        >
          ١٥ سنة من اللطافة اللي مالها نهاية 🎀
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: showSecond ? 1 : 0, y: showSecond ? 0 : 20, scale: showSecond ? 1 : 0.9 }}
          transition={{ type: "spring" }}
          className="text-2xl font-display text-[#e0c3fc] leading-tight"
        >
          فطوم.. اللي مجرد وجودها يخلي كل شيء أحلى ✨
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: showThird ? 1 : 0, y: showThird ? 0 : 20, scale: showThird ? 1 : 0.9 }}
          transition={{ type: "spring" }}
          className="bg-white p-6 rounded-2xl scrapbook-shadow border-2 border-dashed border-[#c1e3ff] relative mt-8"
        >
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-4 bg-[#fff3b0] rotate-2 shadow-sm" />
          <p className="text-xl font-body font-bold text-[#5c4d4d] leading-relaxed">
            يا أجمل تفاصيل الأيام.. كل عام وأنتِ تضحكين وتملين الدنيا فرح 🤍
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CuteParticles() {
  const [particles, setParticles] = useState<Array<{ id: number, x: number, y: number, delay: number, duration: number, size: number }>>([]);

  useEffect(() => {
    const p = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: 100 + Math.random() * 20, 
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 10,
      size: Math.random() * 2 + 1
    }));
    setParticles(p);
  }, []);

  return (
    <>
      {particles.map(p => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: `${p.y}vh`, right: `${p.x}vw` }}
          animate={{ 
            opacity: [0, 0.5, 0], 
            y: `${p.y - 120}vh`,
            right: `${p.x + (Math.random() * 10 - 5)}vw` 
          }}
          transition={{ 
            duration: p.duration, 
            delay: p.delay, 
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute rounded-full bg-[#ffb6c1] shadow-[0_0_8px_2px_rgba(255,182,193,0.4)]"
          style={{ width: p.size * 4, height: p.size * 4 }}
        />
      ))}
    </>
  );
}
