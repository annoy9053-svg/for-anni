import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles, Camera, ChevronDown, Music } from 'lucide-react';
import { TulipIcon, TulipPetal } from './TulipIcon';
import { AppData } from '../types';
import { romanticAudio } from '../utils/audio';

import { compressImageFile } from '../utils/imageCompressor';

interface HeroSectionProps {
  data: AppData;
  onUpdatePhoto: (newUrl: string) => void;
  onBeginStory: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  data,
  onUpdatePhoto,
  onBeginStory,
}) => {
  const [isEditingPhoto, setIsEditingPhoto] = useState(false);
  const [customPhotoInput, setCustomPhotoInput] = useState(data.herProfileImage);

  const handleSavePhoto = () => {
    if (customPhotoInput.trim()) {
      onUpdatePhoto(customPhotoInput.trim());
    }
    setIsEditingPhoto(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImageFile(file, 800, 800, 0.65);
        onUpdatePhoto(compressed);
        setCustomPhotoInput(compressed);
        setIsEditingPhoto(false);
      } catch (err) {
        console.error('Failed to compress image:', err);
      }
    }
  };

  return (
    <section id="hero-section" className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 px-4 sm:px-6 overflow-hidden">
      {/* Background Ambient Glows - Editorial Aesthetic */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-[#FFDCE8] rounded-full blur-[120px] opacity-60 pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-[#FFE4E1] rounded-full blur-[150px] opacity-50 pointer-events-none" />

      {/* Floating Decorative Petals & Sparkles */}
      <div className="absolute top-1/4 left-10 sm:left-20 text-rose-200 opacity-40 text-3xl sm:text-4xl animate-float">🌸</div>
      <div className="absolute bottom-1/4 left-1/2 text-rose-200 opacity-30 text-2xl animate-float" style={{ animationDelay: '1.5s' }}>🌷</div>
      <div className="absolute top-1/3 right-1/3 text-amber-200 opacity-50 text-xl animate-pulse">✨</div>

      <div className="relative z-20 max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* Central Focal Point Portrait */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-8 group"
        >
          {/* Outer glowing ring */}
          <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-[#FFDCE8] via-[#FFE4E1] to-[#FFF9F5] opacity-80 blur-md group-hover:opacity-100 transition duration-700 animate-pulse-subtle" />

          {/* Decorative Tulips orbiting profile */}
          <div className="absolute -top-6 -right-6 text-3xl sm:text-4xl rotate-12 z-30 animate-float">🌷</div>
          <div className="absolute -bottom-4 -left-8 text-2xl sm:text-3xl -rotate-12 z-30 animate-float" style={{ animationDelay: '1s' }}>🌷</div>
          <div className="absolute top-1/2 -right-12 text-xl sm:text-2xl z-30 animate-pulse">✨</div>

          {/* Main Portrait Frame */}
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-[#FFDCE8] to-[#FFF9F5] p-1.5 shadow-2xl relative z-10 overflow-hidden ring-4 ring-white/60">
            <img
              src={data.herProfileImage}
              alt={data.herName}
              className="w-full h-full object-cover rounded-full transition-transform duration-700 group-hover:scale-105"
            />

            {/* Quick Upload Button on Hover */}
            <button
              onClick={() => setIsEditingPhoto(true)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-xs font-medium cursor-pointer"
            >
              <Camera className="w-6 h-6 mb-1 text-[#FFDCE8]" />
              <span>Change Photo</span>
            </button>
          </div>
        </motion.div>

        {/* Photo Edit Modal / Input */}
        {isEditingPhoto && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-4 rounded-2xl glass-card max-w-md w-full border border-[#FFDCE8] text-left"
          >
            <p className="text-xs font-semibold text-[#B76E79] uppercase tracking-widest mb-2">
              Update {data.herName}'s Portrait
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Paste Image URL..."
                value={customPhotoInput}
                onChange={(e) => setCustomPhotoInput(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg bg-white/80 border border-[#FFDCE8] focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
              />
              <div className="flex items-center gap-2">
                <label className="flex-1 py-2 px-3 rounded-lg bg-white border border-dashed border-[#B76E79] text-xs text-[#B76E79] text-center cursor-pointer hover:bg-[#FFDCE8]/30">
                  <span>Upload File from Device</span>
                  <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                </label>
                <button
                  onClick={handleSavePhoto}
                  className="px-4 py-2 text-xs font-medium bg-[#B76E79] text-white rounded-lg hover:bg-[#9E5762] transition"
                >
                  Save Photo
                </button>
                <button
                  onClick={() => setIsEditingPhoto(false)}
                  className="px-3 py-2 text-xs text-gray-500 hover:text-gray-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Hero Editorial Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="editorial-badge mb-6"
        >
          <TulipPetal className="w-3.5 h-3.5 text-[#B76E79]" />
          <span>FOR {data.herName} — EDITION 01</span>
          <Heart className="w-3 h-3 text-[#FF85A2] fill-[#FF85A2]" />
        </motion.div>

        {/* Main Heading in Georgia / Serif Editorial Style */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="text-5xl sm:text-7xl font-serif mb-4 tracking-tight leading-none text-[#2D2D2D]"
          style={{ fontFamily: "'Georgia', serif" }}
        >
          Happy Birthday,<br />
          <span className="italic text-[#B76E79]">My Beautiful Girl</span> ❤️
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="max-w-xl mx-auto text-base sm:text-lg text-[#2D2D2D]/75 font-light leading-relaxed mb-8 px-2"
        >
          {data.heroSubtitle || "Today isn't just your birthday. It's the day the world received the most beautiful soul I have ever known. Thank you for existing."}
        </motion.p>

        {/* Editorial Action Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="flex items-center gap-4 flex-wrap justify-center"
        >
          <button
            onClick={onBeginStory}
            className="editorial-button flex items-center gap-3 cursor-pointer"
          >
            <span>Begin Our Story</span>
            <Heart className="w-4 h-4 text-[#FF85A2] fill-[#FF85A2]" />
          </button>

          <button
            onClick={() => romanticAudio.startBackgroundPianoMelody()}
            className="px-6 py-3.5 rounded-full bg-white/90 border border-[#FFDCE8] text-[#B76E79] text-xs font-semibold shadow-md hover:bg-[#FFF0F3] transition flex items-center gap-2 cursor-pointer"
          >
            <Music className="w-4 h-4 text-[#FF85A2]" />
            <span>Soothing Lofi BG 🎧</span>
          </button>

          <button
            onClick={() => romanticAudio.playHappyBirthdayMelody()}
            className="px-6 py-3.5 rounded-full bg-white/90 border border-[#FFDCE8] text-[#B76E79] text-xs font-semibold shadow-md hover:bg-[#FFF0F3] transition flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span>Birthday Song 🎂</span>
          </button>
        </motion.div>

        {/* Down indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-14 text-[#B76E79]/60 cursor-pointer"
          onClick={onBeginStory}
        >
          <ChevronDown className="w-7 h-7 mx-auto" />
        </motion.div>
      </div>
    </section>
  );
};
