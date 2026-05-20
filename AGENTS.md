# AGENTS.md

## Project

Julius Kampmann portfolio site (React + Vite + Tailwind v4 + Framer Motion).

## Commands

```bash
npm run dev        # Dev server on :3000 (HMR can be disabled via DISABLE_HMR=true)
npm run build      # Production build via Vite
npm run lint       # TypeScript typecheck only (tsc --noEmit)
```

No test runner is configured.

## Architecture

- `src/main.tsx` → entry point, renders `<App />` into `#root`
- `src/App.tsx` → BrowserRouter + Layout (Navbar, Footer, ScrollProgress, AnimatePresence page transitions)
- `src/components/SharedUI.tsx` → Navbar, Footer, GlowCard, ScrollRevealText, ScrollZoomSection, PageHero
- `src/components/Hero.tsx` → Interactive3DHero + SimpleMobileHero (extracted from HomePage)
- `src/data/projects.ts` → project data shared between HomePage and WorkPage
- `src/data/caseStudies.ts` → case study data for CaseStudyPage
- `src/hooks/useSEO.ts` → useSEO hook + useMediaQuery hook
- `src/pages/` → HomePage, WorkPage, CaseStudyPage, AboutPage, ContactPage, NotFoundPage
- `skills.html` → standalone HTML file (NOT part of the React app)

## Key conventions

- **Tailwind v4** — uses `@import "tailwindcss"` and `@theme` block in `src/index.css`. No `tailwind.config.js`.
- **Framer Motion** — imported as `motion/react` (package name `motion`, not `framer-motion`)
- **Fonts** — Outfit (display) + Inter (sans). Loaded via Google Fonts CSS in `index.css`.
- **Color scheme** — Primary: blue-600/indigo-600. Dark hero (slate-900), light body (white). `mix-blend-difference` on Navbar text.
- **Animations** — All use `ease: [0.16, 1, 0.3, 1]` (custom cubic).
- **Page transitions** — AnimatePresence with fade (0.25s) on route changes, keyed by pathname.
- **Scroll progress** — 2px blue bar at top via `useScroll` + `useSpring` in App.tsx.

## Environment

- `.env` is gitignored. `.env.example` shows `GEMINI_API_KEY` and `APP_URL`.
- Vite config injects `GEMINI_API_KEY` at build time via `define`.
- HMR can be disabled: `DISABLE_HMR=true`.

## Responsive / Performance

- Mobile hero uses `SimpleMobileHero` (fade-in, no 3D) via `useMediaQuery('(min-width: 768px)')`. Desktop gets `Interactive3DHero`.
- Hero reduced to `180vh` (was 250vh) for faster content access.
- No custom cursor — standard browser cursor for better accessibility and performance.
- No vignette overlay — removed backdrop-blur for crisp text.
- No HUD elements in hero — removed for cleaner design.
- `will-change-transform` scoped to `md:` breakpoint where needed.

## Known issues

- Contact form uses `mailto:` fallback (no backend yet). Success message explains this honestly.
- `skills.html` is a standalone page not integrated into the React router.
- Footer links (Privacy, Imprint, LinkedIn, Instagram) point to `#` placeholders.
- React 19 + TS 5.8 `key` prop type inference bug — worked around by adding `key?: React.Key` to component props.