import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { useScrollProgress } from '../../hooks/useScrollProgress';

const NAV_LINKS = [
  { id: 'identity', label: 'Identity' },
  { id: 'overview', label: 'Overview' },
  { id: 'ecosystems', label: 'Ecosystems' },
  { id: 'skills', label: 'Skills' },
  { id: 'stats', label: 'Telemetry' },
];

const MOBILE_LINKS = [
  { id: 'identity', label: 'Identity' },
  { id: 'overview', label: 'Overview & About' },
  { id: 'ecosystems', label: 'Ecosystems & Projects' },
  { id: 'skills', label: 'Skills & Concepts' },
  { id: 'techstack', label: 'Tech Stack Directory' },
  { id: 'stats', label: 'GitHub Telemetry' },
  { id: 'contact', label: 'Transmission Channel' },
];

export function FloatingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrolled, activeSection, progress } = useScrollProgress([
    'identity',
    'overview',
    'ecosystems',
    'skills',
    'stats',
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
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-full pr-2"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#38BDF8] via-[#A855F7] to-[#10B981] p-[1px] shrink-0">
              <span className="w-full h-full rounded-full bg-[#05070D] flex items-center justify-center font-mono text-xs font-bold text-[#38BDF8] group-hover:text-white transition-colors">
                RT
              </span>
            </span>
            <span className="font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-[#38BDF8] transition-colors">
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
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    isActive
                      ? 'text-[#05070D] font-semibold'
                      : 'text-slate-300 hover:text-white'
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

          {/* Zone 3: Primary CTA + Mobile Animated Toggler */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 min-h-[36px] text-xs font-semibold rounded-full bg-white text-[#05070D] hover:bg-[#38BDF8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Contact</span>
            </a>

            <button
              type="button"
              id="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-[#05070D]/80 border border-white/10 text-slate-200 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                mobileOpen ? 'toggler-open' : ''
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

        {/* Subtle Top Scroll Progress Line */}
        <div className="max-w-4xl mx-auto px-6">
          <div className="h-[1px] w-full bg-transparent overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#38BDF8] via-[#A855F7] to-[#10B981] transition-transform duration-150 origin-left"
              style={{ transform: `scaleX(${progress})` }}
            />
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
            className="fixed inset-0 z-40 lg:hidden bg-[#05070D]/92 backdrop-blur-2xl flex flex-col justify-center px-6 py-24"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-md mx-auto w-full space-y-2"
            >
              {MOBILE_LINKS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between min-h-[48px] px-5 py-3 rounded-2xl bg-[#0B0F19]/90 border border-white/10 text-base font-semibold text-slate-200 hover:text-[#38BDF8] hover:border-[#38BDF8]/40 transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-slate-500">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
