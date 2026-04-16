---
name: security-check
description: "Quick security scan of the project"
---

# Security Check

Run a quick security scan against common vulnerabilities.

## Checks

1. **Secrets in code**: Grep for API keys, tokens, passwords in all `.ts`, `.tsx` files
   ```bash
   grep -rn --include="*.ts" --include="*.tsx" -E "(api_key|apikey|secret|password|token).*=.*['\"][a-zA-Z0-9]" . --exclude-dir=node_modules
   ```

2. **Env file exposure**: Verify `.env.local` is in `.gitignore`
   ```bash
   grep -q ".env.local" .gitignore && echo "OK: .env.local in gitignore" || echo "FAIL: .env.local NOT in gitignore"
   ```

3. **NEXT_PUBLIC leaks**: Check that no secrets use NEXT_PUBLIC_ prefix
   ```bash
   grep -rn "NEXT_PUBLIC_" .env.local | grep -viE "(url|app_url|site)" || echo "OK: No suspicious NEXT_PUBLIC vars"
   ```

4. **HTML injection**: Verify all email templates use `esc()` for user input
   ```bash
   grep -c "esc(" lib/resend.ts || echo "WARN: No HTML escaping found in email templates"
   ```

5. **ADF XML injection**: Verify `escapeXml()` is used in ADF builder
   ```bash
   grep -c "escapeXml" lib/adf.ts || echo "WARN: No XML escaping in ADF builder"
   ```

6. **Build check**: Verify TypeScript compiles clean
   ```bash
   npx next build 2>&1 | tail -5
   ```

## Output

Report findings grouped by severity: CRITICAL, HIGH, MEDIUM, LOW.
Suggest fixes for any issues found.
