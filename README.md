# Find Your Rewind

**Every Rewind 2026, in one place.**  
A fast, static directory of year-end Rewind, Wrapped, and Year-in-Review pages from developer tools, coding platforms, and tech ecosystems — built so you can find yours and tick them off as you go.

Live at **https://find-your-rewind.web.app**

![Find Your Rewind Hero](screenshots/home-1440-hero.png)

## Features

- **Instant Search & Keyboard Shortcuts** — Press `/` or `Cmd/Ctrl + K` from anywhere to focus the query bar and filter by brand, title, tagline, or category.
- **Category Views & Sorting** — Filter by `Dev tools`, `Coding`, `Platforms`, and `Community` on `/` or dedicated `/c/:category` routes, with `Newest` and `A to Z` sorting plus a `Hide visited` toggle.
- **Local Progress Tracking** — Mark cards `Visited` (or open any Rewind) to track your progress in `localStorage`. Zero backend, zero accounts, zero tracking.
- **Live Submission Builder (`/submit`)** — Pre-fill a GitHub issue with live URL validation and a real-time preview of how the card will render.
- **Automated Intake & Link Auditing** — Built-in scripts (`add-rewinds` and `check-links`) verify live endpoints, follow redirects, reject homepages/login walls, and prevent duplicates.

![Find Your Rewind Directory Grid](screenshots/home-1440-grid-top.png)

## Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with CSS design tokens in `src/styles/tokens.css`
- **Routing:** `react-router-dom` (`/`, `/c/:category`, `/submit`, `/about`, and a custom `404` route)
- **Icons & Motion:** `lucide-react` & `framer-motion` (respecting `prefers-reduced-motion`)

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check and build for production (outputs to dist/)
npm run build

# Lint with oxlint
npm run lint
```

## Project Structure

```text
├── data/
│   └── incoming.txt            # Line-by-line intake queue (Name | URL | optional category)
├── public/
│   ├── logos/                  # Optional local logo overrides (/logos/{id}.svg or .png)
│   └── tiles/                  # Generated tile assets (via prebuild)
├── scripts/
│   ├── add-rewinds.mjs         # Validates incoming.txt and appends verified entries
│   ├── check-links.mjs         # Audits all URLs for redirects, homepages, and dead links
│   └── generate-tiles.mjs      # Generates tile images for featured entries
└── src/
    ├── components/             # Card, FilterChips, Logo, DitherCanvas, ProgressBar, sections/
    ├── contexts/               # VisitedContext (localStorage persistence)
    ├── data/
    │   └── rewinds.json        # Single source of truth for Rewind entries
    ├── lib/                    # Category color map & GitHub issue URL builder
    ├── pages/                  # Home, Category, Submit, About, NotFound
    ├── styles/
    │   └── tokens.css          # Theme tokens, grid/grain textures, panel rules
    └── config.ts               # Repository owner/name configuration
```

## Adding & Auditing Rewinds

### 1. Intake Queue (`npm run add-rewinds`)

Add one entry per line to `data/incoming.txt`:

```text
Name | URL | optional category
```

Then run:

```bash
npm run add-rewinds
```

The script fetches each URL (following redirects with a 10s timeout), rejects dead links, homepages (`/`), generic login redirects, non-2026 recap pages, and duplicates, then writes verified entries into `src/data/rewinds.json` with `addedOn` set to today's date.

### 2. Link Audit (`npm run check-links`)

Verify all entries in `src/data/rewinds.json` for HTTP status, redirect targets, and homepage/login flags:

```bash
npm run check-links
```

### 3. Custom Logos

Logos are fetched from `logoDomain` (or the entry's host when not a generic hosting domain). To override an entry's logo with a crisp vector or custom asset, add a file to `public/logos/` and set `"logo": "/logos/{id}.svg"` on that entry in `src/data/rewinds.json`.

## Deployment

This is a static Vite application with no backend. Deploy the `dist/` output from `npm run build` to Vercel, Netlify, or any static host (client-side routes can rewrite to `/index.html`).

## License

See [LICENSE](LICENSE).  
*Not affiliated with any of the companies or tools listed.*
