import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { TulipIcon } from './TulipIcon';
import { romanticAudio } from '../utils/audio';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [bloomed, setBloomed] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Fast progress bar effect
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 50);

    const timer = setTimeout(() => {
      setBloomed(true);
      romanticAudio.playBloomSound();
      romanticAudio.startBackgroundPianoMelody();

      setTimeout(() => {
        onComplete();
      }, 500);
    }, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setBloomed(true);
    romanticAudio.playBloomSound();
    romanticAudio.startBackgroundPianoMelody();
    setTimeout(() => {
      onComplete();
    }, 800);
  };

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0D0B14] text-[#FFF9F5] px-6 select-none overflow-hidden"
    >
      {/* Background glowing particles */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3A1525]/40 via-[#0D0B14]/80 to-[#0D0B14] pointer-events-none" />

      {/* Subtle floating sparkles */}
      <div className="absolute top-1/4 left-1/4 text-[#FFDCE8]/20 animate-pulse-subtle">
        <Sparkles className="w-8 h-8" />
      </div>
      <div className="absolute bottom-1/4 right-1/4 text-[#D4AF37]/20 animate-pulse-subtle">
        <Sparkles className="w-10 h-10" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-sm">
        {/* Heart blooming into Tulip animation */}
        <div 
          onClick={handleSkip}
          className="cursor-pointer group relative mb-8 flex items-center justify-center p-8 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-[0_0_50px_rgba(255,220,232,0.15)] hover:scale-105 transition-transform"
        >
          <AnimatePresence mode="wait">
            {!bloomed ? (
              <motion.div
                key="beating-heart"
                initial={{ scale: 0.8, opacity: 0.8 }}
                animate={{
                  scale: [1, 1.25, 1],
                  opacity: [0.85, 1, 0.85],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative"
              >
                <Heart className="w-16 h-16 text-[#FF85A2] fill-[#FF85A2] filter drop-shadow-[0_0_20px_rgba(255,133,162,0.8)]" />
              </motion.div>
            ) : (
              <motion.div
                key="blooming-tulip"
                initial={{ scale: 0.2, rotate: -45, opacity: 0 }}
                animate={{ scale: 1.3, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, type: 'spring', stiffness: 120 }}
                className="relative"
              >
                <TulipIcon className="w-20 h-20 filter drop-shadow-[0_0_30px_rgba(255,220,232,0.9)]" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Glowing ring around bloom */}
          <div className="absolute inset-0 rounded-full border border-[#FFDCE8]/30 animate-ping opacity-25 pointer-events-none" />
        </div>

        {/* Loading Text */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-serif-heading text-lg sm:text-xl text-[#FFDCE8] tracking-wide mb-6 font-light"
        >
          {bloomed ? "Welcome, My Love..." : "Loading something made with love..."}
        </motion.p>

        {/* Soft progress bar */}
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gradient-to-r from-[#FF85A2] via-[#FFDCE8] to-[#D4AF37]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-xs text-white/40 font-light tracking-wider uppercase">
          Tap heart to bloom instantly
        </p>
      </div>
    </motion.div>
  );
};
