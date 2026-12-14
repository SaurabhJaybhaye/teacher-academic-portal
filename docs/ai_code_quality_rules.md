# AI Coding Guidelines & Quality Rules

This document defines the strict architectural, styling, and code quality rules for any AI assistant (Gemini, Copilot, Cursor, etc.) contributing to the **CS Teacher Academic Portal**.

## 1. Core Architectural Rules (V1 $\rightarrow$ V2 Readiness)

* **JavaScript Only:** Write all React components, services, and utilities in clean, modern ES6+ **JavaScript** (`.jsx` / `.js`), not TypeScript.
* **Never Hardcode Content in JSX:** All profile details, syllabus items, lab programs, notes, videos, and projects MUST live in `src/data/*.json` (V1) or come from Firebase Firestore (V2).
* **Strict Service Layer Abstraction:** UI components (`src/pages/`, `src/components/`) must NEVER import JSON files or Firebase SDKs directly. They must call `async` functions from `src/services/` (e.g., `getLabManuals()`, `getNotesBySubject()`).
  * *Why:* Keeping service functions `async` in V1 ensures zero refactoring in UI components when switching to Firebase Firestore in V2.
* **Google Drive Link Handling:** Store standard Google Drive share links in data/Firestore and use a centralized utility (`src/utils/gdriveHelper.js`) to generate `/preview` embed URLs and direct download URLs.
* **Consistent Data Schemas:** Every data object must include a unique `id`, `subject`, and `semester` (where applicable) so filtering and Firestore queries work cleanly.
* **Scope Discipline:** Stick strictly to the 6 core modules (Profile, Syllabus, Lab Manuals, Notes, YouTube Lectures, Projects). Do not add Notifications/Announcements (reserved for V3).

## 2. CSS & Theming Rules (Pure CSS Only — No Tailwind)

* **No CSS Frameworks:** Do NOT install or use Tailwind CSS, Bootstrap, Material UI, or any utility CSS library. Use **100% Pure CSS**.
* **Single Professional Theme:** Do NOT implement a dark/light mode toggle. Maintain a single, cohesive, high-contrast academic theme.
* **Global Design Tokens (`src/styles/theme.css`):**
  * All colors, font families, font sizes, spacing units, border radii, shadows, and container widths MUST be defined as CSS custom properties (`--color-primary`, `--color-bg`, `--color-surface`, `--color-text`, `--space-md`, `--radius-md`, etc.) inside `src/styles/theme.css`.
  * Component stylesheets must reference these `var(--...)` tokens instead of hardcoding hex colors or arbitrary pixel values.
* **CSS Modules for Components & Pages:**
  * Every component and page must have its own scoped `.module.css` file (e.g., `Navbar.jsx` + `Navbar.module.css`, `LabManuals.jsx` + `LabManuals.module.css`).
  * Import styles cleanly (`import styles from './Component.module.css'`) to prevent global class name collisions.

## 3. React & Component Reusability Standards

* **Functional Components Only:** Use modern React functional components and Hooks (`useState`, `useEffect`, `useMemo`).
* **Reusable UI Primitives:** Extract repeated UI patterns into reusable components in `src/components/` (e.g., `Button`, `Card`, `Badge`, `FilterBar`, `CodeBlock`, `PdfViewerModal`, `EmptyState`).
* **Error & Loading States:** Structure pages to handle `loading`, `error`, and `empty` states cleanly so V2 Firestore network requests work seamlessly.
* **No Dead Code:** Remove unused imports, commented-out code blocks, and `console.log` statements before finishing any task.

## 4. Module-Specific UI & UX Rules

* **Mobile-First Responsive Design:** Every layout must work cleanly on mobile screens (`360px+`) using CSS Flexbox and CSS Grid (`auto-fit` / `minmax`), scaling smoothly to tablets and desktop lab monitors.
* **Lab Manual Code Blocks:**
  * Must use syntax highlighting.
  * Must include a working **Copy Code** button with visual feedback ("Copied!").
  * Must support horizontal scrolling (`overflow-x: auto`) on narrow screens without causing horizontal page overflow.
* **YouTube Embeds:** Always wrap iframes in a responsive `aspect-ratio: 16 / 9` CSS container and use `loading="lazy"`.

## 5. Performance, Deployment & Security Rules

* **Netlify SPA Routing:** Maintain a `public/_redirects` file (`/* /index.html 200`) so React Router routes work properly on page refresh in Netlify.
* **No Secrets in Code:** Never hardcode Firebase config keys or credentials. Always use `.env` variables (`VITE_FIREBASE_API_KEY`, etc.) and ensure `.env` is in `.gitignore`.
* **Safe External Links:** All external links (GitHub, YouTube, Google Drive) must include `target="_blank" rel="noopener noreferrer"`.
* **Accessibility (a11y):** Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), meaningful `alt` attributes, and `aria-label` on icon-only buttons.

## 6. AI Workflow Checklist Before Responding

Before generating or modifying code, the AI must verify:
1. Did I use **Pure CSS** with `theme.css` variables and `.module.css` files (zero Tailwind)?
2. Does data flow strictly through `async` functions in `src/services/`?
3. Are UI elements broken down into reusable React components?
4. Is the layout responsive on mobile without horizontal overflow?
5. Are file names (`PascalCase.jsx` / `PascalCase.module.css` for components, `camelCase.js` for services/utils) consistent?