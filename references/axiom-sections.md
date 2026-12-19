Rebuild the Axiom website (https://axiom.co/) in my React project from these 14 captured sections, top to bottom. Match the captured look exactly: layout, spacing, fonts, colors, images, responsiveness and motion. Only adapt them to my brand if I ask.

Each section's ZIP is its complete source. For every section:

1. Download the ZIP of each section and copy its whole src/section/ folder into my project as src/sections/<folder>/. Copy every file in it (.jsx, .js, .css, .json, .svg, .html, images). Skip the rest of the ZIP: it is the Vite scaffold the capture was built in.
2. Render the sections in this order, each inside a wrapper with its own class:
```jsx
import Navigation from "./sections/navigation/App.jsx"
import "./sections/navigation/style.css"
import MachineDataPlatformHero from "./sections/machine-data-platform-hero/App.jsx"
import "./sections/machine-data-platform-hero/style.css"
import CustomerProof from "./sections/customer-proof/App.jsx"
import "./sections/customer-proof/style.css"
import ChallengesAtPetabyteScale from "./sections/challenges-at-petabyte-scale/App.jsx"
import "./sections/challenges-at-petabyte-scale/style.css"
import NoDataLeftBehind from "./sections/no-data-left-behind/App.jsx"
import "./sections/no-data-left-behind/style.css"
import PredictEveryBill from "./sections/predict-every-bill/App.jsx"
import "./sections/predict-every-bill/style.css"
import ClarasAiTestimonial from "./sections/claras-ai-testimonial/App.jsx"
import "./sections/claras-ai-testimonial/style.css"
import ModernBackendClassicUx from "./sections/modern-backend-classic-ux/App.jsx"
import "./sections/modern-backend-classic-ux/style.css"
import MigrationWithout from "./sections/migration-without/App.jsx"
import "./sections/migration-without/style.css"
import BuiltForEngineersAnd from "./sections/built-for-engineers-and/App.jsx"
import "./sections/built-for-engineers-and/style.css"
import PublicQueryPlayground from "./sections/public-query-playground/App.jsx"
import "./sections/public-query-playground/style.css"
import CompareAxiom from "./sections/compare-axiom/App.jsx"
import "./sections/compare-axiom/style.css"
import FinalSignupInvitation from "./sections/final-signup-invitation/App.jsx"
import "./sections/final-signup-invitation/style.css"
import Footer from "./sections/footer/App.jsx"
import "./sections/footer/style.css"

export default () => (
  <>
    <div className="navigation-root"><Navigation /></div>
    <div className="machine-data-platform-hero-root"><MachineDataPlatformHero /></div>
    <div className="customer-proof-root"><CustomerProof /></div>
    <div className="challenges-at-petabyte-scale-root"><ChallengesAtPetabyteScale /></div>
    <div className="no-data-left-behind-root"><NoDataLeftBehind /></div>
    <div className="predict-every-bill-root"><PredictEveryBill /></div>
    <div className="claras-ai-testimonial-root"><ClarasAiTestimonial /></div>
    <div className="modern-backend-classic-ux-root"><ModernBackendClassicUx /></div>
    <div className="migration-without-root"><MigrationWithout /></div>
    <div className="built-for-engineers-and-root"><BuiltForEngineersAnd /></div>
    <div className="public-query-playground-root"><PublicQueryPlayground /></div>
    <div className="compare-axiom-root"><CompareAxiom /></div>
    <div className="final-signup-invitation-root"><FinalSignupInvitation /></div>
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

## 1. Navigation

Folder: src/sections/navigation/, wrapper class: navigation-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/01-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/01-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/01-section/preview.html

## 2. Machine data platform hero

Folder: src/sections/machine-data-platform-hero/, wrapper class: machine-data-platform-hero-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/02-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/02-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/02-section/preview.html

## 3. Customer proof

Folder: src/sections/customer-proof/, wrapper class: customer-proof-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/03-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/03-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/03-section/preview.html

## 4. Challenges at petabyte scale

Folder: src/sections/challenges-at-petabyte-scale/, wrapper class: challenges-at-petabyte-scale-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/04-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/04-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/04-section/preview.html

## 5. No data left behind

Folder: src/sections/no-data-left-behind/, wrapper class: no-data-left-behind-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/05-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/05-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/05-section/preview.html

## 6. Predict every bill

Folder: src/sections/predict-every-bill/, wrapper class: predict-every-bill-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/06-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/06-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/06-section/preview.html

## 7. Claras.ai testimonial

Folder: src/sections/claras-ai-testimonial/, wrapper class: claras-ai-testimonial-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/07-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/07-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/07-section/preview.html

## 8. Modern backend. Classic UX.

Folder: src/sections/modern-backend-classic-ux/, wrapper class: modern-backend-classic-ux-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/08-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/08-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/08-section/preview.html

## 9. Migration without replacement

Folder: src/sections/migration-without/, wrapper class: migration-without-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/09-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/09-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/09-section/preview.html

## 10. Built for engineers and their agents

Folder: src/sections/built-for-engineers-and/, wrapper class: built-for-engineers-and-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/10-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/10-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/10-section/preview.html

## 11. Public query playground

Folder: src/sections/public-query-playground/, wrapper class: public-query-playground-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/11-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/11-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/11-section/preview.html

## 12. Compare Axiom

Folder: src/sections/compare-axiom/, wrapper class: compare-axiom-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/12-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/12-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/12-section/preview.html

## 13. Final signup invitation

Folder: src/sections/final-signup-invitation/, wrapper class: final-signup-invitation-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/13-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/13-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/13-section/preview.html

## 14. Footer

Folder: src/sections/footer/, wrapper class: footer-root
Source ZIP: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/14-section/source.zip
Screenshot: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/14-section/original.png
Live preview: https://assets.21st.dev/sites-v1/published/c1f3e924feb5dda161e7c44e5215c2aee8a949b0ee9e19d79187096d1171a36a/14-section/preview.html

If you cannot download these URLs, ask me to attach the ZIPs. Do not invent missing source or assets.