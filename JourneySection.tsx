import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { TulipPetal } from './TulipIcon';

interface FloatingParticle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
  type: 'heart' | 'petal' | 'sparkle';
  rotation: number;
}

export const FloatingHeartsAndPetals: React.FC = () => {
  const [particles, setParticles] = useState<FloatingParticle[]>([]);

  useEffect(() => {
    // Generate static particle specs
    const count = 22;
    const items: FloatingParticle[] = [];
    for (let i = 0; i < count; i++) {
      items.push({
        id: i,
        x: Math.random() * 100, // percentage x
        size: Math.random() * 14 + 10,
        duration: Math.random() * 12 + 14, // 14 to 26s
        delay: Math.random() * 10,
        type: i % 3 === 0 ? 'petal' : i % 3 === 1 ? 'heart' : 'sparkle',
        rotation: Math.random() * 360,
      });
    }
    setParticles(items);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{
            y: '105vh',
            x: `${p.x}vw`,
            opacity: 0,
            rotate: p.rotation,
          }}
          animate={{
            y: '-10vh',
            x: [`${p.x}vw`, `${p.x + (p.id % 2 === 0 ? 4 : -4)}vw`, `${p.x}vw`],
            opacity: [0, 0.65, 0.7, 0],
            rotate: p.rotation + 360,
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          className="absolute text-[#FF85A2]/30"
          style={{ width: p.size, height: p.size }}
        >
          {p.type === 'petal' && <TulipPetal className="w-full h-full text-[#FFB6C1]" />}
          {p.type === 'heart' && <Heart className="w-full h-full fill-[#FF85A2]/40 text-[#FF85A2]/40" />}
          {p.type === 'sparkle' && <Sparkles className="w-full h-full text-[#D4AF37]/40" />}
        </motion.div>
      ))}
    </div>
  );
};
