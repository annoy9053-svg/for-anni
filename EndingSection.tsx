import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, Edit2, Heart, Sparkles } from 'lucide-react';
import { TulipDivider, TulipIcon } from './TulipIcon';

interface CountdownSectionProps {
  targetDateStr: string;
  onSaveTargetDate: (newDate: string) => void;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  targetDateStr,
  onSaveTargetDate,
}) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isEditing, setIsEditing] = useState(false);
  const [inputDate, setInputDate] = useState(targetDateStr.slice(0, 10));

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(targetDateStr).getTime();
      const now = new Date().getTime();
      const diff = target - now;

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDateStr]);

  const handleSave = () => {
    if (inputDate) {
      onSaveTargetDate(`${inputDate}T00:00:00`);
    }
    setIsEditing(false);
  };

  return (
    <section className="py-24 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Badge */}
        <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#B76E79] tracking-widest uppercase bg-white px-4 py-1.5 rounded-full border border-[#FFDCE8] shadow-xs">
          <Clock className="w-3.5 h-3.5 text-[#B76E79]" />
          Counting Down The Seconds
        </span>

        <div className="flex items-center justify-center gap-2 mt-3">
          <h2 className="font-serif-heading text-3xl sm:text-5xl text-[#1F2421] font-normal">
            Countdown Until We Meet ❤️
          </h2>
          <button
            onClick={() => setIsEditing(true)}
            className="p-1.5 rounded-full bg-[#FFDCE8]/50 hover:bg-[#FFDCE8] text-[#B76E79] transition cursor-pointer"
            title="Change Reunion Target Date"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-gray-500 mt-2 font-light max-w-md mx-auto">
          Every tick brings us one second closer to our first long hug.
        </p>

        <TulipDivider className="my-8" />

        {/* Live Countdown Timer Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl mx-auto my-8">
          {[
            { label: 'Days', value: timeLeft.days },
            { label: 'Hours', value: timeLeft.hours },
            { label: 'Minutes', value: timeLeft.minutes },
            { label: 'Seconds', value: timeLeft.seconds },
          ].map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-5 border border-[#FFDCE8] shadow-lg flex flex-col items-center justify-center relative group"
            >
              <span className="font-serif-heading text-4xl sm:text-5xl text-[#1F2421] font-normal tracking-tight rose-gold-gradient-text">
                {String(item.value).padStart(2, '0')}
              </span>
              <span className="text-xs font-medium text-[#B76E79] uppercase tracking-wider mt-1 font-sans">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Date Target Banner */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 border border-[#FFDCE8] text-xs text-[#1F2421]/80 shadow-xs">
          <Calendar className="w-4 h-4 text-[#B76E79]" />
          <span>Target Date: {new Date(targetDateStr).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>

        {/* Edit Date Modal */}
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
                className="bg-white rounded-3xl p-6 sm:p-8 max-w-xs w-full shadow-2xl border border-[#FFDCE8]"
              >
                <h3 className="font-serif-heading text-xl text-[#1F2421] mb-4">
                  Set Reunion Date
                </h3>
                <input
                  type="date"
                  value={inputDate}
                  onChange={(e) => setInputDate(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#B76E79] mb-6 font-sans"
                />
                <div className="flex items-center justify-end gap-3 font-sans">
                  <button
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 text-xs text-gray-500 hover:text-gray-700"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-5 py-2.5 rounded-xl bg-[#B76E79] text-white text-xs font-medium hover:bg-[#9E5762] transition shadow-xs"
                  >
                    Save Date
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
