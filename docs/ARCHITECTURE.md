# Enterprise Production Architecture & Design System

## Directory Structure

```text
├── .github/
│   ├── workflows/
│   │   ├── deploy-portfolio.yml     # Automated Vite build & GitHub Pages deployment
│   │   ├── snake-animation.yml      # Scheduled 12h contribution snake generator
│   │   └── code-quality.yml         # TypeScript & production build CI check
│   └── ISSUE_TEMPLATE/
│       ├── bug_report.yml
│       └── collaboration_request.yml
├── public/
│   ├── assets/
│   │   ├── branding/                # Core identity SVGs (banner.svg, lanyard.svg)
│   │   ├── ecosystems/              # 5 custom animated SVG ecosystem cards
│   │   └── media/                   # Dividers, telemetry bar, favicon
│   ├── favicon.ico
│   └── googlef88d19b67a8f9099.html
├── src/
│   ├── components/
│   │   ├── canvas/                  # Three.js WebGL hero particle wave & 3D node visualizer
│   │   ├── layout/                  # Floating glass navbar, mobile X-toggler & footer
│   │   ├── sections/                # Hero, Summary, Ecosystems, Skills, Telemetry, Contact
│   │   └── ui/                      # Framer Motion modals, 3D tilt cards, GSAP marquee
│   ├── data/                        # Structured ecosystems, skills, and profile data
│   ├── hooks/                       # Media query & scroll progress hooks
│   ├── styles/                      # Tailwind CSS v4 entry & glassmorphism utilities
│   ├── App.tsx                      # Main application with GSAP ScrollTrigger context
│   └── main.tsx                     # React root mount
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
├── server.js
└── README.md
```

## Tech Stack

- **React + TypeScript + Vite**: Modular component tree with `base: './'` for seamless GitHub Pages root or project-subpath deployment.
- **Tailwind CSS v4**: Deep space obsidian design system (`#05070D` canvas, `#0B0F19` glass surfaces, `#38BDF8` cyan, `#A855F7` purple, `#10B981` emerald).
- **Three.js / WebGL**: Interactive cursor/scroll-reactive particle wave background and interactive 3D icosahedron ecosystem visualizer with software WebGL guard and context-loss fallback.
- **GSAP + ScrollTrigger**: Kinetic hero entrances, horizontal domain marquee ticker, staggered bento grid reveals, and scrubbed orb parallax.
- **Framer Motion**: Shared `layoutId` pill transitions on navbar & tech stack filters, spring 3D tilt bento cards, and backdrop-blurred specification modals for all 6 ecosystems.
