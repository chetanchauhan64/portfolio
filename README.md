# Chetan Chauhan — Developer Portfolio

Interactive 3D developer portfolio built with React, TypeScript, Vite, Three.js, and GSAP, presenting the software engineering experience, technical skills, projects, and freelance services of Chetan Chauhan.

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-0.168-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.14-88CE02?style=flat-square&logo=greensock&logoColor=white)](https://gsap.com/)

---

## Overview

This repository hosts a data-driven single-page portfolio tailored for **Software Development Engineer (SDE)**, **Java Backend Developer**, **Full-Stack Developer**, and freelance software engineering roles. It pairs a custom dark-purple UI and smooth vertical/horizontal scroll choreography with an interactive WebGL 3D workspace scene.

Core goals of the site:
- Present hands-on industry internship, hackathon, blockchain builder-track, and freelance engineering experience cleanly.
- Highlight backend, full-stack, database, event-streaming, AI/LLM, and Web3 capabilities backed by real projects.
- Provide direct paths for recruiters and freelance clients to inspect projects, preview or download the latest resume PDF, and initiate email outreach.

---

## Features

- **Preloader & Entry Choreography** — Progress-tracked loading overlay (`Loading.tsx`, `loadingProgress.ts`) with scrolling marquee and staged landing reveal (`initialFX.ts`).
- **Interactive 3D Character Scene** — Encrypted Draco-compressed GLTF developer character rendered in WebGL (`Character/Scene.tsx`), with HDRI + dynamic lighting (`lighting.ts`), bone-level typing/blinking/eyebrow animations (`animationUtils.ts`), cursor head-tracking (`mouseUtils.ts`), scroll-synchronized camera transforms, and an automatic CSS radial fallback if WebGL is unavailable or context is lost.
- **Hero Section** — Displays greeting, name, permanent freelance availability indicator, CSS grid role rotator (`Software Development Engineer`, `Java Backend Developer`, `Full-Stack Developer`, `Freelance Software Developer`), technology summary line, primary navigation CTAs (`Explore My Work`, `Hire Me`), and resume actions.
- **About Me & Service Accordion** — Structured bio with four capability highlights (`About.tsx`) followed by an accessible four-category accordion (`WhatIDo.tsx`: `BUILD`, `DEVELOP`, `EXPLORE`, `COLLABORATE`) using smooth `grid-template-rows` expansion.
- **Horizontal Project Showcase & Video Previews** — Five curated projects (`Work.tsx`, `WorkImage.tsx`) with GSAP `ScrollTrigger` desktop horizontal pinning, runtime viewport-overflow fallback to a 2-column grid, lazy-loaded WebP covers, deferred hover-triggered H.264 MP4 previews (single active video at a time), coarse-pointer tap-to-preview controls, `IntersectionObserver` + `visibilitychange` auto-pause, and live project links.
- **Categorized Technical Skills** — Eight structured technology categories (`TechnicalSkills.tsx`, `skills.ts`) spanning languages/core CS, Java/Spring & Node backends, React/Next frontends, SQL/NoSQL/Redis databases, Kafka/Docker/CI/CD tooling, in-progress AI/RAG engineering, Web3/Solidity/Nervos CKB, and Shopify e-commerce, revealed cleanly via `IntersectionObserver`.
- **Experience, Education & Value Proposition** — Chronologically ordered `Career & Experience` timeline (`Experience.tsx`), reverse-chronological `Education`, `Certifications`, and `Achievements` (`EducationSection.tsx`), plus a six-card `Why Hire Me` grid (`WhyHireMe.tsx`).
- **Centralized Resume Integration** — Dedicated same-origin PDF (`/resume/Chetan_Chauhan_Resume.pdf`) wired to Hero CTAs, the floating vertical `RESUME` button, Footer Quick Links, and Contact actions for both new-tab browser viewing and direct `download`.
- **Contact, Form Draft & Smooth Navigation** — Interactive contact cards with clipboard copy (`ContactCard.tsx`), validated `mailto:` draft composer (`ContactForm.tsx`), fixed social sidebar (`SocialIcons.tsx`), GSAP `ScrollSmoother` anchor scrolling (`Navbar.tsx`, `scrollSmoother.ts`), scroll-driven section entrance/exit transitions (`GsapScroll.ts`), `BrandLogo` SVG monogram, custom fine-pointer cursor (`Cursor.tsx`), `Skip to main content` link, and `prefers-reduced-motion` support across CSS and GSAP animations.

---

## Technology Stack

The table below reflects the packages and tools actively used in the application and build pipeline:

| Category | Technologies |
| :--- | :--- |
| **Frontend** | React `18.3.1`, React DOM `18.3.1`, React Icons `5.6.0`, React Fast Marquee `1.6.5` |
| **Programming Languages** | TypeScript (`strict` mode, `~5.x`), JavaScript (ES2020 modules), HTML5, CSS3 |
| **3D Rendering** | Three.js `0.168.0`, `three-stdlib` (`GLTFLoader`, `DRACOLoader`, `RGBELoader`), Google Draco WASM/JS decoder, Web Crypto API (`AES-CBC`) |
| **Animation** | GSAP `3.14.2` (`ScrollTrigger`, `ScrollSmoother`, `SplitText`), CSS Transitions & Keyframes |
| **Styling** | Component-scoped vanilla CSS (`src/components/styles/`), CSS Custom Properties, Fluid `clamp()` & Grid/Flexbox layouts, Google Fonts (`Geist`) |
| **Build Tools** | Vite `5.4.21`, `@vitejs/plugin-react`, ESLint `9`, `typescript-eslint`, `tsc -b` |
| **Media Optimization** | Optimized WebP project cover images (`public/images/projects/*.webp`), muted `yuv420p` H.264 MP4 loops (`public/videos/projects/*.mp4`), Draco geometry compression |
| **Deployment** | Static Vite SPA bundle (`dist/`), Vercel-compatible hosting, `public/robots.txt` |

> **Note:** `package.json` still lists `@react-three/*` and `@vercel/analytics` from an earlier setup, but those packages are not imported by any active source file.

---

## Featured Projects

The five projects showcased in `src/data/projects.ts`:

| # | Project | Summary | Tech Stack | Link |
| :--- | :--- | :--- | :--- | :--- |
| **01** | **IMPULSE COFFEES** | E-commerce storefront for a coffee and functional-beverage brand. Worked on commercial platform features as a **Full Stack Developer Intern** (product/catalog management, auth flows, payments, optimization). | `React.js`, `Next.js`, `Node.js`, `Express.js`, `Shopify` | [implse.co](https://www.implse.co/) |
| **02** | **JobsRow** | Skill-based hiring and recruitment platform built to match candidates and employers through practical role tryouts, rubric evaluations, and a Verified Talent Vault. | `Next.js`, `React`, `TypeScript`, `Tailwind CSS` | [jobsrow.com](https://jobsrow.com/) |
| **03** | **DAOTown** | Decentralized DAO management platform for creating DAOs, deploying ERC-20 governance tokens, managing proposals, polling, and IPFS file sharing. **Top 10 project** at the HackQuest Neo X Grind Hackathon. | `Next.js`, `React.js`, `Solidity`, `ethers.js`, `IPFS`, `Neo X` | [dao-town.vercel.app](https://dao-town.vercel.app/) |
| **04** | **News Portal** | Editorial news publishing web application organized across multi-category sections (`Technology`, `Politics`, `Sports`, `Entertainment`) with search and responsive navigation. | `Next.js 16` | [news-portal-xi-livid.vercel.app](https://news-portal-xi-livid.vercel.app/) |
| **05** | **Fitlife** | Responsive fitness and gym landing page covering hero, workout classes, services, blog, and mobile navigation. **Adapted / reference frontend project** originally created by [`codewithsadee`](https://github.com/codewithsadee/fitlife). | `HTML5`, `CSS3`, `JavaScript` | [codewithsadee.github.io/fitlife](https://codewithsadee.github.io/fitlife/) |

---

## Architecture and Project Structure

### Architecture Summary

- **Entry & Lazy Splitting (`src/App.tsx`, `vite.config.ts`)**: `LoadingProvider` renders the blocking preloader overlay while `MainContainer` and `CharacterModel` load lazily via `React.lazy` and `Suspense`. Vite splits vendor bundles manually into `react-vendor`, `gsap-vendor`, `three-core`, and `three-loaders`.
- **Content Data Layer (`src/data/`)**: All structured copy and links (`profile.ts`, `whatIDo.ts`, `projects.ts`, `experience.ts`, `skills.ts`, `credentials.ts`, `whyHireMe.ts`, `contact.ts`, `resume.ts`, `boneData.ts`) are isolated from presentation components.
- **Viewport-Aware Scroll & Pin Management (`Navbar.tsx`, `Work.tsx`, `GsapScroll.ts`, `MainContainer.tsx`)**: GSAP `ScrollSmoother` wraps `#smooth-wrapper` / `#smooth-content`. Section transitions and horizontal project pinning synchronize via `ScrollTrigger` priorities, `ResizeObserver`, and `document.fonts.ready` without leaving stale height locks or detached pin spacers.

### Directory Tree

```text
portfolio/
├── index.html                          # HTML shell, SEO/JSON-LD metadata, Geist font links
├── package.json                        # Scripts and dependency manifest
├── tsconfig.json                       # TypeScript compiler configuration
├── tsconfig.node.json                  # TypeScript config for Vite tooling
├── vite.config.ts                      # Vite build and manual vendor chunking
├── eslint.config.js                    # Flat ESLint configuration
├── public/
│   ├── favicon.svg                     # Browser tab CC monogram icon
│   ├── robots.txt                      # Search crawler directives
│   ├── branding/                       # SVG brand marks (duotone & monochrome)
│   ├── draco/                          # Google Draco WASM & JS decoders
│   ├── images/
│   │   ├── *.webp                      # Legacy texture/placeholder WebP assets
│   │   └── projects/                   # Optimized WebP cover screenshots (5 projects)
│   ├── models/
│   │   ├── char_enviorment.hdr         # Three.js HDR environment map
│   │   ├── character.enc               # AES-256-CBC encrypted Draco GLB model
│   │   ├── character.glb               # Unencrypted GLB model source asset
│   │   └── encrypt.cjs                 # Node helper script for model encryption
│   ├── resume/
│   │   └── Chetan_Chauhan_Resume.pdf   # Current downloadable/viewable resume PDF
│   └── videos/
│       └── projects/                   # Optimized H.264 MP4 preview loops (5 projects)
└── src/
    ├── main.tsx                        # React 18 root entry (StrictMode)
    ├── App.tsx                         # LoadingProvider & lazy shell composition
    ├── App.css                         # Container and text helper utilities
    ├── index.css                       # Global CSS variables, theme, and base resets
    ├── vite-env.d.ts                   # Vite ambient types
    ├── context/
    │   ├── LoadingContext.ts           # Preloader context definition & hook
    │   └── LoadingProvider.tsx         # Preloader state & safety completion timer
    ├── data/
    │   ├── boneData.ts                 # Character skeleton bone name lists
    │   ├── contact.ts                  # Email, social links, and footer quick links
    │   ├── credentials.ts              # Education, certifications, and achievements
    │   ├── experience.ts               # Experience timeline data
    │   ├── profile.ts                  # Hero and About Me copy & role rotation
    │   ├── projects.ts                 # Featured project metadata & asset paths
    │   ├── resume.ts                   # Centralized resume PDF URL & aria labels
    │   ├── skills.ts                   # Eight categorized skill groups
    │   ├── whatIDo.ts                  # Interactive What I Do service categories
    │   └── whyHireMe.ts                # Six-card hiring value proposition data
    └── components/
        ├── Character/                  # WebGL canvas, loader, lighting, mouse & anim utils
        ├── styles/                     # Component-specific CSS modules
        ├── utils/                      # GSAP scroll timelines, SplitText, smooth scroll
        ├── About.tsx                   # About Me section
        ├── AchievementCard.tsx         # Achievement card renderer
        ├── BackToTopButton.tsx         # Scroll-to-top footer control
        ├── BrandLogo.tsx               # SVG monogram component
        ├── CertificationCard.tsx       # Certification card renderer
        ├── Contact.tsx                 # Contact section container
        ├── ContactCard.tsx             # Email copy, LinkedIn, and location cards
        ├── ContactForm.tsx             # Client-side validated mailto form
        ├── Cursor.tsx                  # Desktop custom cursor overlay
        ├── EducationCard.tsx           # Academic timeline card
        ├── EducationSection.tsx        # Education, Certifications, Achievements wrapper
        ├── Experience.tsx              # Career & Experience section
        ├── ExperienceCard.tsx          # Timeline card component
        ├── Footer.tsx                  # Site footer and attribution bar
        ├── FooterNavigation.tsx        # Footer quick-links column
        ├── HoverLinks.tsx              # Dual-layer rolling link text
        ├── Landing.tsx                 # Hero section & role rotator
        ├── Loading.tsx                 # Initial loading overlay
        ├── MainContainer.tsx           # Scroll wrapper & transition orchestrator
        ├── Navbar.tsx                  # Fixed top navigation & ScrollSmoother setup
        ├── ResumeActions.tsx           # Download & View Resume action buttons
        ├── SkillCategory.tsx           # Skill category panel
        ├── SocialIcons.tsx             # Fixed social sidebar & floating Resume link
        ├── TechnicalSkills.tsx         # Categorized skills showcase
        ├── TechnologyCard.tsx          # Individual technology tile
        ├── WhatIDo.tsx                 # Four-item service accordion
        ├── WhyHireMe.tsx               # Value proposition section
        ├── WhyHireMeCard.tsx           # Individual value card
        ├── Work.tsx                    # Projects horizontal/grid showcase
        └── WorkImage.tsx               # Cover image & deferred hover/tap video player
```

*(Note: `src/assets/Project/` holds raw pre-optimization source captures on disk; `.gitignore` excludes its oversized `.mov` recordings from Git while keeping runtime `.webp` covers and `.mp4` videos under `public/`.)*

---

## Getting Started

### Prerequisites

- **Node.js**: `>= 18.0.0` (LTS `>= 20` recommended; note `package-lock.json` is configured for `npm`)
- **npm**: `>= 9`

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/chetanchauhan64/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build & Preview

```bash
# Run TypeScript compilation and Vite production bundle
npm run build

# Serve the generated dist/ directory locally
npm run preview
```

Preview runs at `http://localhost:4173/`.

---

## Available Scripts

Scripts defined in `package.json`:

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts Vite development server (`vite`) at `http://localhost:5173/`. |
| `npm run build` | Runs project TypeScript build (`tsc -b`) followed by `vite build` into `dist/`. |
| `npm run preview` | Starts Vite local static server (`vite preview`) at `http://localhost:4173/`. |
| `npm run lint` | Runs ESLint (`eslint .`) across `src/**/*.{ts,tsx}`. |
| `npx tsc --noEmit` | Performs a strict TypeScript check without emitting output files. |

---

## 3D and Animation System

1. **Character Initialization (`Scene.tsx`, `character.ts`, `decrypt.ts`)**:
   `decryptFile()` fetches `/models/character.enc`, derives an AES-256-CBC key via `crypto.subtle`, decrypts the stream in memory, and passes a Blob URL to Three.js `GLTFLoader` backed by `/draco/draco_decoder.wasm`. `renderer.compileAsync()` pre-compiles shaders before adding the model to the scene.
2. **Cursor & Touch Head Tracking (`mouseUtils.ts`)**:
   While near the top of the page (`window.scrollY < 200`), `animate()` smoothly `lerp`s the neck bone (`spine005` / `spine006`) toward normalized pointer coordinates, clamping rotation limits cleanly.
3. **Scroll Choreography (`GsapScroll.ts`, `Work.tsx`)**:
   - `setCharTimeline()` orchestrates three `ScrollTrigger`-scrubbed character/camera transitions across Landing, About, and What I Do, and dispatches a layout sync signal once active.
   - `setSectionTransitions()` applies scrub-driven fade-in and fade-out transitions (`refreshPriority: -1`) synchronized with viewport height.
   - Desktop horizontal pinning (`id: "work"`, `refreshPriority: 2`) measures actual section height (`paddingTop + containerEl.offsetHeight + paddingBottom`) against `window.innerHeight` and falls back to `.work-section--stack` whenever vertical clearance is insufficient or `prefers-reduced-motion: reduce` is enabled.
4. **Cleanup & Resource Management**:
   Unmounting disposes Three.js geometries, materials, textures, and the `WebGLRenderer`, cancels `requestAnimationFrame` loops, removes listeners/observers, and kills GSAP timelines and `ScrollTrigger` instances cleanly.

---

## Project Media System

- **Static Covers (`public/images/projects/*.webp`)**: Rendered by default using `loading="lazy"` and `decoding="async"` inside a fixed `aspect-ratio: 16 / 10` `.work-media-frame` container to avoid cumulative layout shifts.
- **Deferred Video Previews (`public/videos/projects/*.mp4`)**: `<video>` elements are not mounted into the DOM on initial page load. Hovering a card on desktop (`pointer: fine`) mounts the muted, looped, `playsInline` H.264 MP4 preview (`preload="auto"`) and cross-fades cleanly once `onPlaying` fires.
- **Single-Playback & Auto-Pause Rules**:
  - Parent `Work.tsx` tracks `activeVideoId` so only one project video plays at a time.
  - Mouse leave pauses the video and resets `currentTime = 0`, restoring the static cover.
  - On touch / coarse-pointer devices (`(hover: none), (pointer: coarse)`), an accessible hit-area button toggles play/pause (`Tap to preview` / `Playing`).
  - Active videos automatically pause via `IntersectionObserver` (`threshold: 0.15`) when scrolled out of view and on `document.visibilitychange`, and are disabled when `prefers-reduced-motion: reduce` is active.

To update a project's media:
1. Place the optimized cover image in `public/images/projects/<slug>.webp` and optimized muted `yuv420p` H.264 MP4 (`-movflags +faststart`) in `public/videos/projects/<slug>.mp4`.
2. Update `coverImage`, `previewVideo`, `expectedCoverPath`, and `coverAlt` in `src/data/projects.ts`.

---

## Performance and Responsiveness

- **WebGL Efficiency**: Renderer DPR is capped (`1.25` on `<= 768px`, `1.5` on desktop), meshes use frustum culling, `renderer.compileAsync()` avoids initial shader hitching, and the render loop automatically halts whenever the canvas scrolls out of view or the browser tab is hidden.
- **Responsive Breakpoints**: Supports mobile (`320px–767px`), tablet (`768px–1024px`), compact/short laptops (`max-height: 799px`), and wide desktop screens (`1025px–1920px+`) using CSS `clamp()`, `overflow-x: clip`, minimum `44px` touch targets on mobile actions, and grid/stack layout fallbacks.
- **Layout Stability**: `ResizeObserver` watches `.work-container`, `.work-flex`, `#landingDiv`, `#about`, and `#what-i-do` while waiting on `document.fonts.ready` so delayed webfont loading or `WhatIDo` accordion transitions trigger clean debounced `ScrollTrigger` recalculations without feedback loops.
- **Accessibility & Reduced Motion**: Semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` landmarks; `Skip to main content` link; visible `:focus-visible` outlines; descriptive `aria-label` attributes; and comprehensive `@media (prefers-reduced-motion: reduce)` handling across CSS transitions, GSAP `ScrollSmoother`, split text, custom cursor, preloader timers, and video previews.

---

## Customization

Most portfolio content and assets can be updated without modifying component logic:

- **Hero & About Copy / Roles**: `src/data/profile.ts`
- **Services Accordion (`What I Do`)**: `src/data/whatIDo.ts`
- **Projects, Links & Media Paths**: `src/data/projects.ts`
- **Experience Timeline**: `src/data/experience.ts`
- **Technical Skills Categories**: `src/data/skills.ts`
- **Education, Certifications & Achievements**: `src/data/credentials.ts`
- **Why Hire Me Grid**: `src/data/whyHireMe.ts`
- **Contact Info, Socials & Footer Links**: `src/data/contact.ts`
- **Resume PDF & Filenames**: Replace `public/resume/Chetan_Chauhan_Resume.pdf` and adjust metadata in `src/data/resume.ts` if renamed
- **Theme Colors & Typography**: `src/index.css` (`--accentColor`, `--backgroundColor`) and `index.html`

---

## Deployment

The project outputs a standalone static bundle in `dist/` and requires **no backend server or runtime environment variables** (including contact submission, which constructs a safe `mailto:` link client-side).

### Deploying to Vercel

1. Push the repository to GitHub (ensure `public/` assets — including `public/resume/Chetan_Chauhan_Resume.pdf`, `public/models/character.enc`, `public/draco/`, `public/images/projects/`, and `public/videos/projects/` — are tracked).
2. Import the repository in Vercel using:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Deploy cleanly without extra environment variables.

---

## Author and Contact

**Chetan Chauhan**  
Software Development Engineer · Java Backend Developer · Full-Stack Developer · Freelance Software Developer  
Location: Lucknow, Uttar Pradesh, India

- **Email**: [thakurchetan7275@gmail.com](mailto:thakurchetan7275@gmail.com)
- **GitHub**: [github.com/chetanchauhan64](https://github.com/chetanchauhan64)
- **LinkedIn**: [linkedin.com/in/chetanchauhan64](https://www.linkedin.com/in/chetanchauhan64/)
- **X (Twitter)**: [@ChetanChau17669](https://x.com/ChetanChau17669)

---

## Credits and Acknowledgments

- **3D Portfolio Starter Architecture & 3D Character Model**: Based on the interactive 3D developer portfolio foundation originally designed and developed by **Moncy Yohannan** (`2024`), subsequently refactored, redesigned, and extended with original content, sections, branding, and engineering by **Chetan Chauhan**.
- **Third-Party Libraries & Tools**: [Three.js](https://threejs.org/), [three-stdlib](https://github.com/pmndrs/three-stdlib), [GSAP](https://gsap.com/) (`ScrollTrigger`, `ScrollSmoother`, `SplitText`), [React](https://react.dev/), [Vite](https://vite.dev/), [React Icons](https://react-icons.github.io/react-icons/), and [React Fast Marquee](https://www.react-fast-marquee.com/).
- **Decoders & Fonts**: [Google Draco](https://github.com/google/draco) 3D compression library (`public/draco/`) and the **Geist** font loaded via Google Fonts.
- **Project Attributions**:
  - Commercial e-commerce storefront contributions showcased for **IMPULSE COFFEES** (`implse.co`) reflect verified internship work rather than independent ownership of the brand.
  - Hackathon showcase **DAOTown** reflects work built for the **HackQuest Neo X Grind Hackathon**.
  - **Fitlife** is included as an adapted/reference frontend showcase originally authored by [`codewithsadee`](https://github.com/codewithsadee/fitlife).

---

## License

**All Rights Reserved — No Open-Source License Assigned.**

Because this repository builds upon an upstream 3D portfolio template foundation and includes bundled 3D character/HDRI assets (`public/models/`) without an accompanying permissive upstream `LICENSE` file in the repository, licensing remains restricted (**All Rights Reserved**) rather than applying an open-source license over third-party assets.

- **Portfolio Content, Branding & Resume**: All personal biographical content, custom `CC` brand marks (`public/branding/`, `src/components/BrandLogo.tsx`), `Chetan_Chauhan_Resume.pdf`, and original portfolio components/data authored by Chetan Chauhan remain proprietary to Chetan Chauhan.
- **Commercial & Third-Party Project Media**: Brand names, trademarks, screenshots, and video captures of third-party or commercial websites (`IMPULSE COFFEES`, `JobsRow`, `Fitlife` by `codewithsadee`, etc.) remain the property of their respective owners.
- **Dependencies**: Installed npm dependencies (`React`, `Three.js`, `Vite`, `GSAP` under GreenSock's [Standard License](https://gsap.com/standard-license), Google Draco under Apache-2.0, icon packs, etc.) remain governed by their respective upstream licenses.
