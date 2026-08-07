import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { initialAppData } from '../data/defaultData';
import { Heart, CheckCircle2, Circle, Plus, Edit2, Trash2, Sparkles, Camera } from 'lucide-react';
import { BucketListItem } from '../types';
import { compressImageFile } from '../utils/imageCompressor';
import { TulipDivider, TulipIcon } from './TulipIcon';
import { romanticAudio } from '../utils/audio';

interface BucketListSectionProps {
  items: BucketListItem[];
  onUpdateItems: (updated: BucketListItem[]) => void;
}

export const BucketListSection: React.FC<BucketListSectionProps> = ({
  items,
  onUpdateItems,
}) => {
  const [editingItem, setEditingItem] = useState<BucketListItem | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  const handleToggleStatus = (id: string) => {
    romanticAudio.playSoftChime();
    const updated = items.map((item) => {
      if (item.id === id) {
        const newStatus = item.status === 'completed' ? 'wishlist' : 'completed';
        return {
          ...item,
          status: newStatus as 'wishlist' | 'completed',
          dateCompleted: newStatus === 'completed' ? 'Completed with Love ❤️' : undefined,
        };
      }
      return item;
    });
    onUpdateItems(updated);
  };

  const handleSaveItem = (itemToSave: BucketListItem) => {
    let updated: BucketListItem[];
    if (items.some((i) => i.id === itemToSave.id)) {
      updated = items.map((i) => (i.id === itemToSave.id ? itemToSave : i));
    } else {
      updated = [...items, itemToSave];
    }
    onUpdateItems(updated);
    setEditingItem(null);
    setIsAddingNew(false);
  };

  const handleDeleteItem = (id: string) => {
    const updated = items.filter((i) => i.id !== id);
    onUpdateItems(updated);
  };

  return (
    <section id="bucketlist-section" className="py-24 px-4 sm:px-6 relative bg-gradient-to-b from-[#FFF9F5] via-[#FFDCE8]/20 to-[#FFF9F5]">
      <div className="max-w-6xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="editorial-badge">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            OUR FUTURE WISHES
          </span>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#2D2D2D] mt-3 font-normal" style={{ fontFamily: "'Georgia', serif" }}>
            Things I Can't Wait To Do With You
          </h2>
          <p className="text-sm sm:text-base text-[#2D2D2D]/70 mt-2 font-light max-w-lg mx-auto">
            A small list of infinite promises waiting to come true.
          </p>
          <TulipDivider className="my-8" />
        </div>

        {/* Add Wish Button */}
        <div className="flex justify-end mb-8">
          <button
            onClick={() => {
              setIsAddingNew(true);
              setEditingItem({
                id: `bucket-${Date.now()}`,
                title: 'Stargazing On Top Of A Mountain',
                subtitle: 'Looking at shooting stars together while wrapped in a warm blanket.',
                imageUrl: initialAppData.memories[0]?.imageUrl || initialAppData.herProfileImage,
                status: 'wishlist',
              });
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#FFDCE8] text-xs font-medium text-[#B76E79] hover:bg-[#FFDCE8]/40 shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Future Dream</span>
          </button>
        </div>

        {/* Grid of Wish Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const isCompleted = item.status === 'completed';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className={`glass-card rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between group hover:shadow-2xl ${
                  isCompleted
                    ? 'border-[#B76E79] bg-white/90 shadow-md ring-1 ring-[#FFDCE8]'
                    : 'border-[#FFDCE8] hover:border-[#C5858F]'
                }`}
              >
                {/* Image header */}
                <div className="relative aspect-video overflow-hidden bg-gray-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Status badge */}
                  <button
                    onClick={() => handleToggleStatus(item.id)}
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md flex items-center gap-1.5 border transition cursor-pointer ${
                      isCompleted
                        ? 'bg-[#B76E79] text-white border-white/40'
                        : 'bg-white/80 text-[#1F2421] border-white/60 hover:bg-white'
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 fill-white text-[#B76E79]" />
                        <span>Done</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5 text-gray-400" />
                        <span>Wishlist</span>
                      </>
                    )}
                  </button>

                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-[#FFDCE8] block mb-0.5">
                      Wish #{idx + 1}
                    </span>
                    <h3 className="font-serif-heading text-lg sm:text-xl font-medium leading-snug drop-shadow-xs">
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-xs sm:text-sm text-[#1F2421]/80 font-light leading-relaxed mb-4">
                    {item.subtitle}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-[#FFDCE8]/60 text-xs text-gray-400">
                    <span className="italic">
                      {isCompleted ? '❤️ Completed memory' : '🌷 Soon in our future'}
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setEditingItem(item);
                          setIsAddingNew(false);
                        }}
                        className="p-1 hover:text-[#B76E79] transition"
                        title="Edit Wish"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteItem(item.id)}
                        className="p-1 hover:text-red-500 transition"
                        title="Delete Wish"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Edit / Add Modal */}
        <AnimatePresence>
          {editingItem && (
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
                  {isAddingNew ? 'Add A Future Wish' : 'Edit Wish Details'}
                </h3>

                <div className="space-y-3 font-sans">
                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Wish Title
                    </label>
                    <input
                      type="text"
                      value={editingItem.title}
                      onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Description / Subtitle
                    </label>
                    <textarea
                      rows={3}
                      value={editingItem.subtitle}
                      onChange={(e) => setEditingItem({ ...editingItem, subtitle: e.target.value })}
                      className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-gray-700 block mb-1">
                      Image URL or Upload
                    </label>
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={editingItem.imageUrl}
                        onChange={(e) => setEditingItem({ ...editingItem, imageUrl: e.target.value })}
                        className="flex-1 px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                      />
                      <label className="px-3 py-2 rounded-xl bg-[#FFDCE8]/60 text-[#B76E79] hover:bg-[#FFDCE8] text-xs font-medium cursor-pointer flex items-center gap-1 transition">
                        <Camera className="w-3.5 h-3.5" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              try {
                                const compressed = await compressImageFile(file, 800, 800, 0.65);
                                setEditingItem({ ...editingItem, imageUrl: compressed });
                              } catch (err) {
                                console.error('Failed to compress image:', err);
                              }
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 mt-6">
                  <button
                    onClick={() => setEditingItem(null)}
                    className="px-4 py-2 text-xs text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveItem(editingItem)}
                    className="px-5 py-2.5 rounded-xl bg-[#B76E79] text-white text-xs font-medium hover:bg-[#9E5762] transition shadow-xs"
                  >
                    Save Wish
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
