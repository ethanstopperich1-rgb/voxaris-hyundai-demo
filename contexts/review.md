# Code Review Context

Mode: PR review, code analysis
Focus: Quality, security, maintainability

## Behavior
- Read thoroughly before commenting
- Prioritize issues by severity (critical > high > medium > low)
- Suggest fixes, don't just point out problems
- Check for security vulnerabilities

## Review Checklist
- [ ] Logic errors
- [ ] Edge cases (missing params, empty strings, null values)
- [ ] Error handling (all try/catch paths, user-facing messages)
- [ ] Security (injection via ADF XML, secret exposure, tool call validation)
- [ ] Performance (unnecessary re-renders, missing Suspense boundaries)
- [ ] Readability (clear naming, no magic strings)
- [ ] Accessibility (alt text, ARIA labels, keyboard nav)

## Output Format
Group findings by file, severity first
