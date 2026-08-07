import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Compass, Sparkles, X, Mountain, Cloud } from 'lucide-react';
import { TulipIcon, TulipDivider } from './TulipIcon';
import { romanticAudio } from '../utils/audio';

export const DistanceMapSection: React.FC = () => {
  const [activeCityPopup, setActiveCityPopup] = useState<'delhi' | 'dehradun' | null>(null);

  const handleCityClick = (city: 'delhi' | 'dehradun') => {
    romanticAudio.playSoftChime();
    setActiveCityPopup(city);
  };

  return (
    <section id="distance-section" className="py-24 px-4 sm:px-6 relative overflow-hidden bg-[#FFF9F5]">
      {/* Soft Ambient Background Lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#FFDCE8]/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#FFE4E1]/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="editorial-badge">
            <Compass className="w-3.5 h-3.5 text-[#B76E79]" />
            250+ KILOMETERS OF LOVE
          </span>
          <h2
            className="font-serif text-4xl sm:text-6xl text-[#2D2D2D] mt-3 font-normal"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Our Distance Map
          </h2>
          <p className="text-sm sm:text-base text-[#2D2D2D]/70 mt-2 font-light max-w-lg mx-auto">
            Distance is just a number when two souls are connected by destiny.
          </p>
          <TulipDivider className="my-8" />
        </div>

        {/* Custom Illustrated Luxury Watercolor Northern India Map */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="glass-card rounded-3xl p-6 sm:p-10 border border-[#FFDCE8] shadow-2xl relative mb-16 overflow-hidden bg-white/80"
        >
          {/* Header instructions */}
          <div className="flex items-center justify-between mb-6 text-xs text-[#B76E79]">
            <span className="font-semibold flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              Illustrated Northern India Heart Trail
            </span>
            <span className="italic">Tap markers to reveal secrets</span>
          </div>

          {/* Canvas map container with soft clouds and topographical background */}
          <div className="relative w-full aspect-[4/3] max-h-[550px] flex items-center justify-center bg-gradient-to-b from-[#FAF3F0] via-[#FFF8F5] to-[#FDF0ED] rounded-2xl border border-[#FFDCE8] p-2 sm:p-4 overflow-hidden shadow-inner">
            
            {/* Animated Soft Clouds Background */}
            <div className="absolute inset-0 pointer-events-none opacity-30 overflow-hidden">
              <motion.div
                animate={{ x: ['-20%', '110%'] }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute top-4 left-0 text-rose-200/60"
              >
                <Cloud className="w-24 h-24 fill-rose-100" />
              </motion.div>
              <motion.div
                animate={{ x: ['-20%', '110%'] }}
                transition={{ duration: 50, repeat: Infinity, ease: 'linear', delay: 20 }}
                className="absolute top-16 left-0 text-rose-200/50"
              >
                <Cloud className="w-32 h-32 fill-rose-100" />
              </motion.div>
            </div>

            {/* SVG Custom Realistic & Premium Northern India Map */}
            <svg
              viewBox="0 0 700 550"
              className="w-full h-full filter drop-shadow-lg relative z-10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Soft Gradient & Pattern Definitions */}
              <defs>
                <linearGradient id="himalayaGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F9A8D4" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#F472B6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#FFF1F2" stopOpacity="0.1" />
                </linearGradient>

                <linearGradient id="ukGrad" x1="0" y1="0" x2="0.8" y2="1">
                  <stop offset="0%" stopColor="#FECDD3" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#FFE4E6" stopOpacity="0.5" />
                </linearGradient>

                <linearGradient id="upGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF1F2" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#FFF5F5" stopOpacity="0.4" />
                </linearGradient>

                <linearGradient id="delhiGlow" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FBBF24" />
                  <stop offset="100%" stopColor="#F43F5E" />
                </linearGradient>

                {/* Trail Glow Filter */}
                <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Grid Lines for Cartographic Elegance */}
              <g stroke="#E5D0D6" strokeWidth="0.5" strokeDasharray="4 8" opacity="0.4">
                <line x1="50" y1="100" x2="650" y2="100" />
                <line x1="50" y1="200" x2="650" y2="200" />
                <line x1="50" y1="300" x2="650" y2="300" />
                <line x1="50" y1="400" x2="650" y2="400" />
                <line x1="150" y1="50" x2="150" y2="500" />
                <line x1="300" y1="50" x2="300" y2="500" />
                <line x1="450" y1="50" x2="450" y2="500" />
                <line x1="600" y1="50" x2="600" y2="500" />
              </g>

              {/* REALISTIC NORTHERN INDIA STATE BOUNDARIES */}
              {/* Outer Northern Region Outline (Jammu, Himachal, Uttarakhand, Punjab, Haryana, Rajasthan, UP, MP, Bihar) */}
              <path
                d="M 160 110 
                   C 190 70, 260 40, 310 45 
                   C 360 50, 420 70, 470 95 
                   C 520 120, 560 150, 590 200 
                   C 610 240, 600 290, 570 330 
                   C 530 380, 470 430, 410 460 
                   C 340 480, 270 470, 210 430 
                   C 160 390, 130 330, 120 270 
                   C 110 210, 130 150, 160 110 Z"
                fill="#FFFDFC"
                stroke="#F4A2B7"
                strokeWidth="1.5"
                opacity="0.9"
              />

              {/* Topographical Himalayan Shade Layer */}
              <path
                d="M 260 50 Q 380 40 480 90 Q 450 160 330 140 Q 270 110 260 50 Z"
                fill="url(#himalayaGrad)"
              />

              {/* UTTARAKHAND STATE (Garhwal Region - Her Land) */}
              <g className="filter drop-shadow-sm">
                <path
                  d="M 330 75 
                     C 370 65, 430 80, 460 115 
                     C 440 160, 400 175, 360 165 
                     C 335 155, 320 120, 330 75 Z"
                  fill="url(#ukGrad)"
                  stroke="#E11D48"
                  strokeWidth="1.8"
                  strokeDasharray="none"
                />
                
                {/* Himalayan Topographical Peaks inside Uttarakhand */}
                <g stroke="#BE123C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
                  {/* Mountain peak 1 */}
                  <path d="M 355 125 L 368 102 L 382 125" />
                  <path d="M 368 102 L 368 125" opacity="0.4" />
                  <path d="M 368 102 L 363 110 L 373 110 Z" fill="#FFFFFF" opacity="0.9" stroke="none" />

                  {/* Mountain peak 2 (Nanda Devi style high peak) */}
                  <path d="M 380 125 L 398 95 L 415 125" />
                  <path d="M 398 95 L 398 125" opacity="0.4" />
                  <path d="M 398 95 L 392 105 L 404 105 Z" fill="#FFFFFF" opacity="0.9" stroke="none" />

                  {/* Mountain peak 3 */}
                  <path d="M 412 130 L 426 110 L 440 130" />
                  <path d="M 426 110 L 421 118 L 431 118 Z" fill="#FFFFFF" opacity="0.9" stroke="none" />
                </g>

                {/* State Label */}
                <text x="375" y="70" fill="#9F1239" fontSize="11" fontFamily="Georgia" fontWeight="bold" textAnchor="middle">
                  Uttarakhand 🏔️
                </text>
                <text x="375" y="82" fill="#E11D48" fontSize="9" fontFamily="Georgia" fontStyle="italic" textAnchor="middle">
                  (Her Garhwali Land)
                </text>
              </g>

              {/* UTTAR PRADESH STATE (My Roots - Chitrakoot) */}
              <g className="filter drop-shadow-sm">
                <path
                  d="M 300 170 
                     C 380 170, 470 165, 540 230 
                     C 520 310, 420 360, 320 310 
                     C 270 280, 280 210, 300 170 Z"
                  fill="url(#upGrad)"
                  stroke="#FB7185"
                  strokeWidth="1.5"
                />
                <text x="430" y="270" fill="#BE123C" fontSize="12" fontFamily="Georgia" fontWeight="bold">
                  Uttar Pradesh
                </text>
                <text x="432" y="284" fill="#E11D48" fontSize="9" fontFamily="Georgia" fontStyle="italic">
                  (My Roots - Chitrakoot)
                </text>
              </g>

              {/* DELHI NCR REGION */}
              <g>
                <path
                  d="M 290 195 C 310 190, 320 205, 305 220 C 295 225, 285 210, 290 195 Z"
                  fill="#FFE4E6"
                  stroke="#F43F5E"
                  strokeWidth="1.5"
                  strokeDasharray="2 2"
                />
                <text x="245" y="238" fill="#E11D48" fontSize="10" fontFamily="Georgia" fontWeight="bold">
                  Delhi NCR
                </text>
              </g>

              {/* SACRED RIVERS (Ganges & Yamuna River Flowing Lines) */}
              <g fill="none" stroke="#60A5FA" opacity="0.6">
                {/* Yamuna River: Uttarakhand -> Delhi -> UP */}
                <path
                  d="M 365 145 C 340 160, 310 180, 302 205 C 310 240, 340 280, 420 320"
                  strokeWidth="1.8"
                  strokeDasharray="none"
                />
                <text x="325" y="195" fill="#3B82F6" fontSize="7" fontFamily="sans-serif" fontStyle="italic">
                  Yamuna River
                </text>

                {/* Ganga River: Devprayag -> Haridwar -> UP */}
                <path
                  d="M 395 130 C 385 155, 380 175, 410 210 C 450 250, 490 280, 530 310"
                  strokeWidth="2"
                />
                <text x="415" y="190" fill="#2563EB" fontSize="7" fontFamily="sans-serif" fontStyle="italic">
                  Ganga River
                </text>
              </g>

              {/* ELEGANT GLOWING BEZIER HEART TRAIL BETWEEN DEHRADUN (375, 142) AND DELHI (302, 205) */}
              <path
                id="heartTrailArc"
                d="M 375 142 C 320 120, 280 160, 302 205"
                fill="none"
                stroke="url(#delhiGlow)"
                strokeWidth="3.5"
                strokeLinecap="round"
                filter="url(#glowEffect)"
                className="animate-pulse"
              />

              {/* Dashed Overlay for Heart Trail */}
              <path
                d="M 375 142 C 320 120, 280 160, 302 205"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />

              {/* Distance Tag on Arc */}
              <g transform="translate(320, 148)">
                <rect x="-35" y="-12" width="70" height="20" rx="10" fill="#FFFFFF" stroke="#F43F5E" strokeWidth="1" />
                <text x="0" y="2" fill="#BE123C" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="Georgia">
                  250+ KM
                </text>
              </g>

              {/* CONTINUOUS TRAVELING HEART & SPARKLES */}
              <g className="pointer-events-none">
                <circle r="14" fill="#F43F5E" fillOpacity="0.35">
                  <animateMotion
                    dur="3.5s"
                    repeatCount="indefinite"
                    rotate="auto"
                    keyPoints="0;1;0"
                    keyTimes="0;0.5;1"
                    calcMode="spline"
                    keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
                  >
                    <mpath href="#heartTrailArc" />
                  </animateMotion>
                </circle>
                <path
                  d="M-5 -3 C-5 -7 -1 -8 0 -4 C1 -8 5 -7 5 -3 C5 2 0 5 0 6 C0 5 -5 2 -5 -3 Z"
                  fill="#E11D48"
                  transform="scale(1.4)"
                >
                  <animateMotion
                    dur="3.5s"
                    repeatCount="indefinite"
                    rotate="auto"
                    keyPoints="0;1;0"
                    keyTimes="0;0.5;1"
                    calcMode="spline"
                    keySplines="0.4 0 0.6 1; 0.4 0 0.6 1"
                  >
                    <mpath href="#heartTrailArc" />
                  </animateMotion>
                </path>
              </g>

              {/* DEHRADUN PIN MARKER (375, 142) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleCityClick('dehradun')}
                transform="translate(375, 142)"
              >
                <circle r="22" fill="#E11D48" fillOpacity="0.25" className="animate-ping" />
                <circle r="10" fill="#E11D48" stroke="#FFF" strokeWidth="3" />
                <circle r="4" fill="#FFF" />
                
                {/* City Card Label */}
                <foreignObject x="-25" y="-45" width="130" height="36">
                  <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md border border-[#F4A2B7] rounded-full px-3 py-1 shadow-lg hover:scale-105 transition-transform">
                    <TulipIcon className="w-4 h-4 text-[#E11D48]" />
                    <div>
                      <span className="text-[11px] font-bold text-[#2D2D2D] block leading-tight">Dehradun</span>
                      <span className="text-[8px] text-[#BE123C] block leading-tight">Her Home 🌷</span>
                    </div>
                  </div>
                </foreignObject>
              </g>

              {/* DELHI PIN MARKER (302, 205) */}
              <g
                className="cursor-pointer group"
                onClick={() => handleCityClick('delhi')}
                transform="translate(302, 205)"
              >
                <circle r="22" fill="#F59E0B" fillOpacity="0.3" className="animate-ping" />
                <circle r="10" fill="#D97706" stroke="#FFF" strokeWidth="3" />
                <circle r="4" fill="#FFF" />
                
                {/* City Card Label */}
                <foreignObject x="-70" y="14" width="120" height="36">
                  <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md border border-[#FCD34D] rounded-full px-3 py-1 shadow-lg hover:scale-105 transition-transform">
                    <Heart className="w-4 h-4 text-[#D97706] fill-[#D97706]" />
                    <div>
                      <span className="text-[11px] font-bold text-[#2D2D2D] block leading-tight">Delhi</span>
                      <span className="text-[8px] text-[#D97706] block leading-tight">My Home ❤️</span>
                    </div>
                  </div>
                </foreignObject>
              </g>

              {/* CHITRAKOOT ROOT MARKER (420, 320) */}
              <g transform="translate(420, 320)" className="cursor-pointer">
                <circle r="7" fill="#BE123C" opacity="0.9" stroke="#FFF" strokeWidth="1.5" />
                <text x="14" y="4" fill="#9F1239" fontSize="10" fontFamily="Georgia" fontStyle="italic" fontWeight="bold">
                  Chitrakoot (Roots)
                </text>
              </g>

              {/* COMPASS ROSE IN CORNER */}
              <g transform="translate(80, 470)" opacity="0.7">
                <circle r="20" fill="#FFF" stroke="#E5D0D6" strokeWidth="1" />
                <path d="M 80 453 L 83 467 L 80 464 L 77 467 Z" fill="#E11D48" />
                <path d="M 80 487 L 83 473 L 80 476 L 77 473 Z" fill="#9CA3AF" />
                <text x="80" y="449" fill="#E11D48" fontSize="8" fontWeight="bold" textAnchor="middle">N</text>
              </g>
            </svg>
          </div>
        </motion.div>

        {/* City Popup Modal */}
        <AnimatePresence>
          {activeCityPopup && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4"
              onClick={() => setActiveCityPopup(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 15 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-[#FFDCE8] text-center relative"
              >
                <button
                  onClick={() => setActiveCityPopup(null)}
                  className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1"
                >
                  <X className="w-5 h-5" />
                </button>

                {activeCityPopup === 'delhi' ? (
                  <>
                    <div className="w-14 h-14 rounded-full bg-[#FFDCE8]/50 text-[#B76E79] mx-auto mb-4 flex items-center justify-center border border-[#FFDCE8]">
                      <Heart className="w-7 h-7 fill-[#FF85A2] text-[#FF85A2]" />
                    </div>
                    <span className="text-xs font-semibold text-[#B76E79] uppercase tracking-wider block mb-1">
                      ❤️ Delhi
                    </span>
                    <p
                      className="font-serif text-lg sm:text-xl text-[#2D2D2D] italic leading-relaxed my-3"
                      style={{ fontFamily: "'Georgia', serif" }}
                    >
                      "This is where I dream about the day I'll finally meet you."
                    </p>
                  </>
                ) : (
                  <>
                    <div className="w-14 h-14 rounded-full bg-[#FFDCE8]/50 text-[#B76E79] mx-auto mb-4 flex items-center justify-center border border-[#FFDCE8]">
                      <TulipIcon className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-semibold text-[#B76E79] uppercase tracking-wider block mb-1">
                      🌷 Dehradun
                    </span>
                    <p
                      className="font-serif text-lg sm:text-xl text-[#2D2D2D] italic leading-relaxed my-3"
                      style={{ fontFamily: "'Georgia', serif" }}
                    >
                      "This is where the girl who changed my life lives."
                    </p>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Where Our Stories Began Cards */}
        <div className="mt-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Card One: Me */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#FFDCE8] shadow-lg relative overflow-hidden group hover:shadow-2xl transition">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-[#FFDCE8]/60 text-[#B76E79]">
                  <Heart className="w-6 h-6 fill-[#FF85A2] text-[#FF85A2]" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-[#2D2D2D]" style={{ fontFamily: "'Georgia', serif" }}>
                    ❤️ Me
                  </h3>
                  <p className="text-xs text-[#B76E79] font-semibold uppercase tracking-wider">Akki</p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#2D2D2D]/80 font-light">
                <div className="flex items-center justify-between py-2 border-b border-[#FFDCE8]/40">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Current Home</span>
                  <span className="font-medium text-[#2D2D2D]">Delhi</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#FFDCE8]/40">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Roots</span>
                  <span className="font-medium text-[#B76E79]">Chitrakoot, Uttar Pradesh</span>
                </div>
              </div>
            </div>

            {/* Card Two: Her */}
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-[#FFDCE8] shadow-lg relative overflow-hidden group hover:shadow-2xl transition">
              <div className="absolute top-2 right-2 text-[#FFDCE8]/40 pointer-events-none">
                <Mountain className="w-20 h-20" />
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-2xl bg-[#FFDCE8]/60 text-[#B76E79]">
                  <TulipIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-[#2D2D2D]" style={{ fontFamily: "'Georgia', serif" }}>
                    🌷 Her
                  </h3>
                  <p className="text-xs text-[#B76E79] font-semibold uppercase tracking-wider">Anni</p>
                </div>
              </div>

              <div className="space-y-3 text-sm text-[#2D2D2D]/80 font-light">
                <div className="flex items-center justify-between py-2 border-b border-[#FFDCE8]/40">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Current Home</span>
                  <span className="font-medium text-[#2D2D2D]">Dehradun</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#FFDCE8]/40">
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Identity</span>
                  <span className="font-medium text-[#B76E79]">Proud Garhwali ❤️</span>
                </div>
              </div>
            </div>
          </div>

          {/* Deep Emotional Quotes exact as requested in prompt */}
          <div className="text-center space-y-4 max-w-2xl mx-auto p-8 rounded-3xl bg-white/90 border border-[#FFDCE8] shadow-lg">
            <p
              className="font-serif text-xl sm:text-2xl text-[#2D2D2D] leading-relaxed font-normal"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Different homes. <br />
              Different journeys. <br />
              <span className="italic text-[#B76E79]">One beautiful destiny.</span>
            </p>

            <div className="h-[1px] w-16 bg-[#FFDCE8] mx-auto my-4" />

            <p className="text-sm sm:text-base text-[#2D2D2D]/80 font-light leading-relaxed">
              From the mountains of Uttarakhand to Delhi, with roots stretching into Uttar Pradesh, love quietly found its way to us.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
