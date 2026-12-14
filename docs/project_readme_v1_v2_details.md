# CS Teacher Academic Portal

A responsive web application built for Computer Science teachers to share academic resources—including **Profile Details, Syllabus, Lab Manuals & Programs, Notes, YouTube Video Lectures, and Student Projects**—with their students.

The project follows a phased roadmap:
* **Version 1 (Static):** Fast, zero-cost static deployment using local JSON data.
* **Version 2 (Dynamic):** Firebase backend (Firestore + Auth) with an Admin Dashboard for managing content directly from the browser.
* **Version 3 (Future Scope):** Student Notifications / Notice Board module.

---

## Core Modules (V1 & V2)

1. **Teacher Profile (Home / About):** Bio, academic qualifications, subjects taught, office hours, and contact links (Email, GitHub, LinkedIn, YouTube).
2. **Syllabus:** Semester-wise and subject-wise syllabus breakdown with unit details, reference books, and Google Drive PDF view/download options.
3. **Lab Manuals & Programs:** Grouped by Subject $\rightarrow$ Experiment Number. Includes Aim, Algorithm/Theory, syntax-highlighted code with a one-click **Copy Code** button, and Sample Output.
4. **Notes:** Unit-wise study materials hosted on Google Drive with embedded PDF preview and direct download links.
5. **YouTube Video Lectures:** Categorized video playlists with responsive embedded players and search/subject filtering.
6. **Projects:** Showcase of mini-projects and final-year project ideas with tech stack tags, problem statements, GitHub repository links, and live demos.

---

## Version 1: Static Web Application (MVP)

**Goal:** Launch quickly on free hosting while structuring components, services, and CSS so Version 2 requires zero UI rewrites.

### Tech Stack (V1)
* **Frontend:** React (JavaScript) + Vite
* **Styling:** Pure CSS — Global `theme.css` (CSS Custom Properties/Variables) + Component **CSS Modules** (`.module.css`) with a single clean, professional academic theme
* **Routing:** React Router DOM
* **Code Highlighting:** `prismjs` or `react-syntax-highlighter`
* **Data Layer:** Local JSON files (`src/data/*.json`) accessed exclusively through `src/services/`
* **File Storage (PDFs):** Google Drive shareable links (converted via helper utilities for inline `/preview` and direct download)
* **Version Control & Deployment:** Git + Netlify (Continuous Deployment)

### Folder Structure (V1)
```text
src/
├── components/      # Reusable UI components + their .module.css files (Navbar, CodeBlock, VideoCard, etc.)
├── data/            # Static JSON files (profile.json, syllabus.json, labs.json, notes.json, videos.json, projects.json)
├── pages/           # Page views + their .module.css files (Home, Syllabus, LabManuals, Notes, Lectures, Projects)
├── services/        # Async data functions (reads local JSON in V1; switches to Firebase in V2)
├── styles/          # theme.css (CSS variables) & global.css (resets, typography, base layout)
├── utils/           # Helpers (e.g., Google Drive URL converter, YouTube ID extractor)
├── App.jsx
└── main.jsx
```

---

## Version 2: Dynamic Full-Stack Application

**Goal:** Replace static JSON files with a live Firebase database and a protected Admin Panel while staying on **100% free tiers**.

### Tech Stack Additions (V2)
* **Database:** Firebase Firestore (Free Spark Plan) — stores structured data and Google Drive URLs
* **Authentication:** Firebase Authentication — protected Teacher Admin login
* **File Storage (PDFs):** Google Drive (reuses existing Google storage; only share links are saved in Firestore, avoiding paid cloud storage plans)
* **Admin Dashboard:** Protected `/admin` route with full CRUD (Create, Read, Update, Delete) forms for all 6 modules
* **Hosting:** Netlify (Frontend) + Firebase (Backend Services)

### V1 $\rightarrow$ V2 Migration Strategy
All UI components fetch data exclusively through `async` functions inside `src/services/`. Upgrading to Version 2 only requires updating the implementation inside `src/services/` from local JSON imports to Firebase Firestore SDK queries. All React components and CSS Modules remain unchanged.

---

## Future Roadmap (Version 3 — Out of Current Scope)
* **Notifications / Notice Board:** Live announcements banner for exam schedules, assignment deadlines, and lab updates.

---

## Getting Started (Local Setup)

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Build for production
npm run build
```