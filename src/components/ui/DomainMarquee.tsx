import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../../data/profile';

export function DomainMarquee() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -50,
        ease: 'none',
        duration: 28,
        repeat: -1,
      });
    }, trackRef);

    return () => ctx.revert();
  }, []);

  const items = [...PROFILE.marqueeDomains, ...PROFILE.marqueeDomains];

  return (
    <div
      className="w-full overflow-hidden border-y border-white/8 bg-[#0B0F19]/60 py-4 select-none"
      aria-label="Core Engineering Domains"
    >
      <div ref={trackRef} className="flex w-max items-center gap-8">
        {items.map((domain, index) => (
          <div
            key={`${domain}-${index}`}
            className="flex items-center gap-8 whitespace-nowrap"
          >
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-wider text-slate-300">
              {domain}
            </span>
            <span
              className="text-[#38BDF8] font-mono text-xs"
              aria-hidden="true"
            >
              •
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
