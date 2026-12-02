import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMediaQuery } from '../../hooks/useMediaQuery';

export function AmbientCursorSpotlight() {
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-600);
  const cursorY = useMotionValue(-600);

  const springX = useSpring(cursorX, { stiffness: 180, damping: 28, mass: 0.4 });
  const springY = useSpring(cursorY, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (!isFinePointer || prefersReducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      cursorX.set(e.clientX - 280);
      cursorY.set(e.clientY - 280);
      setVisible(true);
    };

    const handleLeave = () => {
      setVisible(false);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isFinePointer, prefersReducedMotion, cursorX, cursorY]);

  if (!isFinePointer || prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 w-[560px] h-[560px] rounded-full pointer-events-none z-[1] will-change-transform"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
        background:
          'radial-gradient(circle, rgba(56, 189, 248, 0.085) 0%, rgba(168, 85, 247, 0.045) 38%, transparent 70%)',
      }}
      transition={{ opacity: { duration: 0.3 } }}
    />
  );
}
