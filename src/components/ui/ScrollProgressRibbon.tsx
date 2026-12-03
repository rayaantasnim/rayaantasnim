import { motion, useScroll, useSpring } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const DOCK_SECTIONS = [
  { id: 'identity', label: 'Identity' },
  { id: 'overview', label: 'Overview' },
  { id: 'ratings', label: 'Ratings' },
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Honors' },
  { id: 'ecosystems', label: 'Ecosystems' },
  { id: 'skills', label: 'Skills' },
  { id: 'techstack', label: 'Tech Stack' },
  { id: 'stats', label: 'Telemetry' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'contact', label: 'Contact' },
];

export function ScrollProgressRibbon() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const { activeSection } = useScrollProgress(DOCK_SECTIONS.map((s) => s.id));

  return (
    <>
      {/* Top Viewport Luminous Progress Ribbon */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-white/[0.03]"
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-[#38BDF8] via-[#A855F7] to-[#10B981] shadow-[0_0_12px_rgba(56,189,248,0.65)] will-change-transform"
          style={{ scaleX }}
        />
      </div>

      {/* Desktop Floating Active-Section Dock */}
      <aside
        aria-label="Section Navigation Dock"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2 pointer-events-auto"
      >
        <div className="rounded-2xl bg-[#0B0F19]/75 backdrop-blur-xl border border-white/10 p-2 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.8)] flex flex-col gap-1">
          {DOCK_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-label={`Jump to ${section.label}`}
                aria-current={isActive ? 'true' : undefined}
                className="group relative flex items-center justify-end gap-2 px-2 py-1.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <span
                  className={`text-[10px] font-mono tracking-wide transition-all duration-200 ${
                    isActive
                      ? 'text-[#38BDF8] opacity-100 translate-x-0 font-semibold'
                      : 'text-slate-400 opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0'
                  }`}
                >
                  {section.label}
                </span>
                <span
                  className={`relative block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-2.5 h-2.5 bg-gradient-to-tr from-[#38BDF8] to-[#A855F7] shadow-[0_0_10px_rgba(56,189,248,0.8)]'
                      : 'w-1.5 h-1.5 bg-slate-600 group-hover:bg-slate-300 group-hover:scale-125'
                  }`}
                />
              </a>
            );
          })}
        </div>
      </aside>
    </>
  );
}
