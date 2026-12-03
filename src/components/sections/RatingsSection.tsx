import { motion } from 'framer-motion';
import { Award, Code2, ExternalLink, Sparkles, Terminal } from 'lucide-react';
import { TiltBentoCard } from '../ui/TiltBentoCard';

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function CodeforcesMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6"
      fill="none"
      aria-hidden="true"
    >
      <rect x="2" y="10" width="4.5" height="11" rx="1.2" fill="#FBBF24" />
      <rect x="9.75" y="3" width="4.5" height="18" rx="1.2" fill="#38BDF8" />
      <rect x="17.5" y="7" width="4.5" height="14" rx="1.2" fill="#F43F5E" />
    </svg>
  );
}

export function RatingsSection() {
  return (
    <section
      id="ratings"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
            02. Competitive Programming
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Competitive Programming Ratings
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Algorithmic contest telemetry across Codeforces and AtCoder.
          </p>
        </div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch"
        >
          {/* Card 1 — Codeforces */}
          <motion.div variants={cardVariants} className="h-full">
            <TiltBentoCard
              accentHex="#38BDF8"
              innerClassName="p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/25 shrink-0">
                      <CodeforcesMark />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        Codeforces
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">
                        Handle:{' '}
                        <span className="text-[#38BDF8] font-semibold">
                          rayaan1
                        </span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#38BDF8]/12 text-[#38BDF8] border border-[#38BDF8]/30 whitespace-nowrap shrink-0">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Expert</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-[#05070D]/80 border border-white/8">
                    <div className="text-[11px] font-mono text-slate-400">
                      Peak Rating
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-[#38BDF8] mt-1">
                      1655
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#05070D]/80 border border-white/8">
                    <div className="text-[11px] font-mono text-slate-400">
                      Division Tier
                    </div>
                    <div className="text-lg sm:text-xl font-bold font-mono text-blue-300 mt-2">
                      Div. 1 / Div. 2
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-slate-400 inline-flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>C++20 · Graph Theory &amp; DP</span>
                </span>
                <a
                  href="https://codeforces.com/profile/rayaan1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[40px] inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#38BDF8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded whitespace-nowrap shrink-0"
                >
                  <span>Profile</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </TiltBentoCard>
          </motion.div>

          {/* Card 2 — AtCoder */}
          <motion.div variants={cardVariants} className="h-full">
            <TiltBentoCard
              accentHex="#10B981"
              innerClassName="p-7 sm:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 text-[#10B981] shrink-0">
                      <Terminal className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">AtCoder</h3>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">
                        Handle:{' '}
                        <span className="text-[#10B981] font-semibold">
                          rayaan1
                        </span>
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#10B981]/12 text-[#10B981] border border-[#10B981]/30 whitespace-nowrap shrink-0">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Newcomer / Recently Joined</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-[#05070D]/80 border border-white/8">
                    <div className="text-[11px] font-mono text-slate-400">
                      Current Rating
                    </div>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono tabular-nums text-[#10B981] mt-1">
                      200
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#05070D]/80 border border-white/8">
                    <div className="text-[11px] font-mono text-slate-400">
                      Active Track
                    </div>
                    <div className="text-lg sm:text-xl font-bold font-mono text-teal-300 mt-2">
                      ABC · ARC
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-slate-400 inline-flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                  <span>Number Theory &amp; Combinatorics</span>
                </span>
                <a
                  href="https://atcoder.jp/users/rayaan1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group min-h-[40px] inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#10B981] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded whitespace-nowrap shrink-0"
                >
                  <span>Profile</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </TiltBentoCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
