import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from './components/layout/Footer';
import { FloatingNavbar } from './components/layout/FloatingNavbar';
import { AboutSection } from './components/sections/AboutSection';
import { AchievementsSection } from './components/sections/AchievementsSection';
import { ContactSection } from './components/sections/ContactSection';
import { EcosystemsSection } from './components/sections/EcosystemsSection';
import { HeroSection } from './components/sections/HeroSection';
import { PhilosophySection } from './components/sections/PhilosophySection';
import { RatingsSection } from './components/sections/RatingsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { SummarySection } from './components/sections/SummarySection';
import { TelemetrySection } from './components/sections/TelemetrySection';
import { DomainMarquee } from './components/ui/DomainMarquee';
import { EcosystemModal } from './components/ui/EcosystemModal';
import { AmbientCursorSpotlight } from './components/ui/AmbientCursorSpotlight';
import { ScrollProgressRibbon } from './components/ui/ScrollProgressRibbon';
import { CommandPalette } from './components/ui/CommandPalette';
import type { EcosystemItem } from './data/ecosystems';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [selectedEcosystem, setSelectedEcosystem] =
    useState<EcosystemItem | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Kinetic Hero Entrance
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Staggered Bento Grid Entrances
      gsap.from('.bento-card', {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.bento-grid',
          start: 'top 88%',
          once: true,
        },
      });

      // Subtle scrubbed ambient orb parallax
      gsap.to('.ambient-orb-cyan', {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });
      gsap.to('.ambient-orb-purple', {
        yPercent: -25,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen bg-[#05070D] text-slate-200 selection:bg-[#38BDF8] selection:text-[#05070D] overflow-x-clip"
    >
      {/* Scroll-Linked Progress Ribbon & Floating Section Dock */}
      <ScrollProgressRibbon />

      {/* GPU-Accelerated Ambient Cursor Spotlight */}
      <AmbientCursorSpotlight />

      {/* Ambient Background Glows */}
      <div
        aria-hidden="true"
        className="ambient-orb-cyan fixed top-1/5 left-1/6 w-96 h-96 bg-[#38BDF8]/8 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="ambient-orb-purple fixed bottom-1/4 right-1/6 w-96 h-96 bg-[#A855F7]/8 rounded-full blur-3xl pointer-events-none"
      />

      <FloatingNavbar onOpenCommandPalette={() => setCmdOpen(true)} />

      <main className="relative z-10 space-y-24">
        <HeroSection />
        <DomainMarquee />
        <SummarySection />
        <RatingsSection />
        <AboutSection />
        <AchievementsSection />
        <EcosystemsSection onSelectEcosystem={setSelectedEcosystem} />
        <SkillsSection />
        <TelemetrySection />
        <PhilosophySection />
        <ContactSection />
      </main>

      <Footer />

      <EcosystemModal
        ecosystem={selectedEcosystem}
        onClose={() => setSelectedEcosystem(null)}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onSelectEcosystem={setSelectedEcosystem}
      />
    </div>
  );
}

export default App;
