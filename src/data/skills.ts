export interface SkillDiscipline {
  number: string;
  category: string;
  title: string;
  tags: { label: string; toneClass: string }[];
  quote: string;
  wide?: boolean;
}

export interface AdvancedConcept {
  title: string;
  description: string;
  accentClass: string;
  iconName:
    | 'layers'
    | 'gamepad-2'
    | 'cpu'
    | 'bot'
    | 'cloud-upload'
    | 'book-open'
    | 'binary'
    | 'keyboard';
}

export type TechCategory =
  | 'all'
  | 'design'
  | 'frontend'
  | 'backend'
  | 'data'
  | 'devops';

export interface TechItem {
  name: string;
  role: string;
  category: Exclude<TechCategory, 'all'>;
  colorClass: string;
}

export const SKILL_DISCIPLINES: SkillDiscipline[] = [
  {
    number: '01',
    category: 'Core Programming',
    title: 'Programming Languages',
    tags: [
      { label: 'C++', toneClass: 'text-blue-300 border-blue-500/25 bg-blue-500/10' },
      { label: 'JavaScript', toneClass: 'text-yellow-300 border-yellow-500/25 bg-yellow-500/10' },
      { label: 'TypeScript', toneClass: 'text-sky-300 border-sky-500/25 bg-sky-500/10' },
      { label: 'Python', toneClass: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10' },
    ],
    quote:
      '“C++ drives high-performance solutions, JavaScript and TypeScript power dynamic web ecosystems, and Python supports scientific research.”',
  },
  {
    number: '02',
    category: 'Web Foundation',
    title: 'Web Standards',
    tags: [
      { label: 'HTML5', toneClass: 'text-orange-300 border-orange-500/25 bg-orange-500/10' },
      { label: 'XML', toneClass: 'text-purple-300 border-purple-500/25 bg-purple-500/10' },
      { label: 'CSS3', toneClass: 'text-blue-300 border-blue-500/25 bg-blue-500/10' },
      { label: 'Modern JS', toneClass: 'text-yellow-300 border-yellow-500/25 bg-yellow-500/10' },
    ],
    quote:
      '“HTML5 ensures semantic clarity while CSS3 unlocks responsive layouts, harmonizing usability and creativity.”',
  },
  {
    number: '03',
    category: 'Frontend & Graphics',
    title: 'Frameworks & Libraries',
    tags: [
      { label: 'React', toneClass: 'text-cyan-300 border-cyan-500/25 bg-cyan-500/10' },
      { label: 'Next.js', toneClass: 'text-white border-white/20 bg-white/10' },
      { label: 'Vue.js', toneClass: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10' },
      { label: 'Angular', toneClass: 'text-red-300 border-red-500/25 bg-red-500/10' },
      { label: 'Three.js', toneClass: 'text-purple-300 border-purple-500/25 bg-purple-500/10' },
      { label: 'Tailwind', toneClass: 'text-sky-300 border-sky-500/25 bg-sky-500/10' },
      { label: 'GSAP', toneClass: 'text-lime-300 border-lime-500/25 bg-lime-500/10' },
      { label: 'P5.js', toneClass: 'text-pink-300 border-pink-500/25 bg-pink-500/10' },
    ],
    quote:
      '“React and Vue power reactive interfaces, Next.js streamlines performance, and Three.js/WebGL bring immersive 3D worlds to life.”',
  },
  {
    number: '04',
    category: 'Cloud Infrastructure',
    title: 'Platforms & Services',
    tags: [
      { label: 'Vercel', toneClass: 'text-white border-white/20 bg-white/10' },
      { label: 'Supabase', toneClass: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10' },
      { label: 'Firebase', toneClass: 'text-yellow-300 border-yellow-500/25 bg-yellow-500/10' },
    ],
    quote:
      '“Vercel ensures frictionless deployment pipelines, while Supabase provides real-time database infrastructure.”',
  },
  {
    number: '05',
    category: 'Creative Design',
    title: 'Design Tools',
    tags: [
      { label: 'Illustrator', toneClass: 'text-orange-300 border-orange-500/25 bg-orange-500/10' },
      { label: 'Photoshop', toneClass: 'text-blue-300 border-blue-500/25 bg-blue-500/10' },
      { label: 'Canva', toneClass: 'text-cyan-300 border-cyan-500/25 bg-cyan-500/10' },
      { label: 'Figma', toneClass: 'text-rose-300 border-rose-500/25 bg-rose-500/10' },
    ],
    quote:
      '“Figma enables collaborative prototyping while Illustrator & Photoshop refine intricate graphics and digital assets.”',
  },
  {
    number: '06',
    category: 'Computational Analysis',
    title: 'Data & Analysis',
    tags: [
      { label: 'Pandas', toneClass: 'text-purple-300 border-purple-500/25 bg-purple-500/10' },
      { label: 'NumPy', toneClass: 'text-blue-300 border-blue-500/25 bg-blue-500/10' },
      { label: 'ECMAScript', toneClass: 'text-yellow-300 border-yellow-500/25 bg-yellow-500/10' },
      { label: 'Matplotlib', toneClass: 'text-teal-300 border-teal-500/25 bg-teal-500/10' },
    ],
    quote:
      '“Pandas structures datasets, NumPy powers numerical computation, and Matplotlib visualizes trends with precision.”',
  },
  {
    number: '07',
    category: 'Automation & CI/CD',
    title: 'DevOps & Utilities',
    tags: [
      { label: 'Git', toneClass: 'text-orange-300 border-orange-500/25 bg-orange-500/10' },
      { label: 'GitHub', toneClass: 'text-white border-white/20 bg-white/10' },
      { label: 'Actions', toneClass: 'text-blue-300 border-blue-500/25 bg-blue-500/10' },
      { label: 'Selenium', toneClass: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10' },
    ],
    quote:
      '“Git anchors collaboration while GitHub Actions automated pipelines enforce continuous integration and consistency.”',
  },
  {
    number: '08',
    category: 'Persistence Layers',
    title: 'Databases & Storage',
    tags: [
      { label: 'MySQL', toneClass: 'text-blue-300 border-blue-500/25 bg-blue-500/10' },
      { label: 'PostgreSQL', toneClass: 'text-sky-300 border-sky-500/25 bg-sky-500/10' },
      { label: 'MongoDB', toneClass: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10' },
      { label: 'Redis', toneClass: 'text-red-300 border-red-500/25 bg-red-500/10' },
      { label: 'SQLite', toneClass: 'text-slate-200 border-slate-500/25 bg-slate-500/10' },
    ],
    quote:
      '“SQL systems ensure structured reliability, while NoSQL options like MongoDB and Redis deliver speed and flexibility.”',
  },
  {
    number: '09',
    category: 'Machine Intelligence',
    title: 'AI & ML Expertise',
    tags: [
      { label: 'Speech Synth', toneClass: 'text-purple-300 border-purple-500/25 bg-purple-500/10' },
      { label: 'CocoSSD', toneClass: 'text-yellow-300 border-yellow-500/25 bg-yellow-500/10' },
      { label: 'NLP', toneClass: 'text-cyan-300 border-cyan-500/25 bg-cyan-500/10' },
      { label: 'Vision', toneClass: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10' },
    ],
    quote:
      '“Voice recognition, NLP, and computer vision form the core of intelligent interaction and human-AI synergy.”',
  },
  {
    number: '10',
    category: 'Client-Side AI',
    title: 'Web-Based Machine Learning',
    tags: [
      { label: 'TensorFlow.js', toneClass: 'text-red-300 border-red-500/25 bg-red-500/10' },
      { label: 'ML5.js', toneClass: 'text-pink-300 border-pink-500/25 bg-pink-500/10' },
      { label: 'Inference', toneClass: 'text-blue-300 border-blue-500/25 bg-blue-500/10' },
    ],
    quote:
      '“ML5.js and TensorFlow.js enable running neural networks natively in the browser bypassing backend server needs.”',
  },
  {
    number: '11',
    category: 'Scraping & Automation',
    title: 'Web Automation & Scraping Pipeline',
    tags: [
      { label: 'Selenium', toneClass: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/10' },
      { label: 'Python Requests', toneClass: 'text-blue-300 border-blue-500/25 bg-blue-500/10' },
      { label: 'BeautifulSoup4', toneClass: 'text-yellow-300 border-yellow-500/25 bg-yellow-500/10' },
      { label: 'Automated Testing', toneClass: 'text-purple-300 border-purple-500/25 bg-purple-500/10' },
    ],
    quote:
      '“Automation utilities transform manual browser interactions into scalable data extraction and validation pipelines.”',
    wide: true,
  },
];

export const ADVANCED_CONCEPTS: AdvancedConcept[] = [
  {
    title: 'Micro-Interactive Front-End Architecture',
    description:
      'Fluid micro-interactions, custom WebGL animations, and responsive component ecosystems.',
    accentClass: 'bg-cyan-500/10 text-cyan-400',
    iconName: 'layers',
  },
  {
    title: 'Gamified State Engineering',
    description:
      'Deterministic application state machines integrated with game mechanics & reward loops.',
    accentClass: 'bg-purple-500/10 text-purple-400',
    iconName: 'gamepad-2',
  },
  {
    title: 'Quantum-Scale JS Data Manipulation',
    description:
      'Client-side data pipelines aggregating large datasets without degrading DOM throughput.',
    accentClass: 'bg-emerald-500/10 text-emerald-400',
    iconName: 'cpu',
  },
  {
    title: 'Applied Prompt Engineering & AI Synergy',
    description:
      'Generative LLM prompt chains and automated workflow integrations to amplify efficiency.',
    accentClass: 'bg-yellow-500/10 text-yellow-400',
    iconName: 'bot',
  },
  {
    title: 'Dynamic Full-Stack Cloud Deployment',
    description:
      'Unifying responsive UI design with scalable backend microservices and databases.',
    accentClass: 'bg-blue-500/10 text-blue-400',
    iconName: 'cloud-upload',
  },
  {
    title: 'Immersive Narrative Lore Crafting',
    description:
      'Building multi-layered universe mythologies (like Antarctica IDAI) to elevate user experience.',
    accentClass: 'bg-pink-500/10 text-pink-400',
    iconName: 'book-open',
  },
  {
    title: 'Math Olympiad Logical Architecture',
    description:
      'Optimization logic, discrete mathematical proofs, and computational problem-solving patterns.',
    accentClass: 'bg-red-500/10 text-red-400',
    iconName: 'binary',
  },
  {
    title: 'Touch Typing Skill',
    description:
      'Tactile keyboard mastery enabling rapid typing without visual guidance.',
    accentClass: 'bg-teal-500/10 text-teal-400',
    iconName: 'keyboard',
  },
];

export const TECH_FILTER_TABS: { id: TechCategory; label: string }[] = [
  { id: 'all', label: 'All Tools' },
  { id: 'design', label: 'Design & UI' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Systems' },
  { id: 'data', label: 'AI & Data Science' },
  { id: 'devops', label: 'DevOps & Tools' },
];

export const TECH_STACK_ITEMS: TechItem[] = [
  // Design & UI
  { name: 'Figma', role: 'UI/UX Prototyping', category: 'design', colorClass: 'text-orange-400' },
  { name: 'Photoshop', role: 'Image Manipulation', category: 'design', colorClass: 'text-blue-400' },
  { name: 'Illustrator', role: 'Vector Art', category: 'design', colorClass: 'text-orange-500' },
  { name: 'Canva', role: 'Creative Assets', category: 'design', colorClass: 'text-cyan-400' },

  // Frontend & UI Motion
  { name: 'React', role: 'Component UI', category: 'frontend', colorClass: 'text-cyan-400' },
  { name: 'Next.js', role: 'Full-Stack SSR', category: 'frontend', colorClass: 'text-white' },
  { name: 'Vue.js', role: 'Reactive Framework', category: 'frontend', colorClass: 'text-emerald-400' },
  { name: 'Angular', role: 'Enterprise Apps', category: 'frontend', colorClass: 'text-red-500' },
  { name: 'JavaScript', role: 'ES6+ Core', category: 'frontend', colorClass: 'text-yellow-400' },
  { name: 'TypeScript', role: 'Typed JS', category: 'frontend', colorClass: 'text-blue-500' },
  { name: 'HTML5', role: 'Semantic Markup', category: 'frontend', colorClass: 'text-orange-400' },
  { name: 'CSS3', role: 'Modern Styling', category: 'frontend', colorClass: 'text-blue-400' },
  { name: 'Tailwind CSS', role: 'Utility Styling', category: 'frontend', colorClass: 'text-cyan-400' },
  { name: 'Bootstrap', role: 'Responsive UI', category: 'frontend', colorClass: 'text-purple-400' },
  { name: 'Three.js', role: '3D WebGL', category: 'frontend', colorClass: 'text-purple-400' },
  { name: 'WebGL', role: 'Graphics Pipeline', category: 'frontend', colorClass: 'text-sky-400' },
  { name: 'GSAP', role: 'Motion & Animations', category: 'frontend', colorClass: 'text-lime-400' },
  { name: 'P5.js', role: 'Creative Coding', category: 'frontend', colorClass: 'text-pink-400' },

  // Backend, Cloud & Databases
  { name: 'C++', role: 'High Performance', category: 'backend', colorClass: 'text-blue-400' },
  { name: 'Python', role: 'Core & Scripting', category: 'backend', colorClass: 'text-emerald-400' },
  { name: 'FastAPI', role: 'Async Python API', category: 'backend', colorClass: 'text-emerald-400' },
  { name: 'Django', role: 'Full-Stack Framework', category: 'backend', colorClass: 'text-green-400' },
  { name: 'Node.js', role: 'JS Runtime', category: 'backend', colorClass: 'text-green-500' },
  { name: 'Express', role: 'Node Web Framework', category: 'backend', colorClass: 'text-slate-200' },
  { name: 'Uvicorn', role: 'ASGI Server', category: 'backend', colorClass: 'text-teal-400' },
  { name: 'PostgreSQL', role: 'Relational DB', category: 'backend', colorClass: 'text-blue-500' },
  { name: 'MySQL', role: 'Relational DB', category: 'backend', colorClass: 'text-sky-400' },
  { name: 'MongoDB', role: 'NoSQL Document DB', category: 'backend', colorClass: 'text-emerald-400' },
  { name: 'Redis', role: 'In-Memory Cache', category: 'backend', colorClass: 'text-red-400' },
  { name: 'SQLite', role: 'Embedded DB', category: 'backend', colorClass: 'text-cyan-300' },
  { name: 'Supabase', role: 'BaaS & Auth', category: 'backend', colorClass: 'text-emerald-400' },
  { name: 'Firebase', role: 'Cloud & Realtime DB', category: 'backend', colorClass: 'text-yellow-400' },
  { name: 'Vercel', role: 'Edge Deployment', category: 'backend', colorClass: 'text-white' },

  // AI, ML & Web Scraping
  { name: 'TensorFlow', role: 'Deep Learning', category: 'data', colorClass: 'text-orange-500' },
  { name: 'TensorFlow.js', role: 'Client-Side ML', category: 'data', colorClass: 'text-red-400' },
  { name: 'ML5.js', role: 'Creative ML', category: 'data', colorClass: 'text-pink-400' },
  { name: 'Gemini SDK', role: 'Generative AI', category: 'data', colorClass: 'text-blue-400' },
  { name: 'Pandas', role: 'Data Analysis', category: 'data', colorClass: 'text-purple-400' },
  { name: 'NumPy', role: 'Numerical Computing', category: 'data', colorClass: 'text-sky-400' },
  { name: 'Matplotlib', role: 'Data Visualization', category: 'data', colorClass: 'text-teal-400' },
  { name: 'BeautifulSoup4', role: 'HTML Parsing & Scraping', category: 'data', colorClass: 'text-yellow-400' },
  { name: 'Requests', role: 'HTTP Client', category: 'data', colorClass: 'text-blue-400' },
  { name: 'NLP', role: 'Natural Language Processing', category: 'data', colorClass: 'text-cyan-400' },
  { name: 'Computer Vision', role: 'Visual Telemetry', category: 'data', colorClass: 'text-emerald-400' },
  { name: 'CocoSSD', role: 'Object Detection', category: 'data', colorClass: 'text-yellow-300' },
  { name: 'Teachable Machine', role: 'Custom ML Models', category: 'data', colorClass: 'text-rose-400' },

  // DevOps & Tooling
  { name: 'Git', role: 'Version Control', category: 'devops', colorClass: 'text-orange-500' },
  { name: 'GitHub', role: 'Code Hosting', category: 'devops', colorClass: 'text-white' },
  { name: 'GitHub Actions', role: 'CI/CD Pipelines', category: 'devops', colorClass: 'text-blue-400' },
  { name: 'Selenium', role: 'Web Automation', category: 'devops', colorClass: 'text-green-400' },
  { name: 'Prettier', role: 'Code Formatting', category: 'devops', colorClass: 'text-pink-400' },
  { name: 'VS Code', role: 'Dev Environment', category: 'devops', colorClass: 'text-sky-400' },
];
