import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Send } from 'lucide-react';
import { useScrollProgress } from '../../hooks/useScrollProgress';
import { MagneticElement } from '../ui/MagneticElement';

interface FloatingNavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { id: 'identity', label: 'Identity' },
  { id: 'ratings', label: 'Ratings' },
  { id: 'achievements', label: 'Honors' },
  { id: 'ecosystems', label: 'Ecosystems' },
  { id: 'skills', label: 'Skills' },
];

const MOBILE_LINKS = [
  { id: 'identity', label: 'Identity' },
  { id: 'overview', label: 'Overview & Mission' },
  { id: 'ratings', label: 'Competitive Ratings' },
  { id: 'about', label: 'About Me' },
  { id: 'achievements', label: 'Achievements & Honors' },
  { id: 'ecosystems', label: 'Ecosystems & Projects' },
  { id: 'skills', label: 'Skills & Concepts' },
  { id: 'techstack', label: 'Tech Stack Directory' },
  { id: 'stats', label: 'GitHub Telemetry' },
  { id: 'philosophy', label: 'Philosophy & Ideology' },
  { id: 'contact', label: 'Transmission Channel' },
];

export function FloatingNavbar({ onOpenCommandPalette }: FloatingNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrolled, activeSection } = useScrollProgress([
    'identity',
    'overview',
    'ratings',
    'about',
    'achievements',
    'ecosystems',
    'skills',
    'stats',
    'philosophy',
    'contact',
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`max-w-5xl mx-auto pointer-events-auto rounded-full px-4 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled
              ? 'bg-[#0B0F19]/88 backdrop-blur-xl border border-white/12 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.8)]'
              : 'bg-[#0B0F19]/65 backdrop-blur-xl border border-white/8'
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#identity"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-full pr-2.5 py-1 transition-all duration-200 hover:bg-white/[0.04]"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#38BDF8] via-[#A855F7] to-[#10B981] p-[1px] shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:shadow-[0_0_16px_-2px_rgba(56,189,248,0.6)]">
              <span className="w-full h-full rounded-full bg-[#05070D] flex items-center justify-center font-mono text-xs font-bold text-[#38BDF8] group-hover:text-white transition-colors duration-200">
                RT
              </span>
            </span>
            <span className="font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-[#38BDF8] transition-colors duration-200">
              Rayaan Tasnim
            </span>
          </a>

          {/* Zone 2: Desktop Floating Pill Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1 bg-[#05070D]/60 p-1 rounded-full border border-white/8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isActive
                      ? 'text-[#05070D] font-semibold hover:brightness-110'
                      : 'text-slate-300 hover:text-[#38BDF8] hover:bg-white/[0.06]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#38BDF8] to-[#A855F7] -z-0"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Command Palette Shortcut + Magnetic Primary CTA + Mobile Animated Toggler */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette (Cmd+K or Ctrl+K)"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-full bg-[#05070D]/80 border border-white/10 text-xs font-mono text-slate-300 hover:text-[#38BDF8] hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:shadow-[0_0_18px_-4px_rgba(56,189,248,0.5)] hover:scale-105 active:scale-95 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Command className="w-3 h-3" aria-hidden="true" />
              <span>K</span>
            </button>

            <MagneticElement strength={0.25}>
              <a
                href="#contact"
                className="group hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[36px] text-xs font-semibold rounded-full bg-white text-[#05070D] hover:bg-[#38BDF8] hover:scale-[1.03] active:scale-95 hover:shadow-[0_0_24px_-4px_rgba(56,189,248,0.65)] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <Send
                  className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <span>Contact</span>
              </a>
            </MagneticElement>

            <button
              type="button"
              id="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#05070D]/80 border border-white/10 text-slate-200 hover:text-[#38BDF8] hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/10 hover:shadow-[0_0_18px_-4px_rgba(56,189,248,0.5)] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                mobileOpen
                  ? 'toggler-open border-[#38BDF8]/40 text-[#38BDF8] bg-[#38BDF8]/10'
                  : ''
              }`}
            >
              <span className="hamburger-box" aria-hidden="true">
                <span className="hamburger-line hamburger-line-top" />
                <span className="hamburger-line hamburger-line-middle" />
                <span className="hamburger-line hamburger-line-bottom" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Glassmorphic Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden max-h-screen overflow-y-auto overscroll-contain scroll-smooth mobile-nav-scroll bg-[#05070D]/92 backdrop-blur-2xl flex flex-col px-6 pt-24 pb-10"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-md mx-auto my-auto w-full space-y-2.5"
            >
              {MOBILE_LINKS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ delay: idx * 0.035, duration: 0.24 }}
                  onClick={() => setMobileOpen(false)}
                  className="group flex items-center justify-between min-h-[48px] px-5 py-3 rounded-2xl bg-[#0B0F19]/90 border border-white/10 text-base font-semibold text-slate-200 hover:text-[#38BDF8] hover:border-[#38BDF8]/50 hover:bg-[#38BDF8]/[0.08] hover:translate-x-1 hover:shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)] transition-all duration-200"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-slate-500 group-hover:text-[#38BDF8] transition-colors duration-200">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </motion.a>
              ))}

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ delay: MOBILE_LINKS.length * 0.035, duration: 0.24 }}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommandPalette();
                }}
                className="w-full flex items-center justify-between min-h-[48px] px-5 py-3 rounded-2xl bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-base font-semibold text-[#38BDF8] hover:bg-[#38BDF8]/20 hover:border-[#38BDF8]/60 hover:shadow-[0_0_22px_-6px_rgba(56,189,248,0.55)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                <span>Open Command Palette</span>
                <span className="font-mono text-xs">⌘K</span>
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
