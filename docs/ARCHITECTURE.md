# Architecture & Design System Specification

## Directory Architecture

```text
├── .github/
│   └── workflows/
│       └── ci.yml                 # Automated JS syntax & structural validation
├── assets/
│   ├── branding/                  # Core visual identity SVGs
│   │   ├── banner.svg
│   │   └── lanyard.svg
│   ├── ecosystems/                # Animated ecosystem cards (dark neon theme)
│   │   ├── arithmo-edge.svg
│   │   ├── idai-universe.svg
│   │   ├── olympiad-edge.svg
│   │   ├── primefactor-app.svg
│   │   └── plantipedia.svg
│   └── media/                     # Animated dividers & telemetry bars
│       ├── divider-cyber.svg
│       └── telemetry-bar.svg
├── src/                           # Portfolio styling & client runtime scripts
│   ├── design.js
│   ├── footer.css
│   ├── script.js
│   └── style.css
├── docs/
│   └── ARCHITECTURE.md            # Repository architecture specification
├── index.html                     # Root GitHub Pages & Express portfolio entry
├── server.js                      # Express static server (port 3000)
├── package.json
└── README.md                      # GitHub Profile showcase
```

## Design System Tokens

All vector assets in `assets/` adhere to a unified dark-mode cyberpunk design language:

- **Background Surfaces**: `#070B14`, `#090D16`, `#0B0F17`, `#0F172A`
- **Primary Accents**:
  - Cyan: `#38BDF8`
  - Purple: `#A855F7`
  - Emerald: `#10B981`
  - Amber: `#F59E0B`
- **Typography**: System sans-serif display headings paired with `monospace` telemetry labels.

## Deployment Compatibility

- **GitHub Pages**: `index.html`, `favicon.ico`, and verification artifacts remain at repository root so static hosting serves `/` directly with zero path rewrites.
- **Node.js / Express**: `server.js` serves the static root on `0.0.0.0:3000` with SPA fallback.
