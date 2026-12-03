import { motion } from 'framer-motion';
import {
  Award,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  Medal,
  Trophy,
} from 'lucide-react';
import { TiltBentoCard } from '../ui/TiltBentoCard';

interface AchievementItem {
  title: string;
  recognition: string;
  category: string;
  year: string;
  accentHex: string;
  toneClass: string;
  icon: 'code' | 'award' | 'medal' | 'trophy' | 'globe' | 'cpu' | 'scholarship';
}

const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'National High School Programming Contest (NHSPC) 2025',
    recognition: 'Finalist (141st in the Final Stage)',
    category: 'Programming',
    year: '2025',
    accentHex: '#38BDF8',
    toneClass: 'bg-[#38BDF8]/10 text-[#38BDF8] border-[#38BDF8]/25',
    icon: 'code',
  },
  {
    title: 'Bangladesh Mathematical Olympiad (BdMO) 2026',
    recognition: 'Selected for Mymensingh Regional Mathematical Olympiad',
    category: 'Mathematics',
    year: '2026',
    accentHex: '#A855F7',
    toneClass: 'bg-[#A855F7]/10 text-[#A855F7] border-[#A855F7]/25',
    icon: 'award',
  },
  {
    title: 'Bangladesh Mathematical Olympiad (BdMO) 2024',
    recognition: 'Regional Selection Round Qualifier',
    category: 'Mathematics',
    year: '2024',
    accentHex: '#60A5FA',
    toneClass: 'bg-blue-500/10 text-blue-400 border-blue-500/25',
    icon: 'medal',
  },
  {
    title: 'Cadet College Admission Test 2026',
    recognition: '57th in the National Merit List',
    category: 'National Merit',
    year: '2026',
    accentHex: '#FBBF24',
    toneClass: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
    icon: 'trophy',
  },
  {
    title: 'Bangladesh Olympiad on Climate Change & Environmental Issues 2026',
    recognition: 'Finalist (National Recognition)',
    category: 'Climate & Science',
    year: '2026',
    accentHex: '#10B981',
    toneClass: 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/25',
    icon: 'globe',
  },
  {
    title: 'ICT Olympiad Bangladesh 2026',
    recognition: 'Finalist',
    category: 'ICT & Computing',
    year: '2026',
    accentHex: '#22D3EE',
    toneClass: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
    icon: 'cpu',
  },
  {
    title: 'Gonitbid 2026 (Bangladesh Olympiadic Club)',
    recognition: 'Finalist',
    category: 'Mathematics',
    year: '2026',
    accentHex: '#A855F7',
    toneClass: 'bg-[#A855F7]/10 text-purple-300 border-purple-500/25',
    icon: 'medal',
  },
  {
    title: 'NGO & Institutional Scholarships',
    recognition:
      "Madhupur Kinder Garten Association (2022–2024), Akashi Library and Science Club (2022–2024), Teacher's Club Scholarship 2024",
    category: 'Scholarships',
    year: '2022–2024',
    accentHex: '#F59E0B',
    toneClass: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
    icon: 'scholarship',
  },
];

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
  },
};

function AchievementIcon({ icon }: { icon: AchievementItem['icon'] }) {
  switch (icon) {
    case 'code':
      return <Code2 className="w-5 h-5" aria-hidden="true" />;
    case 'award':
      return <Award className="w-5 h-5" aria-hidden="true" />;
    case 'medal':
      return <Medal className="w-5 h-5" aria-hidden="true" />;
    case 'trophy':
      return <Trophy className="w-5 h-5" aria-hidden="true" />;
    case 'globe':
      return <Globe className="w-5 h-5" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
    case 'scholarship':
      return <GraduationCap className="w-5 h-5" aria-hidden="true" />;
  }
}

export function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <span className="text-xs font-mono tracking-widest text-amber-400">
            04. Honors &amp; Milestones
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Achievements &amp; Honors
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            National Olympiad qualifications, merit rankings, and academic
            scholarships.
          </p>
        </div>

        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
        >
          {ACHIEVEMENTS.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="h-full"
            >
              <TiltBentoCard
                accentHex={item.accentHex}
                enableTilt={false}
                className="h-full"
                innerClassName="p-6 sm:p-7 flex flex-col justify-between gap-5 min-w-0"
              >
                <div className="space-y-4 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div
                      className={`p-2.5 rounded-xl border shrink-0 ${item.toneClass}`}
                    >
                      <AchievementIcon icon={item.icon} />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                      {item.category} · {item.year}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {item.title}
                  </h3>
                </div>

                <div className="pt-4 border-t border-white/8 min-w-0">
                  <p
                    className="text-xs sm:text-sm font-mono leading-relaxed break-words"
                    style={{ color: item.accentHex }}
                  >
                    {item.recognition}
                  </p>
                </div>
              </TiltBentoCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
