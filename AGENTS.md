# All Rewinds — project rules

## Stack
- Vite + React + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`) for styling
- framer-motion for animations
- react-router for client-side routing
- lucide-react for icons
- Static site, no backend; deployable on Vercel (static output)

## Folder structure (src/)
- `src/main.tsx` — entry, React Router router + theme provider
- `src/App.tsx` — routes
- `src/pages/` — route pages: Home, Category, Submit, About
- `src/components/` — shared UI components
- `src/contexts/` — ThemeContext, VisitedContext
- `src/data/rewinds.json` — Rewind entries (single source of truth)
- `src/lib/` — small helpers (github issue URL builder, localStorage keys)
- `src/types.ts` — TypeScript types

## Rules
1. **No invented data or URLs.** `src/data/rewinds.json` contains exactly 6 placeholder entries marked "EXAMPLE" with `url: "#"`. Real data is supplied later; never fabricate company names, URLs, or stats.
2. **Keep components small.** One responsibility per component; prefer composition over props drilling.
3. **Commit after each step** (scaffold, data, each route/page, styling, build).
4. Accessibility: keyboard focus visible, aria labels on buttons/links, `target="_blank"` links need `rel="noopener noreferrer"` and an accessible hint.
5. `target="_blank"` links open in a new tab; never navigate away from the site in the same tab.
6. Visited state lives in localStorage only; no backend.
