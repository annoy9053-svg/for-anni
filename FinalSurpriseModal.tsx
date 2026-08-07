import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, RotateCcw, Save, X, Edit3, Camera, Upload, Copy, Check } from 'lucide-react';
import { AppData } from '../types';
import { compressImageFile } from '../utils/imageCompressor';

interface EditControlsProps {
  data: AppData;
  onSaveData: (updated: AppData) => void;
  onResetData: () => void;
}

export const EditControls: React.FC<EditControlsProps> = ({
  data,
  onSaveData,
  onResetData,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<AppData>(data);
  const [copied, setCopied] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    setFormData(data);
  }, [data, isOpen]);

  const handleSave = async () => {
    onSaveData(formData);
    try {
      await fetch('/api/save-default-data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      console.warn('Workspace code save error:', err);
    }
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      setIsOpen(false);
    }, 800);
  };

  const handleReset = () => {
    if (window.confirm('Reset all website data to initial defaults?')) {
      onResetData();
      setIsOpen(false);
    }
  };

  const handleProfileImageUpload = async (
    field: 'herProfileImage' | 'hisProfileImage',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImageFile(file, 800, 800, 0.65);
        setFormData((prev) => ({ ...prev, [field]: compressed }));
      } catch (err) {
        console.error('Failed to compress image:', err);
      }
    }
  };

  const handleCopyConfig = () => {
    const jsonStr = JSON.stringify(formData, null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Floating Control Button in Bottom Right */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(true)}
          className="p-3.5 rounded-full bg-white/90 border border-[#FFDCE8] shadow-xl backdrop-blur-md text-[#B76E79] hover:bg-[#FFDCE8]/50 transition transform active:scale-95 cursor-pointer flex items-center gap-2 text-xs font-semibold"
        >
          <Settings className="w-4 h-4 animate-spin-slow" />
          <span className="hidden sm:inline">Customize Site & Images</span>
        </button>
      </div>

      {/* Control Drawer / Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-[#FFDCE8] max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4 border-b pb-3">
                <div className="flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-[#B76E79]" />
                  <h3 className="font-serif-heading text-xl text-[#1F2421]">
                    Customize Content & Images
                  </h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-5 text-left font-sans text-xs">
                {/* Her Info */}
                <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#FFDCE8]">
                  <p className="font-semibold text-[#B76E79] mb-2 uppercase tracking-wide text-[10px]">
                    Birthday Girl Info & Portrait
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        Her Name
                      </label>
                      <input
                        type="text"
                        value={formData.herName}
                        onChange={(e) => setFormData({ ...formData, herName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79] bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        Her Portrait Photo
                      </label>
                      <div className="flex items-center gap-2">
                        {formData.herProfileImage && (
                          <img
                            src={formData.herProfileImage}
                            alt="Her"
                            className="w-8 h-8 rounded-full object-cover border border-[#FFDCE8]"
                          />
                        )}
                        <label className="flex-1 px-3 py-1.5 rounded-xl bg-[#FFDCE8]/60 text-[#B76E79] hover:bg-[#FFDCE8] text-xs font-medium cursor-pointer flex items-center justify-center gap-1 transition">
                          <Camera className="w-3.5 h-3.5" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleProfileImageUpload('herProfileImage', e)}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* His Info */}
                <div className="p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#FFDCE8]">
                  <p className="font-semibold text-[#B76E79] mb-2 uppercase tracking-wide text-[10px]">
                    Your Info & Photo
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        His Name
                      </label>
                      <input
                        type="text"
                        value={formData.hisName}
                        onChange={(e) => setFormData({ ...formData, hisName: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79] bg-white"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-gray-700 block mb-1">
                        His Photo
                      </label>
                      <div className="flex items-center gap-2">
                        {formData.hisProfileImage && (
                          <img
                            src={formData.hisProfileImage}
                            alt="His"
                            className="w-8 h-8 rounded-full object-cover border border-[#FFDCE8]"
                          />
                        )}
                        <label className="flex-1 px-3 py-1.5 rounded-xl bg-[#FFDCE8]/60 text-[#B76E79] hover:bg-[#FFDCE8] text-xs font-medium cursor-pointer flex items-center justify-center gap-1 transition">
                          <Camera className="w-3.5 h-3.5" />
                          <span>Upload Photo</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => handleProfileImageUpload('hisProfileImage', e)}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Subtitle Text */}
                <div>
                  <label className="font-semibold text-gray-700 block mb-1">
                    Hero Subtitle Greeting
                  </label>
                  <textarea
                    rows={2}
                    value={formData.heroSubtitle}
                    onChange={(e) => setFormData({ ...formData, heroSubtitle: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#B76E79]"
                  />
                </div>

                {/* Memories Image Quick Manager */}
                {formData.memories && formData.memories.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200">
                    <p className="font-semibold text-gray-700 mb-2 uppercase tracking-wide text-[10px]">
                      Memory Photos ({formData.memories.length})
                    </p>
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {formData.memories.map((mem, idx) => (
                        <div key={mem.id || idx} className="flex items-center gap-2 bg-white p-2 rounded-xl border border-gray-100">
                          <img
                            src={mem.imageUrl}
                            alt={mem.title}
                            className="w-8 h-8 rounded-lg object-cover border"
                          />
                          <span className="flex-1 font-medium text-gray-800 truncate">{mem.title}</span>
                          <label className="px-2.5 py-1 rounded-lg bg-[#FFDCE8]/60 text-[#B76E79] hover:bg-[#FFDCE8] text-[10px] font-medium cursor-pointer flex items-center gap-1 transition">
                            <Upload className="w-3 h-3" />
                            <span>Replace</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  try {
                                    const compressed = await compressImageFile(file, 800, 800, 0.65);
                                    const updatedMemories = [...formData.memories];
                                    updatedMemories[idx] = { ...updatedMemories[idx], imageUrl: compressed };
                                    setFormData({ ...formData, memories: updatedMemories });
                                  } catch (err) {
                                    console.error('Failed to compress image:', err);
                                  }
                                }
                              }}
                            />
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleReset}
                    className="px-2.5 py-1.5 rounded-xl text-[11px] text-red-500 hover:bg-red-50 flex items-center gap-1 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>

                  <button
                    onClick={handleCopyConfig}
                    className="px-2.5 py-1.5 rounded-xl text-[11px] text-gray-600 hover:bg-gray-100 flex items-center gap-1 transition"
                    title="Copy full JSON configuration to clipboard"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied JSON!' : 'Copy JSON'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="px-3.5 py-2 text-xs text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-5 py-2.5 rounded-xl bg-[#B76E79] text-white text-xs font-medium hover:bg-[#9E5762] transition shadow-xs flex items-center gap-1.5"
                  >
                    {saveSuccess ? (
                      <Check className="w-3.5 h-3.5 text-white animate-bounce" />
                    ) : (
                      <Save className="w-3.5 h-3.5" />
                    )}
                    <span>{saveSuccess ? 'Saved!' : 'Save All Changes'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
