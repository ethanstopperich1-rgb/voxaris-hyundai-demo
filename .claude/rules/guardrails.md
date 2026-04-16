# Project Guardrails

## Commit Workflow
- Conventional commits: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`
- Build must pass before commit (`npx next build`)
- No force-pushes to main

## Architecture
- 3 pages, 3 API routes, 5 components — keep it flat
- No database — stateless by design
- All state flows through URL params between pages
- Tool calls forwarded from Daily.js → API routes → email pipeline

## Code Style
- PascalCase components, kebab-case lib/routes
- TypeScript strict — no `any`
- Tailwind v4 — `@theme inline`, no config file

## Design System
- Background: #0a0f1e
- Primary: #2563eb
- Success: #16a34a / #34C759
- Card: rgba(15,23,42,0.85) with backdrop-blur
- Border: rgba(255,255,255,0.1)
- Muted text: #94a3b8
- Subtle text: #64748b
- Font: Inter, weights 200-700
- Glass card utility: `.glass-card` in globals.css

## Do Not
- Add a database
- Store PII in localStorage or cookies
- Expose Tavus/Resend keys to the client
- Use `text-center` on the hero section
- Add new npm dependencies without justification
