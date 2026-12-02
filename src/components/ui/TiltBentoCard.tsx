import { type CSSProperties, type ReactNode, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface TiltBentoCardProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  accentHex?: string;
  enableTilt?: boolean;
}

export function TiltBentoCard({
  children,
  className = '',
  innerClassName = 'p-6 sm:p-8 flex flex-col justify-between',
  accentHex = '#38BDF8',
  enableTilt = true,
}: TiltBentoCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const springRotateY = useSpring(rotateY, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const py = (e.clientY - rect.top) / Math.max(rect.height, 1);

    cardRef.current.style.setProperty('--mouse-x', `${(px * 100).toFixed(2)}%`);
    cardRef.current.style.setProperty('--mouse-y', `${(py * 100).toFixed(2)}%`);

    if (enableTilt && !prefersReducedMotion) {
      rotateY.set((px - 0.5) * 6);
      rotateX.set((0.5 - py) * 6);
    }
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const spotlightStyle = {
    '--spotlight-color': accentHex,
    transformStyle: 'preserve-3d',
  } as CSSProperties;

  return (
    <div className={`perspective-card ${className}`}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          enableTilt && isFinePointer && !prefersReducedMotion
            ? { ...spotlightStyle, rotateX: springRotateX, rotateY: springRotateY }
            : spotlightStyle
        }
        className={`spotlight-card relative h-full rounded-2xl bg-[#0B0F19]/90 border border-white/8 hover:border-white/20 transition-colors overflow-hidden shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] ${innerClassName}`}
      >
        <div className="relative z-10 h-full flex flex-col justify-between">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
