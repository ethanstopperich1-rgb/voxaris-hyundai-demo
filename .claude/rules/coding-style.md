# Coding Style

## TypeScript
- Strict mode enabled — no `any` types, no type assertions without justification
- Prefer `interface` over `type` for object shapes
- Use `as const` for literal type narrowing (e.g., framer-motion ease values)
- Explicit return types on exported functions

## React / Next.js
- `'use client'` directive on all components using hooks, state, or browser APIs
- Wrap `useSearchParams()` in `<Suspense>` at the page level
- No prop drilling beyond 2 levels — lift state or use context
- Prefer composition over configuration in components

## Tailwind CSS v4
- Use `@theme inline {}` for design tokens — no tailwind.config.ts
- Custom animations go in `globals.css` with `@keyframes`
- Prefer inline Tailwind classes over CSS modules
- Glass-morphism: use `.glass-card` utility class from globals.css

## Naming
- Components: PascalCase (`HeroSection.tsx`)
- Lib files: kebab-case (`tavus.ts`, `adf.ts`)
- API routes: kebab-case directories (`book-appointment/route.ts`)
- CSS classes: kebab-case for custom utilities (`.glass-card`, `.animate-cta-pulse`)

## Design Quality (Anti-Slop)

Adopted from Anthropic's frontend-design skill. This project has a bold aesthetic direction — dark luxury automotive with Genesis-inspired minimalism. Maintain it.

### DO
- Commit to the dark navy + blue accent palette — no half-measures
- Use Inter at distinctive weights (200 for labels, 400 for body, 700–800 for headlines)
- One well-orchestrated page load with staggered reveals > scattered micro-interactions
- Generous negative space — the page must breathe
- Glass-morphism with intent: `backdrop-blur`, subtle borders, internal highlights
- CSS variables for every design token — no magic hex values scattered in JSX
- Cinematic background imagery with heavy darkening overlays (brightness 0.2)

### NEVER
- Use generic fonts (Arial, Roboto, system-ui alone)
- Default to purple gradients on white backgrounds
- Create cookie-cutter card layouts that could be any SaaS landing page
- Add animations without purpose — every motion must serve a goal
- Use `text-center` on the hero section (left-aligned is the design direction)
- Overuse blur effects — one glass card is elegant, five is noise
