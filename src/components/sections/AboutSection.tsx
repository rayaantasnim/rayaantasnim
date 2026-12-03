import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  Keyboard,
  Sparkles,
  Swords,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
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

export function AboutSection() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-mono tracking-widest text-[#38BDF8]">
            03. Biography &amp; Aspirations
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
  );
}
