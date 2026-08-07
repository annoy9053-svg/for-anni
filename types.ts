import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Plus, Edit2, Trash2, RotateCw } from 'lucide-react';
import { ReasonItem } from '../types';
import { TulipDivider, TulipIcon, TulipPetal } from './TulipIcon';
import { romanticAudio } from '../utils/audio';

interface ReasonsSectionProps {
  reasons: ReasonItem[];
  onUpdateReasons: (updated: ReasonItem[]) => void;
}

export const ReasonsSection: React.FC<ReasonsSectionProps> = ({
  reasons,
  onUpdateReasons,
}) => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [editingReason, setEditingReason] = useState<ReasonItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  const handleToggleFlip = (id: string) => {
    romanticAudio.playSoftChime();
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSaveReason = (reasonToSave: ReasonItem) => {
    let updated: ReasonItem[];
    if (reasons.some((r) => r.id === reasonToSave.id)) {
      updated = reasons.map((r) => (r.id === reasonToSave.id ? reasonToSave : r));
    } else {
      updated = [...reasons, reasonToSave];
    }
    onUpdateReasons(updated);
    setEditingReason(null);
    setIsAddingNew(false);
  };

  const handleDeleteReason = (id: string) => {
    const updated = reasons.filter((r) => r.id !== id);
    onUpdateReasons(updated);
  };

  return (
    <section className="py-24 px-4 sm:px-6 relative bg-gradient-to-b from-[#FFF9F5] via-[#FFDCE8]/30 to-[#FFF9F5]">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="editorial-badge">
            <Heart className="w-3.5 h-3.5 fill-[#FF85A2] text-[#FF85A2]" />
            {reasons.length} REASONS & COUNTING
          </span>
          <h2 className="font-serif-heading text-4xl sm:text-6xl text-[#1F2421] mt-3 font-normal">
            Reasons I Love You
          </h2>
          <p className="text-sm sm:text-base text-[#1F2421]/70 mt-2 font-light max-w-lg mx-auto">
            Tap any card to uncover why my heart chose you.
          </p>
          <TulipDivider className="my-8" />
        </div>

        {/* Add Reason Action */}
        <div className="flex justify-end mb-8">
          <button
            onClick={() => {
              setIsAddingNew(true);
              setEditingReason({
                id: `reason-${Date.now()}`,
                number: reasons.length + 1,
                title: 'Your Sweet Little Smile',
                description: 'Write a sweet, thoughtful reason why you love Anni here...',
              });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#FFDCE8] text-xs font-medium text-[#B76E79] hover:bg-[#FFDCE8]/40 shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Love Reason</span>
          </button>
        </div>

        {/* Flip Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, idx) => {
            const isFlipped = !!flippedIds[item.id];

            return (
              <div
                key={item.id}
                className="h-64 perspective-1000 cursor-pointer group"
                onClick={() => handleToggleFlip(item.id)}
              >
                <motion.div
                  className="relative w-full h-full duration-700 transform-style-3d transition-transform"
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* FRONT SIDE */}
                  <div className="absolute inset-0 backface-hidden glass-card rounded-3xl p-6 border border-[#FFDCE8] flex flex-col justify-between shadow-lg hover:shadow-2xl transition-shadow bg-white/70">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-full bg-[#FFDCE8]/60 text-[#B76E79] font-serif-heading font-semibold text-lg flex items-center justify-center border border-[#FFDCE8]">
                        #{item.number || idx + 1}
                      </span>
                      <TulipPetal className="w-5 h-5 text-[#FF85A2]" />
                    </div>

                    <div className="my-auto text-center px-2">
                      <h3 className="font-serif-heading text-2xl text-[#1F2421] font-medium leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#B76E79] mt-3 flex items-center justify-center gap-1">
                        <span>Tap to reveal note</span>
                        <RotateCw className="w-3 h-3 animate-spin-slow" />
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>Reason {idx + 1} of {reasons.length}</span>
                      <div
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingReason(item);
                          setIsAddingNew(false);
                        }}
                        className="p-1 hover:text-[#B76E79] transition"
                        title="Edit Reason"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-[#FFDCE8]/90 via-white to-[#FFF9F5] rounded-3xl p-6 border border-[#C5858F]/40 flex flex-col justify-between shadow-2xl">
                    <div className="flex items-center justify-between">
                      <TulipIcon className="w-5 h-5 text-[#B76E79]" />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteReason(item.id);
                        }}
                        className="text-gray-400 hover:text-red-500 transition"
                        title="Delete Reason"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="my-auto text-center px-2">
                      <p className="text-sm sm:text-base text-[#1F2421] font-serif italic leading-relaxed">
                        "{item.description}"
                      </p>
                    </div>

                    <div className="flex items-center justify-center gap-1 text-xs text-[#B76E79]">
                      <Heart className="w-3.5 h-3.5 fill-[#FF85A2] text-[#FF85A2]" />
                      <span className="font-medium">Forever Yours</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Edit / Add Modal */}
        <AnimatePresence>
          {editingReason && (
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
                className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-[#FFDCE8]"
              >
                <h3 className="font-serif-heading text-xl text-[#1F2421] mb-4">
                  {isAddingNew ? 'Add A New Love Reason' : 'Edit Love Reason'}
                </h3>

                <div className="space-y-3 font-sans">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Front Card Title
                    </label>
                    <input
                      type="text"
                      value={editingReason.title}
                      onChange={(e) => setEditingReason({ ...editingReason, title: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Back Card Reason Note
                    </label>
                    <textarea
                      rows={4}
                      value={editingReason.description}
                      onChange={(e) => setEditingReason({ ...editingReason, description: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 mt-6">
                  <button
                    onClick={() => setEditingReason(null)}
                    className="px-4 py-2 text-xs text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveReason(editingReason)}
                    className="px-5 py-2.5 rounded-xl bg-[#B76E79] text-white text-xs font-medium hover:bg-[#9E5762] transition shadow-xs"
                  >
                    Save Reason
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
