import React from 'react';
import { motion } from 'motion/react';
import { TulipIcon } from './TulipIcon';

export const EndingSection: React.FC = () => {
  return (
    <footer className="relative py-32 px-4 sm:px-6 bg-[#0D0B14] text-[#FFF9F5] overflow-hidden text-center select-none">
      {/* Night Sky Radial Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#2A1526] via-[#0D0B14] to-[#050408] pointer-events-none" />

      {/* Shooting Star Animation across the top */}
      <div className="absolute top-12 left-1/4 w-32 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-80 animate-[ping_4s_linear_infinite] transform -rotate-12 pointer-events-none" />
      <div className="absolute top-24 right-1/3 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#FFDCE8] to-transparent opacity-70 animate-[ping_6s_linear_infinite] transform -rotate-12 pointer-events-none" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
        
        {/* Blooming Tulips at bottom center */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <TulipIcon className="w-8 h-8 text-[#FF85A2] animate-float" />
          <TulipIcon className="w-12 h-12 text-[#FFDCE8] animate-float" style={{ animationDelay: '0.8s' }} />
          <TulipIcon className="w-8 h-8 text-[#FF85A2] animate-float" style={{ animationDelay: '1.5s' }} />
        </div>

        {/* Display Text from Prompt */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-serif-heading text-2xl sm:text-4xl font-light text-[#FFDCE8] leading-relaxed mb-6"
        >
          "This is not the end. <br />
          <span className="italic rose-gold-gradient-text font-normal">
            It's only the beginning of our forever."
          </span>
        </motion.p>

        <div className="text-3xl sm:text-4xl text-[#FF85A2] animate-pulse">
          ❤️♾️
        </div>

        <p className="text-xs text-white/30 font-sans tracking-widest uppercase mt-12">
          Handcrafted with endless love for Anni • 2026
        </p>
      </div>
    </footer>
  );
};
