# Security Rules

## Secrets
- Never commit `.env.local` or any file containing API keys
- All Tavus/Resend credentials must stay in env vars, never hardcoded
- No secrets in client components or `NEXT_PUBLIC_` vars (except app URL)
- Never log full API responses that may contain tokens

## Deny Paths
- Never read or write: `~/.ssh/**`, `~/.aws/**`, `**/.env*` (except .env.example)
- Never execute: `curl * | bash`, `ssh *`, `scp *`

## Input Validation
- All API routes must validate required fields before processing
- Never trust client-side URL params for security-sensitive operations
- Sanitize all user input before embedding in emails or ADF XML

## Tool Calls
- Tavus tool call parameters come from the AI model — validate before forwarding
- Never expose tool call internals to the end user
- Log tool call errors to console.error, never to the client response
