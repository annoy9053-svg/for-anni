import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface HeaderNavProps {
  herName: string;
  onNavigate: (sectionId: string) => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({ herName, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero-section', label: 'Home' },
    { id: 'playlist-section', label: 'Playlist' },
    { id: 'letter-section', label: 'Letter' },
    { id: 'journey-section', label: 'Our Story' },
    { id: 'tulip-garden-section', label: 'Garden' },
    { id: 'what-if-section', label: 'What If?' },
    { id: 'notifications-section', label: 'Notifications' },
    { id: 'distance-section', label: 'Distance' },
    { id: 'bucketlist-section', label: 'Bucket List' },
    { id: 'last-gift-section', label: 'Last Gift' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 px-6 sm:px-12 py-4 sm:py-6 flex items-center justify-between ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-[#FFDCE8]/60 shadow-xs'
          : 'bg-transparent'
      }`}
    >
      <div
        onClick={() => onNavigate('hero-section')}
        className="flex items-center gap-2.5 cursor-pointer group"
      >
        <span className="text-xl sm:text-2xl group-hover:scale-110 transition-transform">❤️</span>
        <div className="flex flex-col">
          <span className="tracking-[0.2em] text-[10px] sm:text-xs font-semibold uppercase text-[#2D2D2D]/70 group-hover:text-[#B76E79] transition">
            For {herName} — Edition 01
          </span>
          <span className="text-[9px] text-[#B76E79] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
            A Love Keepsake
          </span>
        </div>
      </div>

      <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[11px] font-medium uppercase tracking-widest text-[#2D2D2D]/80">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveSection(item.id);
              onNavigate(item.id);
            }}
            className={`transition-all py-1 cursor-pointer hover:text-[#B76E79] ${
              activeSection === item.id
                ? 'border-b-2 border-[#2D2D2D] font-bold text-[#2D2D2D]'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
};
