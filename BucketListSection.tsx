@import "tailwindcss";

@layer base {
  :root {
    --tulip-pink: #FFDCE8;
    --tulip-pink-deep: #E5A3B7;
    --cream-white: #FFF9F5;
    --rose-gold: #C5858F;
    --warm-gold: #D4AF37;
    --deep-charcoal: #2D2D2D;
    --editorial-dark: #2D2D2D;
    --editorial-rose: #B76E79;
  }

  body {
    font-family: 'Helvetica Neue', Arial, 'Poppins', sans-serif;
    background-color: var(--cream-white);
    color: var(--deep-charcoal);
    overflow-x: hidden;
  }

  h1, h2, h3, h4, .font-serif-heading {
    font-family: 'Georgia', 'Playfair Display', serif;
  }

  .font-handwriting {
    font-family: 'Great Vibes', cursive;
  }
}

/* Editorial Aesthetic Utility Classes */
.editorial-card {
  background: rgba(255, 255, 255, 0.55);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.7);
  box-shadow: 0 12px 35px -10px rgba(45, 45, 45, 0.08),
              0 4px 16px -2px rgba(255, 220, 232, 0.4);
}

.editorial-card-dark {
  background: rgba(13, 11, 20, 0.85);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 220, 232, 0.15);
  box-shadow: 0 20px 50px -10px rgba(0, 0, 0, 0.6);
}

.editorial-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 1rem;
  border-radius: 9999px;
  background-color: rgba(255, 255, 255, 0.85);
  border: 1px solid #FFDCE8;
  box-shadow: 0 2px 8px rgba(183, 110, 121, 0.08);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #B76E79;
}

.editorial-button {
  background-color: #2D2D2D;
  color: #FFFFFF;
  border-radius: 9999px;
  padding: 0.875rem 2.25rem;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  box-shadow: 0 10px 25px -5px rgba(45, 45, 45, 0.3);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.editorial-button:hover {
  transform: scale(1.05);
  box-shadow: 0 15px 30px -5px rgba(45, 45, 45, 0.4);
}

.glass-card {
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 220, 232, 0.6);
  box-shadow: 0 10px 30px -10px rgba(197, 133, 143, 0.12),
              0 4px 12px -2px rgba(212, 175, 55, 0.05);
}

.glass-card-dark {
  background: rgba(26, 20, 35, 0.75);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 220, 232, 0.2);
  box-shadow: 0 15px 40px -10px rgba(0, 0, 0, 0.5);
}

.rose-gold-gradient-text {
  background: linear-gradient(135deg, #B76E79 0%, #D4AF37 50%, #C5858F 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.gold-shimmer {
  background: linear-gradient(90deg, #D4AF37 0%, #FFF2A1 50%, #D4AF37 100%);
  background-size: 200% auto;
  color: transparent;
  -webkit-background-clip: text;
  animation: shine 4s linear infinite;
}

@keyframes shine {
  to {
    background-position: 200% center;
  }
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-12px) rotate(3deg); }
}

@keyframes pulse-subtle {
  0%, 100% { opacity: 0.8; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.05); }
}

.animate-float {
  animation: float-slow 6s ease-in-out infinite;
}

.animate-pulse-subtle {
  animation: pulse-subtle 3s ease-in-out infinite;
}

/* 3D Flip Card & Smooth Performance Utilities */
.perspective-1000 {
  perspective: 1000px;
}

.transform-style-3d {
  transform-style: preserve-3d;
}

.backface-hidden {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.rotate-y-180 {
  transform: rotateY(180deg);
}

* {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

html {
  scroll-behavior: smooth;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #FFF9F5;
}

::-webkit-scrollbar-thumb {
  background: #E5A3B7;
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: #B76E79;
}


