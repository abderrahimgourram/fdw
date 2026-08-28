import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { audio } from './audio';
import { StageEnvelope } from './stages/StageEnvelope';
import { StageScrapbook } from './stages/StageScrapbook';
import { StageCake } from './stages/StageCake';
import { StageOutro } from './stages/StageOutro';
import { Music, VolumeX } from 'lucide-react';

export default function App() {
  const [stage, setStage] = useState(0);
  const [started, setStarted] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    // Only pre-load fonts and assets here if needed.
  }, []);

  const handleStart = () => {
    if (!started) {
      setStarted(true);
      setMusicOn(true);
      audio.startBGM();
    }
  };

  const toggleMusic = () => {
    if (musicOn) {
      audio.stop();
      setMusicOn(false);
    } else {
      audio.startBGM();
      setMusicOn(true);
    }
  };

  return (
    <div className="w-screen h-[100dvh] overflow-hidden bg-[#fffdf9] font-body text-[#5c4d4d] relative" dir="rtl">
      
      {/* Cute Dot Grid Background */}
      <div className="absolute inset-0 pointer-events-none bg-cute-dots" />
      {/* Center Soft Radial Fade */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(255,253,249,0.8)_0%,rgba(255,253,249,0)_70%)]" />

      {started && (
        <button 
          onClick={toggleMusic}
          className="absolute top-4 left-4 z-50 p-2 rounded-full bg-white/80 backdrop-blur-md shadow-sm border border-[#ffd6e0] text-[#ffb6c1] transition-transform hover:scale-110 active:scale-95"
        >
          {musicOn ? <Music size={18} /> : <VolumeX size={18} />}
        </button>
      )}

      <AnimatePresence mode="wait">
        {stage === 0 && (
          <StageEnvelope 
            key="envelope"
            onInteract={() => {
              handleStart();
              setStage(1);
            }} 
          />
        )}
        
        {stage === 1 && (
          <StageScrapbook 
            key="scrapbook" 
            onComplete={() => setStage(2)} 
          />
        )}
        
        {stage === 2 && (
          <StageCake 
            key="cake" 
            onComplete={() => setStage(3)} 
          />
        )}
        
        {stage === 3 && (
          <StageOutro key="outro" />
        )}
      </AnimatePresence>

    </div>
  );
}
