import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  Compass,
  Keyboard,
  Sparkles,
  Swords,
  UserCheck,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { LiveKernelWidget } from '../ui/LiveKernelWidget';
import { TiltBentoCard } from '../ui/TiltBentoCard';

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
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

export function SummarySection() {
  return (
    <div className="space-y-24">
      {/* 02. OVERVIEW & MISSION */}
      <section
        id="overview"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
              02. Executive Summary
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              Overview &amp; Mission
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#38BDF8] to-[#A855F7] mx-auto rounded-full" />
          </div>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid md:grid-cols-2 gap-6 sm:gap-8"
          >
            <motion.div variants={cardVariants}>
              <TiltBentoCard
                accentHex="#38BDF8"
                innerClassName="p-7 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/20">
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Architect Profile
                  </h3>
                </div>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  Rayaan Tasnim is a{' '}
                  <strong className="text-[#38BDF8] font-semibold">
                    13-year-old full-stack programmer, math enthusiast, and tech
                    creator
                  </strong>{' '}
                  from Mymensingh, Bangladesh. He is known for architecting
                  complex web applications, high-velocity math-training platforms
                  like <em className="text-purple-300">PrimeFactor.app</em>, and
                  advanced developer ecosystems under his sovereign digital
                  mothership, <strong className="text-white">IDAI Universe</strong>.
                </p>
              </TiltBentoCard>
            </motion.div>

            <motion.div variants={cardVariants}>
              <TiltBentoCard
                accentHex="#A855F7"
                innerClassName="p-7 sm:p-8 space-y-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-[#A855F7]/10 text-[#A855F7] border border-[#A855F7]/20">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Core Mission</h3>
                </div>
                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  To seamlessly blend{' '}
                  <span className="text-[#38BDF8] font-medium">science</span>,{' '}
                  <span className="text-[#A855F7] font-medium">creativity</span>,
                  and{' '}
                  <span className="text-[#10B981] font-medium">faith</span> into
                  technological innovations that inspire humanity, advance
                  competitive computing, and break conventional boundaries.
                </p>
              </TiltBentoCard>
            </motion.div>
          </motion.div>

          {/* Interactive Live System Console & Math Kernel Widget */}
          <LiveKernelWidget />
        </div>
      </section>

      {/* 04. ABOUT ME & ASPIRATIONS */}
      <section
        id="about"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
      >
        <div className="space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
              04. Biography &amp; Aspirations
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              About Me
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#38BDF8] to-[#10B981] mx-auto rounded-full" />
          </div>

          <motion.div
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
          >
            <motion.div variants={cardVariants} className="lg:col-span-2 h-full">
              <TiltBentoCard
                accentHex="#38BDF8"
                enableTilt={false}
                innerClassName="p-7 sm:p-8 flex flex-col justify-start gap-6"
              >
                <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                  <Activity className="w-5 h-5 text-[#38BDF8]" />
                  <span>Current Focus &amp; Aspirations</span>
                </h3>

                <div className="space-y-5 border-l border-white/15 pl-6 ml-2">
                  {PROFILE.aspirations.map((item) => (
                    <div key={item.title} className="relative">
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ${item.dotClass}`}
                      />
                      <h4 className="text-sm sm:text-base font-semibold text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </TiltBentoCard>
            </motion.div>

            <motion.div variants={cardVariants} className="h-full">
              <TiltBentoCard
                accentHex="#10B981"
                enableTilt={false}
                innerClassName="p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2.5">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    <span>Personal Highlights</span>
                  </h3>

                  <ul className="space-y-4 text-sm text-slate-300">
                    {PROFILE.highlights.map((item) => (
                      <li key={item.title} className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg shrink-0 ${item.toneClass}`}>
                          {item.icon === 'award' && <Award className="w-4 h-4" />}
                          {item.icon === 'swords' && (
                            <Swords className="w-4 h-4" />
                          )}
                          {item.icon === 'keyboard' && (
                            <Keyboard className="w-4 h-4" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="font-semibold text-white block">
                            {item.title}
                          </span>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                            {item.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-2 p-4 rounded-xl bg-[#38BDF8]/10 border border-[#38BDF8]/20 text-center shrink-0">
                  <p className="text-xs font-mono text-[#38BDF8] leading-relaxed">
                    Ask me about competitive programming, web development, or MIT
                    dreams!
                  </p>
                </div>
              </TiltBentoCard>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
