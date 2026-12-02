export type EcosystemAccent =
  | 'cyan'
  | 'purple'
  | 'blue'
  | 'amber'
  | 'emerald'
  | 'sky';

export interface EcosystemSpecItem {
  label: string;
  detail: string;
  accentClass: string;
}

export interface EcosystemItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  footerMeta: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  accent: EcosystemAccent;
  accentHex: string;
  iconName:
    | 'cloud-lightning'
    | 'cpu'
    | 'swords'
    | 'calculator'
    | 'leaf'
    | 'book-open';
  bentoSpan: string;
  repoUrl: string;
  modalTitle: string;
  modalDescription: string;
  modalSpecs: EcosystemSpecItem[];
  modalCloseLabel: string;
}

export const ECOSYSTEMS: EcosystemItem[] = [
  {
    id: 'idai-universe',
    title: 'IDAI Universe',
    subtitle: 'Digital Empire · Antarctica Ops',
    badge: 'HQ Antarctica',
    footerMeta: 'v4.2 Distributed',
    summary:
      'A technological superpower rooted in Antarctica’s 14,200,000 km² (1,42,00,000 km²) terrain. Coordinates distributed state machines, serverless execution algorithms, and autonomous cognitive pipelines with zero-trust cloud sync.',
    bullets: [
      'Zero-trust cloud synchronization',
      'Hyper-fast structural velocity',
      'Absolute persistence layer control',
    ],
    ctaLabel: 'View Blueprint',
    accent: 'cyan',
    accentHex: '#38BDF8',
    iconName: 'cloud-lightning',
    bentoSpan: 'lg:col-span-7',
    repoUrl: 'https://github.com/rayaantasnim',
    modalTitle: 'IDAI Universe Infrastructure',
    modalDescription:
      'Rooted in Antarctica’s vast 14,200,000 km² expanse, IDAI Universe is designed as an autonomous digital state machine. It orchestrates serverless cognitive pipelines across distributed cloud nodes.',
    modalSpecs: [
      {
        label: 'Zero-Trust Edge Routing Protocol',
        detail: 'Encrypted inter-node verification with deterministic routing.',
        accentClass: 'text-[#38BDF8]',
      },
      {
        label: 'Persistent Key-Value Ledger Control',
        detail: 'Unified state orchestration across distributed cloud regions.',
        accentClass: 'text-[#A855F7]',
      },
      {
        label: 'Sub-Millisecond State Synchronization',
        detail: 'High-velocity serverless execution and cognitive pipelines.',
        accentClass: 'text-[#10B981]',
      },
    ],
    modalCloseLabel: 'Close Blueprint',
  },
  {
    id: 'olympiad-edge',
    title: 'Olympiad Edge',
    subtitle: 'High-Velocity Contest Layer',
    badge: '<2ms Overhead',
    footerMeta: 'Topaz FPGA/GPU Verified',
    summary:
      'A request orchestration layer engineered for competitive programming supremacy. Coordinates task dispatching, sandboxing, and telemetry across high-performance nodes.',
    bullets: [
      'Amethyst: L7 Load Balancer & Sapphire: Sandbox Dispatch',
      'Aquamarine: Raft Consensus & Emerald: mTLS Firewall',
      'Ruby: Telemetry Streams & Topaz: FPGA/GPU Acceleration',
    ],
    ctaLabel: 'Layer Specifications',
    accent: 'purple',
    accentHex: '#A855F7',
    iconName: 'cpu',
    bentoSpan: 'lg:col-span-5',
    repoUrl: 'https://github.com/rayaantasnim/Olympiad-Edge-Router',
    modalTitle: 'Olympiad Edge Specification',
    modalDescription:
      'Engineered specifically for high-velocity competitive programming. Orchestrates submission sandboxing and automated judge evaluation with sub-2ms routing overhead.',
    modalSpecs: [
      {
        label: 'Amethyst',
        detail: 'Layer 7 Request Load Balancer',
        accentClass: 'text-purple-400',
      },
      {
        label: 'Sapphire',
        detail: 'Isolated Sandbox Dispatcher',
        accentClass: 'text-cyan-400',
      },
      {
        label: 'Aquamarine',
        detail: 'Distributed Raft Consensus Engine',
        accentClass: 'text-emerald-400',
      },
      {
        label: 'Emerald',
        detail: 'Zero-trust mTLS Firewall Isolation',
        accentClass: 'text-red-400',
      },
      {
        label: 'Ruby',
        detail: 'Real-time Telemetry Streams',
        accentClass: 'text-pink-400',
      },
      {
        label: 'Topaz',
        detail: 'Hardware Acceleration (FPGA/GPU)',
        accentClass: 'text-yellow-400',
      },
    ],
    modalCloseLabel: 'Close Spec',
  },
  {
    id: 'arithmo-edge',
    title: 'Arithmo Edge',
    subtitle: 'Competitive Math Colosseum · Federated Arenas',
    badge: '42 AI Engines',
    footerMeta: '14 Federated Portals',
    summary:
      'Globally federated competitive mathematics colosseum engineered for high-speed analytical battles. Features real-time ELO matchmaking across 5 Core Arenas, 1v1 Bullet Blitz, and Codeforces-style rated contests.',
    bullets: [
      'Real-time ELO matchmaking & 1v1 Bullet Blitz',
      'Live rated contests with post-contest peer-hacking',
      '42 hybrid AI engines across 14 federated portals',
    ],
    ctaLabel: 'Explore Arenas',
    accent: 'blue',
    accentHex: '#60A5FA',
    iconName: 'swords',
    bentoSpan: 'lg:col-span-5',
    repoUrl: 'https://github.com/Arithmo-Edge/BluePrint',
    modalTitle: 'Arithmo Edge Architecture',
    modalDescription:
      'A globally federated competitive mathematics platform combining real-time ELO rating systems with symbolic verification.',
    modalSpecs: [
      {
        label: '5 Core Arenas & 1v1 Bullet Blitz',
        detail: 'High-velocity head-to-head mathematical duels.',
        accentClass: 'text-blue-400',
      },
      {
        label: 'Peer-Hacking Phase',
        detail: 'Post-contest analytical verification modeled after Codeforces.',
        accentClass: 'text-purple-400',
      },
      {
        label: '42 Hybrid AI Engines',
        detail:
          'Automated symbolic math verification deployed across 14 federated portals.',
        accentClass: 'text-cyan-400',
      },
    ],
    modalCloseLabel: 'Close Architecture',
  },
  {
    id: 'primefactor-app',
    title: 'PrimeFactor.app',
    subtitle: 'Prime Factorization Lab',
    badge: 'Zero Server Overhead',
    footerMeta: 'ECMAScript Native',
    summary:
      'A privacy-first training laboratory for competitive mathematics. Features timed 10-question drills powered by deterministic client-side algorithm implementations.',
    bullets: [
      'Client-side Miller-Rabin & Pollard’s Rho',
      'Zero server dependencies via ESM',
      'Tracks ELO ratings & Sub-Second Lightning / Grandmaster honors',
    ],
    ctaLabel: 'Algorithmic Proofs',
    accent: 'amber',
    accentHex: '#F59E0B',
    iconName: 'calculator',
    bentoSpan: 'lg:col-span-7',
    repoUrl: 'https://github.com/rayaantasnim/Prime-Factorization-Web',
    modalTitle: 'PrimeFactor.app Proofs',
    modalDescription:
      'Designed to train competitive mathematicians in rapid mental prime factorization. Operates 100% on client-side ECMAScript Modules with zero backend dependency.',
    modalSpecs: [
      {
        label: 'Deterministic Miller-Rabin Primality Testing',
        detail: 'Zero-latency client-side primality verification.',
        accentClass: 'text-yellow-400',
      },
      {
        label: "Pollard's Rho Sub-linear Factorization",
        detail: 'Fast integer decomposition via native ECMAScript Modules.',
        accentClass: 'text-cyan-400',
      },
      {
        label: 'Dynamic ELO & Speed Trophies',
        detail:
          'Timed 10-question drills unlocking Grandmaster & Sub-Second Lightning badges.',
        accentClass: 'text-emerald-400',
      },
    ],
    modalCloseLabel: 'Close Details',
  },
  {
    id: 'plantipedia',
    title: 'Plantipedia (v5.2)',
    subtitle: 'Botanical Encyclopedia · Open Flora Archive',
    badge: '16M+ Records',
    footerMeta: 'Zero Paywalls · Open Flora',
    summary:
      'Digital botanical encyclopedia and open-source flora archive with zero paywalls. Powered by an Autonomous Gardening AI, an offline-first PWA architecture, and a 99% accurate Botanical Akinator.',
    bullets: [
      'Autonomous Gardening AI & 99% accurate Botanical Akinator',
      '16M+ flora records via live Wikimedia & GBIF pipelines',
      'Offline-first PWA supporting 50 complete monographs',
    ],
    ctaLabel: 'Inspect Archive',
    accent: 'emerald',
    accentHex: '#10B981',
    iconName: 'leaf',
    bentoSpan: 'lg:col-span-6',
    repoUrl: 'https://github.com/rayaantasnim',
    modalTitle: 'Plantipedia v5.2 Specifications',
    modalDescription:
      'An open-access digital botanical archive and intelligent gardening assistant built as an offline-first Progressive Web App.',
    modalSpecs: [
      {
        label: 'Botanical Akinator',
        detail: 'Diagnostic identification engine achieving 99% accuracy.',
        accentClass: 'text-emerald-400',
      },
      {
        label: '16M+ Flora Records',
        detail:
          'Real-time data ingestion pipeline synced with Wikimedia and GBIF.',
        accentClass: 'text-cyan-400',
      },
      {
        label: 'Offline-First PWA',
        detail:
          'Full offline access to 50 detailed botanical monographs and split-screen comparison tools.',
        accentClass: 'text-purple-400',
      },
    ],
    modalCloseLabel: 'Close Spec',
  },
  {
    id: 'novice-guideline',
    title: 'Guideline for Novice Programmers',
    subtitle: 'Onboarding Roadmap',
    badge: 'Beginner to Pro',
    footerMeta: 'Zero Friction Onboarding',
    summary:
      'A step-by-step vector guiding raw beginners to competitive programming mastery with automated tooling setup, compiler guides, and friction-free judge interfacing.',
    bullets: [
      'Automated VS Code workstation setup',
      'Local compiler configuration & terminal execution',
      'Repository control & contest readiness',
    ],
    ctaLabel: 'Read Roadmap',
    accent: 'sky',
    accentHex: '#22D3EE',
    iconName: 'book-open',
    bentoSpan: 'lg:col-span-6',
    repoUrl: 'https://github.com/rayaantasnim',
    modalTitle: 'Novice Onboarding Roadmap',
    modalDescription:
      'A structured vector created by Rayaan to streamline onboarding for beginner programmers into competitive programming mastery.',
    modalSpecs: [
      {
        label: '1. Workstation Setup',
        detail: 'Automated VS Code C++ & Python workstation config.',
        accentClass: 'text-cyan-400',
      },
      {
        label: '2. Compiler & Fast I/O',
        detail: 'GCC / G++ local compiler flags and fast I/O setup.',
        accentClass: 'text-blue-400',
      },
      {
        label: '3. Online Judges',
        detail: 'Online Judge setup (Codeforces, AtCoder, VJudge).',
        accentClass: 'text-purple-400',
      },
      {
        label: '4. Core Data Structures',
        detail: 'Basic Data Structure mastery (Vectors, Maps, Sets).',
        accentClass: 'text-emerald-400',
      },
    ],
    modalCloseLabel: 'Close Roadmap',
  },
];
