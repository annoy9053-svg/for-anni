import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Heart, Bell, ChevronRight, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { TulipIcon, TulipDivider } from './TulipIcon';
import { romanticAudio } from '../utils/audio';

interface NotificationItem {
  id: number;
  time: string;
  icon: string;
  app: string;
  title: string;
  body: string;
  accent: string;
}

export const NotificationsSection: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(1);
  const [isFinished, setIsFinished] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const notificationsEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const notifications: NotificationItem[] = [
    {
      id: 1,
      time: '8:00 AM',
      icon: '🌸',
      app: 'Messages',
      title: '💌 Good Morning ❤️',
      body: '"My favourite way to start every day."',
      accent: 'from-[#FFB6C1]/30 to-[#FFDCE8]/20',
    },
    {
      id: 2,
      time: '1:00 PM',
      icon: '🍱',
      app: 'Messages',
      title: '"Khana khaya? ❤️"',
      body: '"The notification that always reminds me someone cares."',
      accent: 'from-[#FFE4E1]/30 to-[#FFF0F3]/20',
    },
    {
      id: 3,
      time: '3:00 PM',
      icon: '😴',
      app: 'Messages',
      title: '"Nini time aapka 🌷"',
      body: '"you and your love for sleep is unmatched"',
      accent: 'from-[#E5A3B7]/30 to-[#FFDCE8]/20',
    },
    {
      id: 4,
      time: '6:30 PM',
      icon: '📞',
      app: 'Phone',
      title: '"Call par baat karna? ❤️"',
      body: '"The moment I look forward to the most every single day."',
      accent: 'from-[#FF85A2]/30 to-[#FFE4E1]/20',
    },
    {
      id: 5,
      time: '7:30 PM',
      icon: '🏡',
      app: 'Messages',
      title: '"Mummy bula rahi hai niche aa jaa 😂❤️"',
      body: '"The notification that always made me smile because I knew you\'d be back soon."',
      accent: 'from-[#FFB6C1]/30 to-[#FFF0F3]/20',
    },
    {
      id: 6,
      time: '10:30 PM',
      icon: '🌙',
      app: 'Phone',
      title: '"Call par wapas baat karte hain ❤️"',
      body: '"My favourite part of the night."',
      accent: 'from-[#C5858F]/30 to-[#E5A3B7]/20',
    },
    {
      id: 7,
      time: '12:00 AM',
      icon: '💖',
      app: 'Messages',
      title: '"Good Night Baby ❤️"',
      body: '"The last notification I want to see before sleeping."',
      accent: 'from-[#B76E79]/30 to-[#FF85A2]/20',
    },
  ];

  // Auto scroll smoothly inside the iPhone notification list when new item arrives
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [visibleCount, expandedId]);

  const handleRevealNext = () => {
    romanticAudio.playSoftChime();
    if (visibleCount < notifications.length) {
      const nextCount = visibleCount + 1;
      setVisibleCount(nextCount);
      setExpandedId(nextCount);
    } else {
      setIsFinished(true);
    }
  };

  const handleShowAll = () => {
    romanticAudio.playSoftChime();
    setVisibleCount(notifications.length);
    setExpandedId(notifications.length);
    setIsFinished(true);
  };

  const handleReset = () => {
    romanticAudio.playSoftChime();
    setVisibleCount(1);
    setExpandedId(1);
    setIsFinished(false);
  };

  const handleCardClick = (id: number) => {
    romanticAudio.playSoftChime();
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="notifications-section"
      className="py-24 px-4 sm:px-6 relative overflow-hidden bg-gradient-to-b from-[#FFF9F5] via-[#FFF0F3] to-[#FFEAEB]/60 scroll-smooth"
    >
      {/* Background Floating Petals & Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-rose-200/25 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Floating Hearts Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-8 text-rose-300 text-xl"
        >
          💖
        </motion.div>
        <motion.div
          animate={{ y: [0, -40, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/2 right-10 text-rose-300 text-2xl"
        >
          🌷
        </motion.div>
        <motion.div
          animate={{ y: [0, -25, 0], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          className="absolute bottom-1/4 left-16 text-rose-200 text-lg"
        >
          ✨
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <span className="editorial-badge">
            <Bell className="w-3.5 h-3.5 text-[#B76E79]" />
            LOCK SCREEN MEMORIES
          </span>
          <h2
            className="font-serif text-4xl sm:text-6xl text-[#2D2D2D] mt-3 font-normal"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            My Favourite Notifications ❤️
          </h2>
          <p className="text-sm sm:text-base text-[#2D2D2D]/70 mt-2 font-light max-w-lg mx-auto">
            The little pop-ups that bring the biggest smiles to my face every single day.
          </p>
          <TulipDivider className="my-6" />
        </div>

        {/* iPhone-Inspired Lock Screen Mockup Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-md mx-auto rounded-[48px] p-4 sm:p-5 bg-[#252525] border-[6px] border-[#383838] shadow-[0_25px_60px_-15px_rgba(183,110,121,0.35)] relative overflow-hidden"
        >
          {/* Dynamic Island / iPhone Notch */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-full z-30 flex items-center justify-between px-3">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700" />
            <div className="w-3 h-3 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-900/60" />
            </div>
          </div>

          {/* iPhone Wallpaper Screen Canvas */}
          <div className="relative rounded-[38px] h-[640px] bg-gradient-to-b from-[#FFE4E8] via-[#FFF0F3] to-[#FFDCE8] p-4 sm:p-5 pt-11 flex flex-col justify-between overflow-hidden shadow-inner">
            
            {/* Soft Tulip Background Pattern Overlay */}
            <div className="absolute inset-0 pointer-events-none opacity-15 bg-[radial-gradient(#B76E79_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="absolute -top-10 -right-10 text-rose-300/30 text-9xl pointer-events-none select-none">
              🌷
            </div>
            <div className="absolute -bottom-10 -left-10 text-rose-300/30 text-9xl pointer-events-none select-none">
              🌸
            </div>

            {/* Lock Screen Clock Display */}
            <div className="relative z-20 text-center my-2 shrink-0">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-semibold tracking-widest text-[#B76E79] uppercase mb-0.5">
                <Heart className="w-3 h-3 fill-[#FF85A2] text-[#FF85A2]" />
                <span>EVERY DAY</span>
                <Heart className="w-3 h-3 fill-[#FF85A2] text-[#FF85A2]" />
              </div>

              {/* Huge Clock Time */}
              <h1
                className="text-3xl sm:text-4xl font-extrabold text-[#2D2D2D] tracking-tight font-serif"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                ❤️ Every Day ❤️
              </h1>

              <p className="text-[10px] font-medium text-[#2D2D2D]/60 mt-0.5 uppercase tracking-wider">
                Notifications with You
              </p>
            </div>

            {/* Notifications Stack Container with Smooth Scroll */}
            <div
              ref={scrollContainerRef}
              className="relative z-20 space-y-2.5 my-2 flex-1 overflow-y-auto pr-1 scroll-smooth custom-scrollbar"
            >
              <AnimatePresence initial={false}>
                {notifications.slice(0, visibleCount).map((item) => {
                  const isLatest = item.id === visibleCount;
                  const isExpanded = expandedId === item.id;

                  return (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.88, y: 15 }}
                      animate={{
                        opacity: 1,
                        scale: isExpanded ? 1 : 0.97,
                        y: 0,
                      }}
                      exit={{ opacity: 0, scale: 0.9, y: -10 }}
                      transition={{
                        type: 'spring',
                        stiffness: 350,
                        damping: 28,
                      }}
                      onClick={() => handleCardClick(item.id)}
                      className={`p-3 rounded-2xl backdrop-blur-md border border-white/70 shadow-sm hover:shadow-md transition-all cursor-pointer relative overflow-hidden bg-gradient-to-r ${item.accent} ${
                        isExpanded ? 'bg-white/90 ring-1 ring-rose-300/60' : 'bg-white/60'
                      }`}
                    >
                      {/* Header row */}
                      <div className="flex items-center justify-between text-[11px]">
                        <div className="flex items-center gap-1.5 font-semibold text-[#2D2D2D]/85">
                          <span className="text-base leading-none">{item.icon}</span>
                          <span>{item.app}</span>
                          {isLatest && (
                            <span className="px-1.5 py-0.2 rounded-full bg-rose-400 text-white text-[8px] uppercase tracking-wider font-bold">
                              NEW
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-[#2D2D2D]/50 font-medium">
                          <span>{item.time}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3 h-3 opacity-60" />
                          ) : (
                            <ChevronDown className="w-3 h-3 opacity-60" />
                          )}
                        </div>
                      </div>

                      {/* Title */}
                      <h4
                        className={`font-bold text-[#2D2D2D] leading-tight mt-1 transition-all ${
                          isExpanded ? 'text-xs sm:text-sm' : 'text-xs opacity-90'
                        }`}
                      >
                        {item.title}
                      </h4>

                      {/* Expandable Body description for stacked space efficiency */}
                      <AnimatePresence>
                        {isExpanded && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="text-[11px] sm:text-xs text-[#2D2D2D]/80 font-light italic mt-1.5 leading-relaxed overflow-hidden"
                          >
                            {item.body}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              <div ref={notificationsEndRef} />
            </div>

            {/* Lock Screen Footer Controls */}
            <div className="relative z-20 pt-2 border-t border-white/40 flex items-center justify-between shrink-0">
              <span className="text-[10px] font-semibold text-[#B76E79] uppercase tracking-wider">
                {visibleCount} of {notifications.length} Popups
              </span>

              {visibleCount < notifications.length ? (
                <button
                  onClick={handleRevealNext}
                  className="flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#B76E79] text-white text-xs font-semibold shadow-md hover:bg-[#A35D68] transition cursor-pointer"
                >
                  <span>Next Popup</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={() => setIsFinished(true)}
                  className="flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#FF85A2] text-white text-xs font-semibold shadow-md hover:bg-[#F472B6] transition cursor-pointer"
                >
                  <span>Read Ending</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Outer Control Bar */}
        <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
          {visibleCount < notifications.length && (
            <button
              onClick={handleShowAll}
              className="px-5 py-2 rounded-full bg-white border border-[#FFDCE8] text-xs font-semibold text-[#B76E79] shadow-xs hover:bg-[#FFF0F3] transition cursor-pointer"
            >
              Reveal All 7 Popups
            </button>
          )}

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 border border-[#FFDCE8] text-xs font-medium text-gray-600 hover:text-[#B76E79] transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Notifications</span>
          </button>
        </div>

        {/* Final Poem Reveal Card after all notifications */}
        <AnimatePresence>
          {(isFinished || visibleCount === notifications.length) && (
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.8 }}
              className="mt-12 max-w-xl mx-auto p-8 rounded-3xl bg-white/90 backdrop-blur-md border border-[#FFDCE8] shadow-xl text-center relative overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#FFB6C1] via-[#FF85A2] to-[#B76E79]" />

              <div className="w-12 h-12 rounded-full bg-[#FFDCE8]/60 text-[#B76E79] mx-auto mb-4 flex items-center justify-center">
                <TulipIcon className="w-6 h-6" />
              </div>

              <p
                className="font-serif text-xl sm:text-3xl text-[#2D2D2D] leading-relaxed font-normal space-y-2"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                <span>And somewhere between</span> <br />
                <span className="italic text-[#B76E79]">Good Morning...</span> <br />
                <span>and</span> <br />
                <span className="italic text-[#B76E79]">Good Night...</span> <br />
                <span>you quietly became</span> <br />
                <span className="font-bold text-[#2D2D2D]">my favourite part of every single day.</span>
              </p>

              <div className="mt-6 flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-[#B76E79]">
                <Heart className="w-3.5 h-3.5 fill-[#FF85A2] text-[#FF85A2]" />
                <span>Always & Forever</span>
                <Heart className="w-3.5 h-3.5 fill-[#FF85A2] text-[#FF85A2]" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};

