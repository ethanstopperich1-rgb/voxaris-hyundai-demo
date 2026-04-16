---
name: commit
description: "Generate a conventional commit message for staged changes"
argument-hint: "[message]"
---

# Conventional Commit

Generate a conventional commit for staged changes in the Hyundai demo project.

## Instructions

1. Run `git diff --cached` to see staged changes
2. Analyze the nature of changes
3. Generate a commit message following conventional format

## Format

```
<type>(<scope>): <subject>

[optional body]
```

### Types
- `feat`: New feature or component
- `fix`: Bug fix
- `docs`: Documentation (CLAUDE.md, rules, contexts)
- `style`: Formatting, CSS, design changes
- `refactor`: Code restructuring without functional change
- `perf`: Performance improvement
- `test`: Adding tests
- `chore`: Build, deps, config

### Scopes
- `hero`: HeroSection / VehicleCard
- `call`: CallFrame / call page
- `api`: API routes (create-conversation, book-appointment, log-lead)
- `email`: Resend templates, ADF builder
- `tavus`: Tavus API client
- `ui`: Shared components, globals.css
- `config`: ECC rules, hooks, CLAUDE.md

### Rules
- Subject: imperative mood, no period, max 50 chars
- Body: explain WHAT and WHY, not HOW

## Execution

After analyzing staged changes, suggest a commit message.
Ask for confirmation before executing `git commit`.

$ARGUMENTS
