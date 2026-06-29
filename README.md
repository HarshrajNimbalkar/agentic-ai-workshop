# Agentic AI Workshop - HTML Presentation Generator

> [!TIP]
> **Getting started for the first time?** Follow the step-by-step instructions in the [setup.md](file:///Users/namanmukund/agentic-ai/setup.md) guide to configure your environment and run both the slides and the Python coding workspace.

A world-class interactive HTML presentation built for a **3-hour workshop on Agentic AI**. Inspired by high-end technology keynotes (OpenAI DevDay, Apple WWDC, Google I/O), it features dark-theme design, glassmorphism, responsive grid components, interactive SVG diagrams, and smooth layout-driven animations.

## Technical Stack

- **Core**: HTML5, CSS3 (CSS Variables, Flexbox, CSS Grid), Vanilla Javascript
- **Presentation Engine**: Reveal.js loaded via CDN
- **Development Tooling**: Vite for fast local hot-reload and slide dynamic loading

## Getting Started

### Prerequisites

You will need **Node.js** and **npm** installed to run the local server (required for loading slide chunks dynamically due to browser CORS policies).

### Installation & Run

1. Clone or navigate to the directory:
   ```bash
   cd agentic-ai-workshop
   ```
2. Install the development server dependencies:
   ```bash
   npm install
   ```
3. Start the local server:
   ```bash
   npm run dev
   ```
4. Open the displayed URL (usually `http://localhost:5173`) in your web browser.

---

## Slide Navigation & Control Keys

- **Next Slide / Fragment**: `Space`, `Right Arrow`, `Down Arrow`, or Click/Swipe.
- **Previous Slide / Fragment**: `Left Arrow`, `Up Arrow`, or Swipe.
- **Table of Contents Menu**: Click the Menu icon on the bottom navigation bar or press `M`.
- **Fullscreen Mode**: Click the Fullscreen icon on the bottom navigation bar or press `F`.
- **Presenter Mode / Speaker Notes**: Press `S` to open the presenter window with speaker notes and timings.
- **Overview Mode**: Press `Esc` to toggle the multi-slide layout grid.

## Presentation Structure

```
agentic-ai-workshop/
│
├── index.html            # Main presentation shell
├── package.json          # Server configurations
│
├── assets/
│   ├── css/
│   │   ├── theme.css        # Premium custom variables & typography
│   │   ├── presentation.css # Reveal.js UI integrations and overrides
│   │   ├── animations.css   # Custom motion and SVG path keyframes
│   │   └── components.css   # Card layouts, timelines, staircase components
│   │
│   ├── js/
│   │   ├── presentation.js  # Dynamically loads slide parts & inits Reveal
│   │   ├── navigation.js    # Custom TOC generator & key listener bounds
│   │   ├── diagrams.js      # SVG interactive pathways and flow animations
│   │   └── animations.js    # Hooking slide entry/exit animations to Reveal
│   │
│   └── icons/
│       └── icons.svg        # Standardized SVG icons sprite sheet
│
└── slides/
    └── part1.html        # Introduction to Agentic AI (Slides 1-8)
```
