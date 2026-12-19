Rebuild the Fathom website (https://www.fathom.ai/) in my React project from these 12 captured sections, top to bottom. Match the captured look exactly: layout, spacing, fonts, colors, images, responsiveness and motion. Only adapt them to my brand if I ask.

Each section's ZIP is its complete source. For every section:

1. Download the ZIP of each section and copy its whole src/section/ folder into my project as src/sections/<folder>/. Copy every file in it (.jsx, .js, .css, .json, .svg, .html, images). Skip the rest of the ZIP: it is the Vite scaffold the capture was built in.
2. Render the sections in this order, each inside a wrapper with its own class:
```jsx
import AnnouncementAndNavigation from "./sections/announcement-and-navigation/App.jsx"
import "./sections/announcement-and-navigation/style.css"
import AiNotetakingHero from "./sections/ai-notetaking-hero/App.jsx"
import "./sections/ai-notetaking-hero/style.css"
import MeetingCaptureAnd from "./sections/meeting-capture-and/App.jsx"
import "./sections/meeting-capture-and/style.css"
import MoveWorkForwardFaster from "./sections/move-work-forward-faster/App.jsx"
import "./sections/move-work-forward-faster/style.css"
import FathomForTeamsAnd from "./sections/fathom-for-teams-and/App.jsx"
import "./sections/fathom-for-teams-and/style.css"
import ClarityMomentumAndEase from "./sections/clarity-momentum-and-ease/App.jsx"
import "./sections/clarity-momentum-and-ease/style.css"
import FathomTeamsWorkSmarter from "./sections/fathom-teams-work-smarter/App.jsx"
import "./sections/fathom-teams-work-smarter/style.css"
import MakeYourTeamUnstoppable from "./sections/make-your-team-unstoppable/App.jsx"
import "./sections/make-your-team-unstoppable/style.css"
import WorksWhereYouMeet from "./sections/works-where-you-meet/App.jsx"
import "./sections/works-where-you-meet/style.css"
import EveryTeamInFlow from "./sections/every-team-in-flow/App.jsx"
import "./sections/every-team-in-flow/style.css"
import StartTodayForFree from "./sections/start-today-for-free/App.jsx"
import "./sections/start-today-for-free/style.css"
import Footer from "./sections/footer/App.jsx"
import "./sections/footer/style.css"

export default () => (
  <>
    <div className="announcement-and-navigation-root"><AnnouncementAndNavigation /></div>
    <div className="ai-notetaking-hero-root"><AiNotetakingHero /></div>
    <div className="meeting-capture-and-root"><MeetingCaptureAnd /></div>
    <div className="move-work-forward-faster-root"><MoveWorkForwardFaster /></div>
    <div className="fathom-for-teams-and-root"><FathomForTeamsAnd /></div>
    <div className="clarity-momentum-and-ease-root"><ClarityMomentumAndEase /></div>
    <div className="fathom-teams-work-smarter-root"><FathomTeamsWorkSmarter /></div>
    <div className="make-your-team-unstoppable-root"><MakeYourTeamUnstoppable /></div>
    <div className="works-where-you-meet-root"><WorksWhereYouMeet /></div>
    <div className="every-team-in-flow-root"><EveryTeamInFlow /></div>
    <div className="start-today-for-free-root"><StartTodayForFree /></div>
    <div className="footer-root"><Footer /></div>
  </>
)
```
3. Install the npm packages the section files import that my project lacks.
4. Scope every section's CSS. This is required: each stylesheet sets global body, html and * rules and reuses class names (.primary, .hidden) that collide across sections. In each section's CSS files, wrap everything except @font-face and @keyframes in `@scope (.<folder>-root) { ... }`, change html, body and :root selectors to :scope, prefix @keyframes names (and their uses) with the folder name, and give each wrapper `isolation: isolate` so layers with a negative z-index stay above its background.
5. If my project uses Tailwind or another CSS reset, it strips browser defaults the section relies on (list markers, heading sizes, margins, img max-width). Restore them inside the wrapper, for example `:where(.<folder>-root) :where(ol, ul) { list-style: revert; margin: revert; padding: revert }`.
6. `?raw` imports (import markup from "./hero.html?raw") only work in Vite. Elsewhere, turn each such file into a JS module that exports its contents as a string, or use the bundler's raw loader.
7. In a TypeScript project, enable "allowJs" (or rename the .jsx files to .tsx). In Next.js, add "use client" to the section components and load them with next/dynamic and ssr: false if they touch window or document.
8. Open the page and compare each section with its screenshot side by side; fix every difference.

## 1. Announcement and navigation

Folder: src/sections/announcement-and-navigation/, wrapper class: announcement-and-navigation-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/01-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/01-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/01-section/preview.html

## 2. AI notetaking hero

Folder: src/sections/ai-notetaking-hero/, wrapper class: ai-notetaking-hero-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/02-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/02-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/02-section/preview.html

## 3. Meeting capture and summaries

Folder: src/sections/meeting-capture-and/, wrapper class: meeting-capture-and-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/03-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/03-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/03-section/preview.html

## 4. Move work forward faster

Folder: src/sections/move-work-forward-faster/, wrapper class: move-work-forward-faster-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/04-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/04-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/04-section/preview.html

## 5. Fathom for teams and individuals

Folder: src/sections/fathom-for-teams-and/, wrapper class: fathom-for-teams-and-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/05-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/05-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/05-section/preview.html

## 6. Clarity, Momentum and Ease

Folder: src/sections/clarity-momentum-and-ease/, wrapper class: clarity-momentum-and-ease-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/06-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/06-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/06-section/preview.html

## 7. Fathom teams work smarter

Folder: src/sections/fathom-teams-work-smarter/, wrapper class: fathom-teams-work-smarter-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/07-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/07-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/07-section/preview.html

## 8. Make your team unstoppable

Folder: src/sections/make-your-team-unstoppable/, wrapper class: make-your-team-unstoppable-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/08-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/08-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/08-section/preview.html

## 9. Works where you meet

Folder: src/sections/works-where-you-meet/, wrapper class: works-where-you-meet-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/09-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/09-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/09-section/preview.html

## 10. Every team in flow

Folder: src/sections/every-team-in-flow/, wrapper class: every-team-in-flow-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/10-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/10-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/10-section/preview.html

## 11. Start today for free

Folder: src/sections/start-today-for-free/, wrapper class: start-today-for-free-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/11-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/11-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/11-section/preview.html

## 12. Footer

Folder: src/sections/footer/, wrapper class: footer-root
Source ZIP: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/12-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/12-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/7828aa1876b8a8de7b76832300814b8302329b4ec1935331292ec15589fd6a10/12-section/preview.html

If you cannot download these URLs, ask me to attach the ZIPs. Do not invent missing source or assets.