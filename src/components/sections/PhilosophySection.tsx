import { motion } from 'framer-motion';
import { Flame, Quote, Shield } from 'lucide-react';
import { useSpotlightPointer } from '../../hooks/useSpotlightPointer';
import { TiltBentoCard } from '../ui/TiltBentoCard';

export function PhilosophySection() {
  const { onMouseMove, spotlightStyle } = useSpotlightPointer('#A855F7');

  return (
    <section
      id="philosophy"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-mono tracking-widest text-[#A855F7]">
            10. Core Principles
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Philosophy &amp; Ideology
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Guiding convictions behind architectural rigor and relentless
            execution.
          </p>
        </div>

        <div className="space-y-6">
          {/* Primary Quote — The Unyielding Law */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={onMouseMove}
            style={spotlightStyle}
            className="spotlight-card obsidian-glass rounded-3xl p-7 sm:p-10 lg:p-12 border border-[#A855F7]/25 overflow-hidden relative"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#38BDF8]/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#A855F7]/10 blur-3xl"
            />

            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
              <div className="flex items-center justify-center gap-2 text-xs font-mono tracking-widest text-[#38BDF8]">
                <Shield className="w-4 h-4" aria-hidden="true" />
                <span>The Unyielding Law</span>
              </div>

              <div className="relative">
                <Quote
                  className="w-8 h-8 text-[#A855F7]/40 mx-auto mb-3"
                  aria-hidden="true"
                />
                <blockquote className="font-serif italic text-xl sm:text-3xl lg:text-4xl text-white leading-relaxed tracking-tight">
                  &ldquo;Absolute performance is not an accident of birth; it is
                  the inevitable mathematical consequence of unyielding
                  architectural discipline.&rdquo;
                </blockquote>
              </div>

              <div className="w-20 h-px bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent mx-auto" />
            </div>
          </motion.div>

          {/* Secondary Quote & Highlight Grid */}
          <div className="grid md:grid-cols-2 gap-6 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <TiltBentoCard
                accentHex="#38BDF8"
                enableTilt={false}
                innerClassName="p-7 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono tracking-wider text-[#38BDF8]">
                      The Temporal Horizon
                    </span>
                    <Quote
                      className="w-5 h-5 text-[#38BDF8]/50 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <blockquote className="font-serif italic text-xl sm:text-2xl text-white leading-relaxed">
                    &ldquo;Stop consuming the digital world. Architect your own
                    empire.&rdquo;
                  </blockquote>
                </div>
                <p className="text-xs font-mono text-slate-400 pt-3 border-t border-white/8">
                  Sovereign creation over passive consumption
                </p>
              </TiltBentoCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="h-full"
            >
              <TiltBentoCard
                accentHex="#FBBF24"
                enableTilt={false}
                innerClassName="p-7 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono tracking-wider text-amber-400 inline-flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>The Pursuit of Gold</span>
                    </span>
                    <Quote
                      className="w-5 h-5 text-amber-400/50 shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <blockquote className="font-serif italic text-xl sm:text-2xl text-white leading-relaxed">
                    &ldquo;The gold is only for those whose eyes refuse to rest
                    on silver, and whose hearts cannot accept the comfort of
                    bronze.&rdquo;
                  </blockquote>
                </div>
                <p className="text-xs font-mono text-slate-400 pt-3 border-t border-white/8">
                  Uncompromising Olympiad standard
                </p>
              </TiltBentoCard>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
