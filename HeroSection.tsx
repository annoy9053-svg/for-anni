import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, Heart, Sparkles, Star, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TulipIcon, TulipPetal } from './TulipIcon';
import { romanticAudio } from '../utils/audio';

interface FinalSurpriseModalProps {
  herName: string;
  hisName: string;
}

export const FinalSurpriseModal: React.FC<FinalSurpriseModalProps> = ({
  herName,
  hisName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  const handleOpenGiftBox = () => {
    setIsRevealed(true);
    romanticAudio.playBloomSound();
    romanticAudio.startBackgroundPianoMelody();

    // Trigger canvas confetti heart burst
    const end = Date.now() + 4 * 1000;
    const colors = ['#FFDCE8', '#FF85A2', '#C5858F', '#D4AF37'];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  return (
    <section id="surprise-section" className="py-24 px-4 sm:px-6 relative text-center">
      <div className="max-w-3xl mx-auto">
        
        {/* Surprise Callout */}
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#B76E79] tracking-widest uppercase bg-white px-4 py-1.5 rounded-full border border-[#FFDCE8] shadow-xs mb-4">
          <Gift className="w-3.5 h-3.5 text-[#B76E79]" />
          A Special Birthday Gift
        </span>

        <h2 className="font-serif-heading text-4xl sm:text-5xl text-[#1F2421] font-normal mb-3">
          Your Final Birthday Surprise
        </h2>
        <p className="text-sm text-gray-500 mb-8 max-w-md mx-auto font-light">
          Tap the glowing gift box below to unveil my deepest birthday wish for you.
        </p>

        {/* Animated Gift Box Trigger */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setIsOpen(true);
            setIsRevealed(false);
          }}
          className="inline-block cursor-pointer group relative"
        >
          {/* Outer glow */}
          <div className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-[#FF85A2] via-[#D4AF37] to-[#C5858F] opacity-60 blur-xl group-hover:opacity-100 transition duration-500 animate-pulse-subtle" />

          <div className="relative glass-card rounded-3xl p-10 sm:p-14 border border-[#FFDCE8] shadow-2xl flex flex-col items-center justify-center bg-white/80">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-[#B76E79] to-[#FF85A2] text-white flex items-center justify-center shadow-2xl mb-4 group-hover:rotate-6 transition-transform">
              <Gift className="w-12 h-12 text-white animate-bounce" />
            </div>
            <span className="font-serif-heading text-xl text-[#1F2421] font-medium">
              Open Ankit's Birthday Letter ❤️
            </span>
            <span className="text-xs text-[#B76E79] mt-1 font-sans">
              Click to open gift
            </span>
          </div>
        </motion.div>

        {/* Cinematic Starry Night Sky Overlay Modal */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#0D0B14] text-[#FFF9F5] overflow-y-auto p-4 sm:p-8 flex items-center justify-center select-none"
            >
              {/* Starry Night Sky Background */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1C1226] via-[#0D0B14] to-[#050408] pointer-events-none" />

              {/* Stars twinkling */}
              <div className="absolute inset-0 pointer-events-none opacity-40">
                {Array.from({ length: 40 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute bg-white rounded-full animate-pulse"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      width: `${Math.random() * 3 + 1}px`,
                      height: `${Math.random() * 3 + 1}px`,
                      animationDuration: `${Math.random() * 3 + 1}s`,
                    }}
                  />
                ))}
              </div>

              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Box Unveiling View */}
              {!isRevealed ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="relative z-10 max-w-sm text-center my-auto"
                >
                  <div
                    onClick={handleOpenGiftBox}
                    className="cursor-pointer group p-8 rounded-full bg-white/5 border border-white/20 backdrop-blur-md shadow-[0_0_80px_rgba(255,220,232,0.2)] mb-6 inline-block"
                  >
                    <Gift className="w-20 h-20 text-[#FFDCE8] animate-pulse" />
                  </div>
                  <h3 className="font-serif-heading text-2xl text-[#FFDCE8] mb-2 font-light">
                    Unwrapping Your Present...
                  </h3>
                  <button
                    onClick={handleOpenGiftBox}
                    className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FF85A2] to-[#D4AF37] text-white font-medium text-sm shadow-xl hover:scale-105 transition cursor-pointer mt-4"
                  >
                    Reveal Surprise Message ❤️
                  </button>
                </motion.div>
              ) : (
                /* The Final Deep Birthday Message from Prompt */
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1 }}
                  className="relative z-10 max-w-2xl text-center my-auto py-12 px-6 glass-card-dark rounded-3xl border border-white/15 shadow-2xl"
                >
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <TulipIcon className="w-8 h-8 text-[#FFDCE8]" />
                    <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                  </div>

                  <div className="space-y-6 font-serif text-lg sm:text-2xl text-[#FFDCE8] font-light leading-relaxed">
                    <p className="text-3xl sm:text-4xl font-normal text-white">
                      Happy Birthday, <br />
                      <span className="rose-gold-gradient-text italic">My Love.</span>
                    </p>

                    <p className="text-base sm:text-xl text-white/90">
                      This is our first birthday together. <br />
                      I know I couldn't celebrate beside you this year.
                    </p>

                    <p className="text-base sm:text-xl text-white/90">
                      But I promise... <br />
                      One day... <br />
                      I'll be there.
                    </p>

                    <p className="text-base sm:text-xl text-[#FFDCE8]">
                      Holding your hand. <br />
                      Looking into your eyes. <br />
                      And wishing you Happy Birthday in person.
                    </p>

                    <p className="text-base sm:text-xl text-white/90">
                      Until then... <br />
                      I'll keep finding new ways to make you smile.
                    </p>

                    <p className="text-base sm:text-xl text-white/90">
                      Thank you for coming into my life. <br />
                      Thank you for becoming my peace. <br />
                      I'm forever grateful that we met.
                    </p>

                    <div className="pt-6 border-t border-white/10 space-y-2 text-2xl sm:text-3xl text-white font-normal">
                      <p>I love you.</p>
                      <p>Today.</p>
                      <p>Tomorrow.</p>
                      <p className="rose-gold-gradient-text italic">Forever.</p>
                      <p className="text-4xl pt-2">❤️</p>
                      <p className="font-handwriting text-3xl text-[#D4AF37] pt-2">
                        — Ankit
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
