# Testing Rules

## Build Verification
- Run `npx next build` before any commit — must pass with zero errors
- TypeScript errors are build-blockers, not warnings

## API Route Testing
- Test all 3 API routes with missing required fields → expect 400
- Test with valid payloads → expect 200 with `success: true`
- Test with invalid env vars → expect graceful error, not crash

## Component Testing
- All components must render without crashing when given default/empty props
- VehicleCard must handle missing equityEstimate gracefully
- CallFrame must handle missing conversationUrl with a clear error state
