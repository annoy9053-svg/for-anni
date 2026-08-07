import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { initialAppData } from '../data/defaultData';
import {
  Heart,
  Maximize2,
  Plus,
  Edit2,
  Trash2,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Sparkles,
  X,
  Camera,
  MessageCircle,
  Play,
  Pause,
  LayoutGrid,
  SlidersHorizontal
} from 'lucide-react';
import { MemoryItem } from '../types';
import { compressImageFile } from '../utils/imageCompressor';
import { TulipDivider, TulipIcon } from './TulipIcon';
import { romanticAudio } from '../utils/audio';

interface JourneySectionProps {
  memories: MemoryItem[];
  onUpdateMemories: (updated: MemoryItem[]) => void;
}

export const JourneySection: React.FC<JourneySectionProps> = ({
  memories,
  onUpdateMemories,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(1); // 1 = next, -1 = prev
  const [viewMode, setViewMode] = useState<'slider' | 'feed'>('slider');
  const [isPlaying, setIsPlaying] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [editingMemory, setEditingMemory] = useState<MemoryItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  const autoPlayTimerRef = useRef<number | null>(null);

  // Auto-play interval for slider
  useEffect(() => {
    if (isPlaying && memories.length > 0) {
      autoPlayTimerRef.current = window.setInterval(() => {
        handleNextSlide();
      }, 4000);
    } else {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    }
    return () => {
      if (autoPlayTimerRef.current) clearInterval(autoPlayTimerRef.current);
    };
  }, [isPlaying, currentIndex, memories.length]);

  const handleNextSlide = () => {
    romanticAudio.playSoftChime();
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % memories.length);
  };

  const handlePrevSlide = () => {
    romanticAudio.playSoftChime();
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + memories.length) % memories.length);
  };

  const handleSelectSlide = (index: number) => {
    romanticAudio.playSoftChime();
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const handleLikeMemory = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    romanticAudio.playSoftChime();
    const updated = memories.map((m) => {
      if (m.id === id) {
        return {
          ...m,
          likesCount: m.likesCount + 1,
          isLiked: true,
        };
      }
      return m;
    });
    onUpdateMemories(updated);
  };

  const handleSaveMemory = (memoryToSave: MemoryItem) => {
    let updated: MemoryItem[];
    if (memories.some((m) => m.id === memoryToSave.id)) {
      updated = memories.map((m) => (m.id === memoryToSave.id ? memoryToSave : m));
    } else {
      updated = [...memories, memoryToSave];
      setCurrentIndex(updated.length - 1);
    }
    onUpdateMemories(updated);
    setEditingMemory(null);
    setIsAddingNew(false);
  };

  const handleDeleteMemory = (id: string) => {
    const updated = memories.filter((m) => m.id !== id);
    onUpdateMemories(updated);
    if (currentIndex >= updated.length) {
      setCurrentIndex(Math.max(0, updated.length - 1));
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editingMemory) {
      try {
        const compressed = await compressImageFile(file, 800, 800, 0.65);
        setEditingMemory({
          ...editingMemory,
          imageUrl: compressed,
        });
      } catch (err) {
        console.error('Failed to compress memory image:', err);
      }
    }
  };

  const currentMemory = memories[currentIndex] || memories[0];

  // Motion variants for slide transition
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.3 },
      },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  return (
    <section
      id="journey-section"
      className="py-24 px-4 sm:px-6 relative bg-gradient-to-b from-[#07040D] via-[#0E0817] to-[#050209] text-white transition-colors duration-700 overflow-hidden"
    >
      {/* Dark Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-rose-950/20 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#FF85A2] tracking-widest uppercase bg-white/5 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-sm">
            <TulipIcon className="w-3.5 h-3.5 text-[#FF85A2]" />
            OUR MEMORY SLIDE DECK
          </span>
          <h2
            className="font-serif text-4xl sm:text-6xl text-[#FFEAEB] mt-4 font-normal tracking-wide"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Our Journey & Screenshots
          </h2>
          <p className="text-sm sm:text-base text-rose-200/80 mt-2 font-light max-w-lg mx-auto leading-relaxed">
            Every chat screenshot, every late-night memory, sliding smoothly one by one.
          </p>
          <TulipDivider className="my-6 opacity-60" />
        </div>

        {/* Top Control Bar: Mode Switcher & Auto-Play */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 bg-[#160D22]/80 backdrop-blur-xl p-3 rounded-2xl border border-white/10 shadow-lg">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('slider')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'slider'
                  ? 'bg-gradient-to-r from-[#FF85A2] to-[#B76E79] text-white shadow'
                  : 'bg-white/5 text-rose-200/60 hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Slide Deck View</span>
            </button>

            <button
              onClick={() => setViewMode('feed')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'feed'
                  ? 'bg-gradient-to-r from-[#FF85A2] to-[#B76E79] text-white shadow'
                  : 'bg-white/5 text-rose-200/60 hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>All Chat Feed</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            {viewMode === 'slider' && (
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  isPlaying
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'bg-white/5 text-rose-200/80 hover:bg-white/10 border border-white/10'
                }`}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause Auto-Slide' : 'Auto-Slide ▶️'}</span>
              </button>
            )}

            <button
              onClick={() => {
                setIsAddingNew(true);
                setEditingMemory({
                  id: `mem-${Date.now()}`,
                  title: '❤️ Our Next Memory',
                  date: 'A Beautiful Day',
                  caption: 'Write a sweet message or caption for this memory...',
                  details: 'Personal notes or memory story details...',
                  imageUrl: initialAppData.memories[0]?.imageUrl || initialAppData.herProfileImage,
                  likesCount: 1,
                  isLiked: false,
                });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-medium text-rose-200 shadow-md transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Memory</span>
            </button>
          </div>
        </div>

        {/* ================= VIEW MODE 1: SLIDE DECK CAROUSEL ================= */}
        {viewMode === 'slider' && currentMemory && (
          <div className="relative flex flex-col items-center">
            {/* Main Stage Slide Container */}
            <div className="relative w-full min-h-[460px] sm:min-h-[520px] rounded-3xl bg-[#150D20] border border-rose-300/20 shadow-[0_15px_50px_rgba(0,0,0,0.8)] overflow-hidden p-4 sm:p-8 flex flex-col justify-between">
              
              {/* Slide Counter Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4 text-xs font-mono text-rose-200/70">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#FF85A2]" />
                  Chapter {currentIndex + 1} of {memories.length}
                </span>

                <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] text-rose-300 font-semibold">
                  {currentMemory.date}
                </span>
              </div>

              {/* Animated Slide Card */}
              <AnimatePresence custom={direction} mode="wait">
                <motion.div
                  key={currentMemory.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="w-full my-auto flex flex-col md:flex-row items-center gap-6"
                >
                  {/* Full Screenshot Image Display */}
                  {currentMemory.imageUrl && (
                    <div
                      onClick={() => setFullscreenImage(currentMemory.imageUrl)}
                      className="relative w-full md:w-1/2 aspect-[4/3] rounded-2xl overflow-hidden bg-black/60 border border-white/15 shadow-2xl group cursor-pointer"
                    >
                      <img
                        src={currentMemory.imageUrl}
                        alt={currentMemory.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                        <div className="flex items-center gap-2 bg-black/60 px-4 py-2 rounded-full text-xs font-medium border border-white/20 backdrop-blur-md">
                          <Maximize2 className="w-4 h-4 text-rose-300" />
                          <span>View Full Screenshot</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Caption & Memory Info */}
                  <div className={`w-full ${currentMemory.imageUrl ? 'md:w-1/2' : 'w-full'} flex flex-col justify-between text-left space-y-4`}>
                    <div>
                      {/* Action buttons top right */}
                      <div className="flex items-center justify-between mb-2">
                        <h3
                          className="font-serif text-2xl sm:text-3xl font-medium text-[#FFDCE8] leading-tight"
                          style={{ fontFamily: "'Georgia', serif" }}
                        >
                          {currentMemory.title}
                        </h3>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => setEditingMemory(currentMemory)}
                            className="p-1.5 text-rose-200/60 hover:text-white transition cursor-pointer"
                            title="Edit"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteMemory(currentMemory.id)}
                            className="p-1.5 text-rose-200/60 hover:text-red-400 transition cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Fully Visible Caption Box */}
                      <div className="p-4 rounded-2xl bg-[#1E132B]/90 border border-rose-300/20 text-xs sm:text-sm text-rose-100/90 font-light italic leading-relaxed whitespace-pre-wrap shadow-inner">
                        "{currentMemory.caption}"
                      </div>

                      {/* Expandable story details if present */}
                      {currentMemory.details && (
                        <p className="text-xs text-rose-200/70 mt-3 leading-relaxed font-light whitespace-pre-wrap">
                          {currentMemory.details}
                        </p>
                      )}
                    </div>

                    {/* Footer Likes */}
                    <div className="pt-2 flex items-center justify-between">
                      <button
                        onClick={(e) => handleLikeMemory(currentMemory.id, e)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500/20 text-[#FF85A2] font-semibold border border-rose-500/30 text-xs hover:bg-rose-500/30 transition active:scale-105 cursor-pointer"
                      >
                        <Heart className="w-4 h-4 fill-[#FF85A2]" />
                        <span>{currentMemory.likesCount} Hearts</span>
                      </button>

                      <span className="text-[11px] text-rose-200/50">
                        {currentIndex + 1} / {memories.length}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Navigation Arrow Buttons */}
              <button
                onClick={handlePrevSlide}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-rose-500/40 border border-white/20 text-white flex items-center justify-center shadow-2xl transition backdrop-blur-md cursor-pointer z-20"
                title="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNextSlide}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-rose-500/40 border border-white/20 text-white flex items-center justify-center shadow-2xl transition backdrop-blur-md cursor-pointer z-20"
                title="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Pagination Thumbnails / Dots Below Carousel */}
            <div className="flex items-center justify-center gap-2 mt-6 flex-wrap max-w-xl">
              {memories.map((m, idx) => (
                <button
                  key={m.id}
                  onClick={() => handleSelectSlide(idx)}
                  className={`relative rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-10 h-10 ring-2 ring-[#FF85A2] scale-110 shadow-lg'
                      : 'w-7 h-7 opacity-50 hover:opacity-100'
                  }`}
                >
                  <img src={m.imageUrl} alt={m.title} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ================= VIEW MODE 2: CHAT FEED ================= */}
        {viewMode === 'feed' && (
          <div className="space-y-4">
            {memories.map((item) => (
              <div
                key={item.id}
                className="p-5 rounded-3xl bg-[#160D22] border border-rose-300/20 shadow-lg flex flex-col md:flex-row gap-5 items-start"
              >
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    onClick={() => setFullscreenImage(item.imageUrl)}
                    className="w-full md:w-48 aspect-video object-cover rounded-2xl cursor-pointer hover:opacity-90 transition"
                  />
                )}
                <div className="flex-1 text-left space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-lg text-[#FFDCE8]">{item.title}</h3>
                    <span className="text-[10px] text-rose-200/50 font-mono">{item.date}</span>
                  </div>
                  <p className="text-xs text-rose-100/90 italic">"{item.caption}"</p>
                  {item.details && <p className="text-xs text-rose-200/60">{item.details}</p>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox Zoom Modal */}
        <AnimatePresence>
          {fullscreenImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFullscreenImage(null)}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
            >
              <button
                onClick={() => setFullscreenImage(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <motion.img
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                src={fullscreenImage}
                alt="Memory Fullscreen"
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl border border-white/20"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add / Edit Memory Modal */}
        <AnimatePresence>
          {editingMemory && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#1A1224] text-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-rose-300/30 my-8"
              >
                <h3 className="font-serif text-2xl text-[#FFDCE8] mb-4">
                  {isAddingNew ? 'Add A New Memory' : 'Edit Memory'}
                </h3>

                <div className="space-y-4 text-left font-sans text-xs">
                  <div>
                    <label className="font-semibold text-rose-200 block mb-1">Title</label>
                    <input
                      type="text"
                      value={editingMemory.title}
                      onChange={(e) => setEditingMemory({ ...editingMemory, title: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs rounded-xl bg-black/40 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-rose-200 block mb-1">Date Tag</label>
                    <input
                      type="text"
                      value={editingMemory.date}
                      onChange={(e) => setEditingMemory({ ...editingMemory, date: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs rounded-xl bg-black/40 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-rose-200 block mb-1">Message / Caption Text</label>
                    <textarea
                      rows={3}
                      value={editingMemory.caption}
                      onChange={(e) => setEditingMemory({ ...editingMemory, caption: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs rounded-xl bg-black/40 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-rose-200 block mb-1">Story Details</label>
                    <textarea
                      rows={3}
                      value={editingMemory.details}
                      onChange={(e) => setEditingMemory({ ...editingMemory, details: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs rounded-xl bg-black/40 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-rose-200 block mb-1">Image Source</label>
                    <div className="flex flex-col gap-2">
                      <input
                        type="text"
                        placeholder="Image URL..."
                        value={editingMemory.imageUrl}
                        onChange={(e) => setEditingMemory({ ...editingMemory, imageUrl: e.target.value })}
                        className="w-full px-3.5 py-2 text-xs rounded-xl bg-black/40 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-[#FF85A2]"
                      />
                      <label className="py-2 px-3 rounded-xl bg-white/5 border border-dashed border-white/20 text-xs text-rose-200 text-center cursor-pointer hover:bg-white/10 flex items-center justify-center gap-2">
                        <Camera className="w-4 h-4 text-[#FF85A2]" />
                        <span>Upload Photo / Screenshot</span>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 mt-6">
                  <button
                    onClick={() => setEditingMemory(null)}
                    className="px-4 py-2 text-xs text-rose-200/60 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveMemory(editingMemory)}
                    className="px-5 py-2.5 rounded-xl bg-[#FF85A2] text-white text-xs font-bold hover:brightness-110 transition shadow-md"
                  >
                    Save Memory
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
