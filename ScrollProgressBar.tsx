import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Feather, Edit3, Heart, Sparkles, ChevronDown } from 'lucide-react';
import { TulipDivider, TulipIcon } from './TulipIcon';

interface LetterSectionProps {
  letterText: string;
  herName: string;
  hisName: string;
  onSaveLetter: (newText: string) => void;
  onScrollToJourney: () => void;
}

export const LetterSection: React.FC<LetterSectionProps> = ({
  letterText,
  herName,
  hisName,
  onSaveLetter,
  onScrollToJourney,
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(letterText);

  // Typewriter effect
  useEffect(() => {
    setDisplayedText('');
    setIsTyping(true);
    let index = 0;
    const speed = 25; // ms per char

    const timer = setInterval(() => {
      if (index < letterText.length) {
        setDisplayedText(letterText.slice(0, index + 1));
        index++;
      } else {
        setIsTyping(false);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [letterText]);

  const handleSave = () => {
    onSaveLetter(editedText);
    setIsEditing(false);
  };

  return (
    <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Soft background ambient gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9F5] via-[#FFDCE8]/20 to-[#FFF9F5] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        
        {/* Section Badge */}
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#B76E79] tracking-widest uppercase bg-white px-4 py-1.5 rounded-full border border-[#FFDCE8] shadow-xs">
            <Feather className="w-3.5 h-3.5 text-[#B76E79]" />
            A Handwritten Note
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-5xl text-[#1F2421] mt-3 font-normal">
            For My Dearest {herName}
          </h2>
          <TulipDivider className="my-6" />
        </div>

        {/* Luxury Unfolding Paper Container */}
        <motion.div
          initial={{ rotateX: 30, opacity: 0, y: 40 }}
          whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative bg-[#FFFDF9] rounded-3xl p-8 sm:p-12 shadow-[0_20px_50px_rgba(197,133,143,0.18)] border border-[#F2E3D5] text-[#2C221E] font-serif leading-relaxed"
          style={{
            backgroundImage: `radial-gradient(#E8D5C4 0.75px, transparent 0.75px)`,
            backgroundSize: '24px 24px',
          }}
        >
          {/* Paper Wax Seal / Tulip Crest */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-gradient-to-br from-[#B76E79] to-[#8C4350] border-2 border-[#FFDCE8] shadow-lg flex items-center justify-center text-white">
            <TulipIcon className="w-8 h-8 text-[#FFDCE8]" />
          </div>

          {/* Edit Button */}
          <button
            onClick={() => setIsEditing(true)}
            className="absolute top-6 right-6 p-2 rounded-full bg-[#FFDCE8]/40 hover:bg-[#FFDCE8] text-[#B76E79] transition cursor-pointer"
            title="Edit Letter Content"
          >
            <Edit3 className="w-4 h-4" />
          </button>

          {/* Unfolding Paper Crease Lines */}
          <div className="absolute inset-x-0 top-1/3 h-[1px] bg-[#E8D5C4]/40 pointer-events-none" />
          <div className="absolute inset-x-0 top-2/3 h-[1px] bg-[#E8D5C4]/40 pointer-events-none" />

          {/* Typewriter Letter Content */}
          <div className="min-h-[220px] pt-4 whitespace-pre-wrap text-base sm:text-lg font-light tracking-wide text-[#2C221E]">
            {displayedText}
            {isTyping && (
              <span className="inline-block w-2 h-5 ml-1 bg-[#B76E79] animate-pulse" />
            )}
          </div>

          {/* Ink Writing Effect End Flourish */}
          <div className="mt-8 pt-6 border-t border-[#F2E3D5] flex items-center justify-between text-xs text-[#B76E79] italic font-sans">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Written with timeless affection
            </span>
            <span className="font-handwriting text-2xl text-[#B76E79] not-italic">
              — {hisName}
            </span>
          </div>
        </motion.div>

        {/* Scroll Callout Message from Prompt */}
        <div className="mt-12 text-center">
          <p className="font-serif-heading text-lg sm:text-xl text-[#B76E79] italic tracking-wide mb-3">
            Scroll... because this is where our story truly begins.
          </p>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-block cursor-pointer text-[#B76E79]"
            onClick={onScrollToJourney}
          >
            <ChevronDown className="w-6 h-6 mx-auto" />
          </motion.div>
        </div>

        {/* Letter Editor Modal */}
        <AnimatePresence>
          {isEditing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-[#FFFDF9] rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-[#FFDCE8]"
              >
                <h3 className="font-serif-heading text-xl text-[#1F2421] mb-2 flex items-center gap-2">
                  <Feather className="w-5 h-5 text-[#B76E79]" />
                  Personalize Your Birthday Letter
                </h3>
                <p className="text-xs text-gray-500 mb-4 font-sans">
                  Paste your own heartfelt letter for Anni.
                </p>

                <textarea
                  rows={10}
                  value={editedText}
                  onChange={(e) => setEditedText(e.target.value)}
                  className="w-full p-4 text-sm font-serif rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#B76E79] leading-relaxed"
                />

                <div className="flex items-center justify-end gap-3 mt-4 font-sans">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-xs text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-5 py-2.5 rounded-xl bg-[#B76E79] text-white text-xs font-medium hover:bg-[#9E5762] transition shadow-xs flex items-center gap-1.5"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    Save Letter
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
