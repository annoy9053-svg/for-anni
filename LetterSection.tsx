import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Star, Gift, Key, CheckCircle, ChevronRight, RotateCcw, Volume2, Sparkle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { TulipIcon } from './TulipIcon';
import { romanticAudio } from '../utils/audio';

interface LastGiftSectionProps {
  herName: string;
  hisName: string;
}

interface PromiseToken {
  id: string;
  title: string;
  icon: string;
  promiseText: string;
  isUnlocked: boolean;
}

export const LastGiftSection: React.FC<LastGiftSectionProps> = ({ herName, hisName }) => {
  const [stage, setStage] = useState<'box' | 'opening' | 'letter' | 'promises' | 'heartbeat' | 'forever'>('box');
  const [readMode, setReadMode] = useState<'paged' | 'full'>('paged');
  const [currentParaIndex, setCurrentParaIndex] = useState(0);
  const [pressProgress, setPressProgress] = useState(0);

  const pressIntervalRef = useRef<number | null>(null);

  // Emotional Sacred Promises
  const [promises, setPromises] = useState<PromiseToken[]>([
    {
      id: 'p1',
      title: 'The Real Hug Promise 🫂',
      icon: '🌹',
      promiseText: 'The next time I see you, I won’t just say Happy Birthday. I’ll wrap my arms around you so tight that all the miles we spent apart will dissolve in an instant.',
      isUnlocked: false,
    },
    {
      id: 'p2',
      title: 'The Real Tulip Flowers 🌷',
      icon: '🌷',
      promiseText: 'Next year, no digital screen. A huge bouquet of fresh, sweet-scented real tulips handed directly into your hands with a kiss on your forehead.',
      isUnlocked: false,
    },
    {
      id: 'p3',
      title: 'The Safe Haven Promise 🏡',
      icon: '✨',
      promiseText: 'Whenever life gets overwhelming or tired, I will always be your quiet sanctuary. Your peace, your comfort, and your biggest cheerleader.',
      isUnlocked: false,
    },
    {
      id: 'p4',
      title: 'The Forever Choice ♾️',
      icon: '💍',
      promiseText: 'I choose you. In every ordinary morning, in every late-night whisper, in every challenge, and for every birthday to come. Today, tomorrow, always.',
      isUnlocked: false,
    },
  ]);

  // Letter paragraphs
  const letterParagraphs = [
    `Happy Birthday, My Love. ❤️`,
    `I wish I could've been there today.`,
    `I wish I could've wished you in person.`,
    `I wish I could've handed you flowers instead of a website.`,
    `I wish I could've seen your smile with my own eyes.`,
    `But until that day comes...`,
    `I'll keep loving you in every way I can.`,
    `Through messages. Through late-night calls. Through silly fights.`,
    `Through "Good Morning." Through "Khana Khaya?" Through "Nini Time." Through "Call pe aana." Through "Good Night Baby."`,
    `Because somewhere between all those ordinary moments... you quietly became the most extraordinary part of my life.`,
    `Thank you... for your patience... for your kindness... for making me smile... for becoming my peace... for believing in us.`,
    `I'm forever grateful that we met.`,
    `And no matter how many birthdays pass... my favourite wish will always remain the same...`,
    `That someday... I won't have to celebrate your birthday through a screen.`,
    `I'll celebrate it standing right beside you. Holding your hand. Looking into your eyes. And reminding you how deeply loved you are.`,
    `I love you. Today. Tomorrow. Always. Forever. ❤️ — ${hisName || 'Ankit'}`,
  ];

  // Open Gift Box Handler
  const handleOpenGiftBox = () => {
    romanticAudio.playBloomSound();
    romanticAudio.startBackgroundPianoMelody();
    setStage('opening');

    // Confetti explosion
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF85A2', '#FFDCE8', '#D4AF37', '#FFF'],
    });

    setTimeout(() => {
      setStage('letter');
    }, 1800);
  };

  // Unlock individual promise
  const handleUnlockPromise = (id: string) => {
    romanticAudio.playSoftChime();
    setPromises((prev) =>
      prev.map((p) => {
        if (p.id === id && !p.isUnlocked) {
          return { ...p, isUnlocked: true };
        }
        return p;
      })
    );

    confetti({
      particleCount: 20,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#FF85A2', '#D4AF37'],
    });
  };

  // Press & Hold Heart logic
  const startPress = () => {
    romanticAudio.playSoftChime();
    setPressProgress(0);
    const startTime = Date.now();
    const duration = 2500; // 2.5 seconds

    pressIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setPressProgress(pct);

      if (pct >= 100) {
        if (pressIntervalRef.current) clearInterval(pressIntervalRef.current);
        romanticAudio.playBloomSound();
        setStage('forever');

        confetti({
          particleCount: 100,
          spread: 100,
          origin: { y: 0.5 },
          colors: ['#FF85A2', '#FFDCE8', '#D4AF37', '#E5A3B7'],
        });
      }
    }, 40);
  };

  const endPress = () => {
    if (pressIntervalRef.current) {
      clearInterval(pressIntervalRef.current);
      pressIntervalRef.current = null;
    }
    if (pressProgress < 100) {
      setPressProgress(0);
    }
  };

  return (
    <section
      id="last-gift-section"
      className="relative min-h-screen py-24 px-4 sm:px-6 bg-gradient-to-b from-[#0B0714] via-[#120B20] to-[#06030A] text-[#FFF9F5] overflow-hidden flex flex-col items-center justify-center select-none transition-colors duration-1000"
    >
      {/* Background Ambient Glow & Twinkling Stars */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1F1230] via-[#0E0818] to-[#040207] pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none opacity-40">
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              top: `${(i * 19) % 100}%`,
              left: `${(i * 29) % 100}%`,
              width: `${(i % 3) + 1}px`,
              height: `${(i % 3) + 1}px`,
              animationDuration: `${(i % 4) + 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 max-w-2xl mx-auto text-center w-full my-auto flex flex-col items-center justify-center">

        {/* ================= STAGE 1: 3D GIFT BOX TRIGGER ================= */}
        {stage === 'box' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            {/* Glowing Tag Header */}
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF85A2] tracking-widest uppercase bg-white/5 px-4 py-1.5 rounded-full border border-white/10 shadow-sm mb-6">
              <Gift className="w-3.5 h-3.5 text-[#FF85A2]" />
              THE FINAL SURPRISE GIFT
            </span>

            <h2
              className="font-serif text-3xl sm:text-5xl text-[#FFEAEB] font-normal tracking-wide mb-3"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              One Last Gift For You, {herName}...
            </h2>

            <p className="text-sm sm:text-base text-rose-200/80 font-light italic max-w-md mx-auto mb-10 leading-relaxed">
              "This isn't something you can unwrap with your hands... <br />
              It's something I want you to hold in your heart forever."
            </p>

            {/* Glowing 3D Gift Box Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenGiftBox}
              className="relative cursor-pointer group my-4"
            >
              {/* Outer Pulsing Golden Rose Aura */}
              <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-[#FF85A2]/40 via-[#D4AF37]/40 to-[#FFDCE8]/40 blur-3xl group-hover:opacity-100 transition duration-500 animate-pulse" />

              <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-gradient-to-tr from-[#25152F] via-[#351D3F] to-[#1C0F26] border border-[#FFDCE8]/30 shadow-[0_20px_60px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                {/* Floating Ribbon Accent */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-10 bg-gradient-to-r from-[#FF85A2]/30 via-[#D4AF37]/50 to-[#FF85A2]/30 border-y border-[#D4AF37]/40 pointer-events-none" />
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-10 bg-gradient-to-b from-[#FF85A2]/30 via-[#D4AF37]/50 to-[#FF85A2]/30 border-x border-[#D4AF37]/40 pointer-events-none" />

                {/* Gift Center Emblem */}
                <div className="relative z-10 w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#FF85A2] to-[#B76E79] border-2 border-[#FFDCE8] shadow-2xl flex items-center justify-center text-white mb-4 group-hover:rotate-6 transition-transform">
                  <Gift className="w-10 h-10 animate-bounce" />
                </div>

                <span className="relative z-10 font-serif text-lg text-[#FFDCE8] font-medium">
                  Tap To Open Ankit's Gift ❤️
                </span>

                <span className="relative z-10 text-[11px] text-rose-200/70 mt-1 font-sans">
                  A special message awaits inside
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* ================= STAGE 2: UNWRAPPING ANIMATION ================= */}
        {stage === 'opening' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center my-auto space-y-6"
          >
            <motion.div
              animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Sparkles className="w-20 h-20 text-[#D4AF37] animate-pulse" />
            </motion.div>

            <h3 className="font-serif text-2xl text-[#FFDCE8] font-light">
              Unwrapping Ankit's Heart...
            </h3>
          </motion.div>
        )}

        {/* ================= STAGE 3: THE HANDWRITTEN LETTER ================= */}
        {stage === 'letter' && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-xl p-6 sm:p-10 rounded-3xl bg-[#1A1126]/95 border border-[#FFDCE8]/30 shadow-[0_20px_80px_rgba(255,133,162,0.2)] relative overflow-hidden backdrop-blur-xl"
          >
            {/* Parchment Top Ribbon */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
              <div className="flex items-center gap-2">
                <TulipIcon className="w-5 h-5 text-[#FF85A2]" />
                <span className="text-xs font-mono font-semibold text-[#FFDCE8] tracking-widest uppercase">
                  A Birthday Letter From Ankit
                </span>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
                <button
                  onClick={() => setReadMode('paged')}
                  className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg transition ${
                    readMode === 'paged' ? 'bg-[#FF85A2] text-white' : 'text-rose-200/60'
                  }`}
                >
                  Step-by-Step
                </button>
                <button
                  onClick={() => setReadMode('full')}
                  className={`px-2.5 py-1 text-[10px] font-semibold rounded-lg transition ${
                    readMode === 'full' ? 'bg-[#FF85A2] text-white' : 'text-rose-200/60'
                  }`}
                >
                  Full Letter
                </button>
              </div>
            </div>

            {/* Paged Mode Display */}
            {readMode === 'paged' && (
              <div className="min-h-[220px] flex items-center justify-center px-2 py-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentParaIndex}
                    initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -15, filter: 'blur(4px)' }}
                    transition={{ duration: 0.5 }}
                    className="text-center space-y-3"
                  >
                    <p
                      className="font-serif text-xl sm:text-2xl text-[#FFEAEB] leading-relaxed font-light"
                      style={{ fontFamily: "'Georgia', serif" }}
                    >
                      {letterParagraphs[currentParaIndex]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}

            {/* Full Letter Scroll Mode */}
            {readMode === 'full' && (
              <div className="max-h-[380px] overflow-y-auto pr-2 space-y-4 text-left font-serif text-sm sm:text-base text-rose-100/90 font-light leading-relaxed custom-scrollbar p-2">
                {letterParagraphs.map((para, idx) => (
                  <p key={idx} className="border-b border-white/5 pb-2">
                    {para}
                  </p>
                ))}
              </div>
            )}

            {/* Letter Controls */}
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              {readMode === 'paged' ? (
                <>
                  <span className="text-xs text-rose-200/50">
                    Paragraph {currentParaIndex + 1} of {letterParagraphs.length}
                  </span>

                  <div className="flex items-center gap-2">
                    {currentParaIndex < letterParagraphs.length - 1 ? (
                      <button
                        onClick={() => {
                          romanticAudio.playSoftChime();
                          setCurrentParaIndex((prev) => prev + 1);
                        }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF85A2] to-[#B76E79] text-white text-xs font-semibold shadow-md hover:brightness-110 transition cursor-pointer"
                      >
                        <span>Continue Reading ❤️</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          romanticAudio.playBloomSound();
                          setStage('promises');
                        }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF85A2] via-[#E5A3B7] to-[#D4AF37] text-white text-xs font-bold shadow-lg hover:scale-105 transition cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Unlock Birthday Promises ❤️</span>
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="w-full flex items-center justify-between">
                  <span className="text-xs text-rose-200/60 italic">Scroll to read all</span>
                  <button
                    onClick={() => {
                      romanticAudio.playBloomSound();
                      setStage('promises');
                    }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF85A2] via-[#E5A3B7] to-[#D4AF37] text-white text-xs font-bold shadow-lg hover:scale-105 transition cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Unlock Birthday Promises ❤️</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* ================= STAGE 4: INTERACTIVE SACRED PROMISES ================= */}
        {stage === 'promises' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-xl flex flex-col items-center space-y-6"
          >
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] tracking-widest uppercase bg-white/5 px-4 py-1.5 rounded-full border border-white/10 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              ANKIT'S 4 SACRED BIRTHDAY PROMISES
            </span>

            <h3 className="font-serif text-2xl sm:text-3xl text-[#FFDCE8] font-normal">
              Tap Each Token To Unlock My Vows
            </h3>

            {/* 4 Interactive Promise Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              {promises.map((p) => (
                <div
                  key={p.id}
                  onClick={() => handleUnlockPromise(p.id)}
                  className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer text-left relative overflow-hidden ${
                    p.isUnlocked
                      ? 'bg-gradient-to-br from-[#281A38] to-[#1D102A] border-[#D4AF37]/60 shadow-[0_0_30px_rgba(212,175,55,0.2)]'
                      : 'bg-[#150D20] border-white/10 hover:border-rose-300/40 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{p.icon}</span>
                    {p.isUnlocked ? (
                      <span className="text-[10px] font-mono text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-[#D4AF37]" /> Unlocked
                      </span>
                    ) : (
                      <span className="text-[10px] font-mono text-rose-200/50 bg-white/5 px-2.5 py-0.5 rounded-full">
                        Tap to Unlock 🔒
                      </span>
                    )}
                  </div>

                  <h4 className="font-serif text-base font-medium text-[#FFDCE8] mb-1">
                    {p.title}
                  </h4>

                  <p className="text-xs text-rose-100/80 font-light leading-relaxed">
                    {p.isUnlocked ? p.promiseText : 'Tap to reveal this sacred birthday promise...'}
                  </p>
                </div>
              ))}
            </div>

            {/* Next Stage Button: Heartbeat Lock */}
            <div className="pt-4">
              <button
                onClick={() => {
                  romanticAudio.playBloomSound();
                  setStage('heartbeat');
                }}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#FF85A2] to-[#B76E79] text-white font-bold text-xs shadow-xl hover:scale-105 transition cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Final Heartbeat Connection ❤️</span>
              </button>
            </div>
          </motion.div>
        )}

        {/* ================= STAGE 5: PRESS AND HOLD HEARTBEAT ================= */}
        {stage === 'heartbeat' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center text-center space-y-6 my-auto"
          >
            <h3 className="font-serif text-2xl sm:text-3xl text-[#FFDCE8] font-normal">
              Hold Our Hearts Together ❤️
            </h3>

            <p className="text-sm text-rose-200/80 font-light italic max-w-sm">
              Press and hold the heart below for 3 seconds to seal our birthday promise forever.
            </p>

            {/* Hold Button Ring */}
            <div
              onMouseDown={startPress}
              onMouseUp={endPress}
              onTouchStart={startPress}
              onTouchEnd={endPress}
              className="relative w-36 h-36 rounded-full flex items-center justify-center cursor-pointer select-none group my-4"
            >
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle cx="72" cy="72" r="66" className="stroke-white/10 fill-none stroke-[5]" />
                <circle
                  cx="72"
                  cy="72"
                  r="66"
                  className="stroke-[#FF85A2] fill-none stroke-[5] transition-all duration-75"
                  strokeDasharray={414}
                  strokeDashoffset={414 - (414 * pressProgress) / 100}
                  strokeLinecap="round"
                />
              </svg>

              <motion.div
                animate={{ scale: pressProgress > 0 ? [1, 1.2, 1] : [1, 1.08, 1] }}
                transition={{ duration: pressProgress > 0 ? 0.4 : 1.8, repeat: Infinity }}
                className="w-28 h-28 rounded-full bg-gradient-to-tr from-[#FF85A2] via-[#E5A3B7] to-[#B76E79] shadow-[0_0_50px_rgba(255,133,162,0.6)] flex flex-col items-center justify-center text-white"
              >
                <Heart className="w-12 h-12 fill-white text-white" />
              </motion.div>
            </div>

            <span className="text-xs text-rose-200/70 uppercase tracking-widest font-mono">
              {pressProgress > 0 ? `Holding Heart... ${Math.round(pressProgress)}%` : 'Press & Hold ❤️'}
            </span>
          </motion.div>
        )}

        {/* ================= STAGE 6: FOREVER FINALE QUOTE ================= */}
        {stage === 'forever' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="flex flex-col items-center text-center space-y-8 my-auto p-6 sm:p-10 rounded-3xl bg-[#1A1028]/90 border border-white/20 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <TulipIcon className="w-8 h-8 text-[#FF85A2]" />
              <Sparkles className="w-6 h-6 text-[#D4AF37] animate-pulse" />
              <TulipIcon className="w-8 h-8 text-[#FF85A2]" />
            </div>

            <div className="space-y-4">
              <h1
                className="font-serif text-3xl sm:text-5xl text-[#FFEAEB] leading-relaxed font-normal"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                "Distance means so little when someone means so much."
              </h1>

              <p className="text-lg sm:text-2xl text-[#FFDCE8] font-light italic">
                You are my home, {herName}. <br />
                Today. Tomorrow. Always. Forever. ❤️
              </p>

              <div className="pt-4 text-3xl font-serif text-[#D4AF37]">
                — Yours Forever, Ankit
              </div>
            </div>

            <button
              onClick={() => {
                romanticAudio.playSoftChime();
                setStage('box');
              }}
              className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-rose-200 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Surprise Gift</span>
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
};
