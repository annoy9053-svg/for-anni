import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { TulipIcon } from './TulipIcon';

export const ScrollProgressBar: React.FC = () => {
  const [scrollPercentage, setScrollPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const fullHeight = document.documentElement.scrollHeight - windowHeight;
      if (fullHeight > 0) {
        const scrolled = (window.scrollY / fullHeight) * 100;
        setScrollPercentage(Math.min(100, Math.max(0, scrolled)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
      {/* Top linear progress bar */}
      <div className="h-1 w-full bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#FF85A2] via-[#C5858F] to-[#D4AF37] transition-all duration-150 ease-out shadow-[0_0_10px_rgba(255,133,162,0.5)]"
          style={{ width: `${scrollPercentage}%` }}
        />
      </div>

      {/* Floating Heart / Tulip Badge on scroll */}
      <div 
        className="absolute top-2 transition-all duration-150 ease-out hidden sm:block"
        style={{ left: `calc(${Math.min(96, Math.max(2, scrollPercentage))}% - 16px)` }}
      >
        <div className="p-1 rounded-full bg-white/80 border border-[#FFDCE8] shadow-md backdrop-blur-md flex items-center justify-center">
          {scrollPercentage > 50 ? (
            <TulipIcon className="w-4 h-4 text-[#B76E79]" />
          ) : (
            <Heart className="w-3.5 h-3.5 text-[#FF85A2] fill-[#FF85A2]" />
          )}
        </div>
      </div>
    </div>
  );
};
