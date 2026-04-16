---
name: pr
description: "Create a well-structured PR for the current branch"
argument-hint: "[--draft]"
---

# Create Pull Request

Analyze changes and create a structured PR.

## Process

1. Run `git diff main..HEAD --stat` to see all changes
2. Calculate scope — count files, directories touched
3. Generate PR title: `<type>(<scope>): <description>`
4. Generate PR body with TLDR, description, and checklist
5. Execute `gh pr create`

## PR Body Template

```markdown
## TLDR
<!-- 2 lines max -->

## Changes
<!-- List of modifications -->

## Testing
- [ ] `npx next build` passes
- [ ] Landing page renders correctly (desktop + mobile)
- [ ] CTA button triggers Tavus conversation
- [ ] Call page loads Daily.js frame
- [ ] Confirmation page shows correct state

## Checklist
- [ ] No console.log in production code
- [ ] All email templates use `esc()` for user input
- [ ] No secrets in client-side code
- [ ] TypeScript strict — no `any` types
```

$ARGUMENTS
