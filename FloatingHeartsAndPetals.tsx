import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, Pause, Volume2, VolumeX, Disc } from 'lucide-react';
import { romanticAudio } from '../utils/audio';

export const FloatingAudioControl: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isBirthdayActive, setIsBirthdayActive] = useState(false);

  useEffect(() => {
    const handleLofiState = (e: Event) => {
      const customEvent = e as CustomEvent<{ isPlaying: boolean }>;
      if (customEvent.detail) {
        setIsPlaying(customEvent.detail.isPlaying);
      }
    };

    const handleBirthdayStart = () => {
      setIsBirthdayActive(true);
    };

    const handleBirthdayEnd = () => {
      setIsBirthdayActive(false);
    };

    window.addEventListener('lofi-state-changed', handleLofiState);
    window.addEventListener('birthday-melody-started', handleBirthdayStart);
    window.addEventListener('birthday-melody-ended', handleBirthdayEnd);

    return () => {
      window.removeEventListener('lofi-state-changed', handleLofiState);
      window.removeEventListener('birthday-melody-started', handleBirthdayStart);
      window.removeEventListener('birthday-melody-ended', handleBirthdayEnd);
    };
  }, []);

  const handleTogglePlay = () => {
    if (isPlaying) {
      romanticAudio.stopBackgroundPianoMelody();
    } else {
      romanticAudio.startBackgroundPianoMelody();
      romanticAudio.playSoftChime();
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const muted = romanticAudio.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 select-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-full px-3.5 py-2 flex items-center gap-2.5 shadow-xl border border-[#FFDCE8] bg-white/80 backdrop-blur-md text-[#2D2D2D] hover:shadow-2xl transition duration-300"
      >
        {/* Play/Pause Main Icon */}
        <button
          onClick={handleTogglePlay}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer ${
            isPlaying
              ? 'bg-gradient-to-r from-[#FF85A2] to-[#B76E79] text-white shadow-md'
              : 'bg-[#FFDCE8]/60 text-[#B76E79] hover:bg-[#FFDCE8]'
          }`}
          title={isPlaying ? 'Pause Soothing Lofi Music' : 'Play Soothing Lofi Music'}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-white text-white" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-[#B76E79] text-[#B76E79] ml-0.5" />
          )}
        </button>

        {/* Status Text & Visualizer Wave */}
        <div className="flex flex-col text-left pr-1 cursor-pointer" onClick={handleTogglePlay}>
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#B76E79] tracking-wider uppercase">
            {isBirthdayActive ? (
              <>
                <Disc className="w-3 h-3 text-[#D4AF37] animate-spin" />
                <span>Birthday Melody...</span>
              </>
            ) : isPlaying ? (
              <>
                <Music className="w-3 h-3 text-[#FF85A2] animate-bounce" />
                <span>Soothing Lofi Active</span>
              </>
            ) : (
              <span>Lofi Music Off</span>
            )}
          </div>

          {/* Sound wave bars when active */}
          {isPlaying && !isBirthdayActive && (
            <div className="flex items-end gap-0.5 h-2 mt-0.5">
              <span className="w-0.5 bg-[#FF85A2] rounded-full animate-[bounce_1s_infinite_100ms] h-full" />
              <span className="w-0.5 bg-[#B76E79] rounded-full animate-[bounce_1s_infinite_300ms] h-1.5" />
              <span className="w-0.5 bg-[#D4AF37] rounded-full animate-[bounce_1s_infinite_200ms] h-2" />
              <span className="w-0.5 bg-[#FF85A2] rounded-full animate-[bounce_1s_infinite_400ms] h-1" />
            </div>
          )}
        </div>

        {/* Quick Mute Toggle */}
        <button
          onClick={handleToggleMute}
          className="p-1.5 text-[#2D2D2D]/60 hover:text-[#B76E79] transition cursor-pointer"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-red-400" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </button>
      </motion.div>
    </div>
  );
};
