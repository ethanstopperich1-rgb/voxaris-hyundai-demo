# CLAUDE.md — Voxaris Hyundai VIP Buyback Demo

## Project Overview

Next.js 16 App Router application — a personalized QR-code landing page for automotive dealership VIP buyback campaigns. Customers scan a mailer, land on a personalized hero page, and start a live AI video appraisal call with Anna (Tavus CVI persona).

## Stack

- **Framework**: Next.js 16 (App Router, TypeScript strict)
- **Styling**: Tailwind CSS v4 (`@theme inline` — no tailwind.config.ts)
- **Components**: shadcn/ui + custom components
- **Fonts**: Inter via `next/font/google`
- **Animation**: Framer Motion
- **Video**: Daily.js (CDN) via Tavus CVI
- **Email**: Resend
- **Deployment**: Vercel

## Architecture

```
app/
  page.tsx              — QR landing page (reads URL params)
  call/page.tsx         — Full-screen video call (Daily.js)
  confirmation/page.tsx — Post-call success/decline
  api/tavus/
    create-conversation/ — Creates Tavus conversation
    book-appointment/    — Sends emails (lead summary + ADF + customer confirmation)
    log-lead/            — Sends lead notification email
components/
  HeroSection.tsx       — Landing page hero
  VehicleCard.tsx       — Glass vehicle card with CTA
  CallFrame.tsx         — Daily.js video wrapper
  StatusBadge.tsx       — Call status indicator
  ConfirmationCard.tsx  — Post-call state
lib/
  types.ts              — Shared TypeScript types
  tavus.ts              — Tavus API client
  resend.ts             — Email templates and sending
  adf.ts                — ADF XML builder for CRM integration
```

## Running

```bash
npm run dev -- -p 3009
npm run build        # Type-check + production build
```

## Key IDs

- Tavus Persona: `p9d4bf60f4e5` (Anna)
- Tavus Replica: `rf4e9d9790f0`
- Agent Name: Anna

## Conventions

- Conventional commits: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`
- File naming: kebab-case for lib/API routes, PascalCase for components
- No `console.log` in production code — use `console.error` for error paths only
- All API routes return `{ success: boolean, error?: string, ...data }`
- URL params use snake_case: `first_name`, `dealership_name`, `qr_scan_id`
- Never expose API keys in client code — all secrets server-side only

## Behavioral Rules

- Always run `npx next build` before committing — zero errors required
- At 70% context usage, use `/compact`. At 90%, use `/clear`
- Prefer Edit over Write for existing files
- Never modify `.env.local` without asking first
- When in doubt, check `.claude/rules/` for project-specific guidance

## Closing Checklist

Before completing any task, verify:
1. [ ] All changed files listed
2. [ ] `npx next build` passes clean
3. [ ] No `console.log` left in production code
4. [ ] No secrets hardcoded anywhere
5. [ ] All user-facing strings escaped in email templates (`esc()`) and ADF XML (`escapeXml()`)
6. [ ] Commit message follows conventional format

## Slash Commands

- `/commit` — Generate conventional commit for staged changes
- `/pr` — Analyze changes and create structured PR
- `/security-check` — Quick security scan
- `/aidesigner` — Generate or refine UI designs with AIDesigner
