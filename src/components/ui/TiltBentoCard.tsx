import { type ReactNode, useState } from 'react';
import { motion } from 'framer-motion';

interface TiltBentoCardProps {
  children: ReactNode;
  className?: string;
  accentHex?: string;
}

export function TiltBentoCard({
  children,
  className = '',
  accentHex = '#38BDF8',
}: TiltBentoCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 6;
    const rotateX = (0.5 - py) * 6;
    setTilt({ rotateX, rotateY });
    setGlowPos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlowPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div className={`perspective-card ${className}`}>
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full rounded-2xl bg-[#0B0F19]/90 border border-white/8 hover:border-white/20 p-6 sm:p-8 flex flex-col justify-between transition-colors overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: glowPos.active ? 0.16 : 0,
            background: `radial-gradient(420px circle at ${glowPos.x}% ${glowPos.y}%, ${accentHex}, transparent 65%)`,
          }}
        />
        <div className="relative z-10 h-full flex flex-col justify-between">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
