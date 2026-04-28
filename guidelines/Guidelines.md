# Rabbitt Engineering Guidelines

## Code Quality

- All pull requests must pass `npm run check` before merge.
- No committed debug artifacts (`console.log`, `debugger`) in production code.
- Prefer clear component composition over deeply nested logic.
- Keep reusable UI logic in `src/app/components` and shared hooks in `src/app/hooks`.

## Repository Hygiene

- Do not commit generated build artifacts from `dist/`.
- Keep dependency manager consistent with project docs and lockfile.
- Every change should include an accurate and minimal commit message.

## Testing and Validation

- New interactive behavior should include test coverage where practical.
- Type checking is required for all TS/TSX changes.
- Build output must succeed on a clean environment.

## Security

- Never commit credentials, secrets, tokens, or private keys.
- Environment values belong in `.env` files and must stay out of git.
- Review dependencies regularly and address high/critical vulnerabilities immediately.

## Accessibility and UX

- Interactive elements must remain keyboard accessible.
- Maintain semantic structure and readable contrast in both themes.
- Respect reduced-motion preferences for heavy animations.
