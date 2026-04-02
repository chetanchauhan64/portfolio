# 🚀 Portfolio Website

A modern, interactive 3D portfolio website built with **React**, **TypeScript**, **Vite**, **Three.js (R3F)**, and **GSAP**. Features a fully animated 3D character model, smooth scroll animations, and a clean, responsive design — optimised for placement at the **6–10 LPA level**.

---

## 📁 Project Structure

```
Portfolio-Website/
├── index.html                    # App entry point (HTML shell)
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript config
├── vite.config.ts                # Vite bundler config
├── public/                       # Static assets (served as-is)
│   └── resume.pdf                # ← Place your resume here
└── src /                         # Main source code
    ├── main.tsx                  # React app bootstrap
    ├── App.tsx                   # Root component (lazy loads views)
    ├── App.css                   # Global app styles
    ├── index.css                 # Base/reset CSS + CSS variables
    ├── vite-env.d.ts             # Vite type declarations
    ├── assets/                   # Images, fonts, 3D models, etc.
    ├── components/               # UI & 3D components
    │   ├── Landing.tsx           # Hero – name, role, CTAs
    │   ├── About.tsx             # About me section
    │   ├── WhatIDo.tsx           # Skills / services (interactive cards)
    │   ├── Career.tsx            # Timeline of education & experience
    │   ├── Work.tsx              # Projects (DAO Town, Fiverr Clone, ChainPress)
    │   ├── TechStack.tsx         # 3D interactive physics tech-ball scene
    │   ├── Achievements.tsx      # 🆕 Key achievement cards
    │   ├── Experience.tsx        # 🆕 Detailed experience entries
    │   ├── WhyHireMe.tsx         # 🆕 Why hire me grid
    │   ├── Contact.tsx           # Contact info, socials, resume download
    │   ├── Navbar.tsx            # Navigation bar
    │   ├── Cursor.tsx            # Custom animated cursor
    │   ├── Loading.tsx           # Loading screen animation
    │   ├── SocialIcons.tsx       # Social media icon links
    │   ├── HoverLinks.tsx        # Animated hover link component
    │   ├── MainContainer.tsx     # Page layout & scroll wrapper
    │   ├── WorkImage.tsx         # Project image card with video hover
    │   ├── Character/            # 3D character model (Three.js / R3F)
    │   ├── styles/               # Component-level CSS files
    │   │   ├── Landing.css
    │   │   ├── LandingCTA.css    # 🆕 CTA button styles
    │   │   ├── About.css
    │   │   ├── Career.css
    │   │   ├── Work.css          # Updated with badge/highlight styles
    │   │   ├── WhatIDo.css
    │   │   ├── Contact.css       # Updated with resume button
    │   │   ├── Achievements.css  # 🆕
    │   │   ├── Experience.css    # 🆕
    │   │   ├── WhyHireMe.css     # 🆕
    │   │   ├── Cursor.css
    │   │   ├── Loading.css
    │   │   ├── Navbar.css
    │   │   ├── SocialIcons.css
    │   │   └── style.css
    │   └── utils/                # Utility functions
    │       ├── GsapScroll.ts     # GSAP scroll animations
    │       ├── initialFX.ts      # Entry animation effects
    │       └── splitText.ts      # Text split animation helper
    ├── context/
    │   └── LoadingProvider.tsx   # Global loading state context
    └── data/
        └── boneData.ts           # 3D character bone/rig data
```

---

## 🛠 Tech Stack

| Category       | Technology                                           |
|----------------|------------------------------------------------------|
| Framework      | React 18 + TypeScript                                |
| Build Tool     | Vite 5                                               |
| 3D Rendering   | Three.js, React Three Fiber (R3F)                    |
| 3D Extras      | @react-three/drei, @react-three/rapier               |
| Post Processing| @react-three/postprocessing                          |
| Physics        | @react-three/cannon, @react-three/rapier             |
| Animations     | GSAP 3                                               |
| UI             | react-icons, react-fast-marquee                      |
| Analytics      | @vercel/analytics                                    |
| Linting        | ESLint + typescript-eslint                           |

---

## ⚡ Getting Started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## 🧩 Key Features

- **3D Interactive Character** — A fully rigged 3D character model rendered with React Three Fiber
- **GSAP Scroll Animations** — Smooth, scroll-triggered text & element animations
- **Custom Animated Cursor** — A bespoke cursor that reacts to hover states
- **Loading Screen** — Animated loading experience before the main content reveals
- **Tech Stack Showcase** — Interactive 3D physics ball scene with tech logo spheres
- **Project Showcase** — Structured project cards with problem/solution/tech/highlights
- **Achievements Section** — Six achievement cards with hover lift effect
- **Experience Section** — Timeline-style experience entries with bullet points
- **Why Hire Me Section** — A recruiter-friendly grid of professional selling points
- **Contact Section** — Links to email, GitHub, LinkedIn, Twitter + Resume download
- **Vercel Analytics** — Integrated page analytics

---

## 👤 About Chetan Chauhan

B.Tech Computer Science student passionate about building modern web applications and exploring blockchain technologies. Experience with React, Next.js, Node.js, MongoDB, Solidity, and Nervos CKB.

---

## 📝 Changelog

### [2026-04-02] — Placement-Ready Portfolio Upgrade

**Modified Files:**
- `Landing.tsx` — Updated name to "Chetan Chauhan", role to "Full Stack Developer & Blockchain Enthusiast", added description + CTA buttons (View Projects, Download Resume)
- `About.tsx` — Replaced lorem ipsum with real bio (B.Tech CS, React/Next.js/Node.js/MongoDB, Solidity/IPFS experience)
- `Career.tsx` — Replaced placeholder entries with: Blockchain Developer @ Nervos Network, Full Stack Developer (personal projects), B.Tech CS (current)
- `Work.tsx` — Replaced generic array with 3 real projects: DAO Town, Fiverr Clone, ChainPress — each with problem/solution/tech badges/highlights structure
- `Contact.tsx` — Updated email, GitHub/LinkedIn links to Chetan's handles, added Resume Download button, updated attribution
- `MainContainer.tsx` — Imported and wired in Achievements, Experience, WhyHireMe in correct order before Contact

**New Files:**
- `Achievements.tsx` + `styles/Achievements.css` — 6 achievement cards with glassmorphism hover effect
- `Experience.tsx` + `styles/Experience.css` — 2 experience entries with left-border timeline cards
- `WhyHireMe.tsx` + `styles/WhyHireMe.css` — 6 hiring-reason cards with hover lift
- `styles/LandingCTA.css` — CTA primary/secondary button styles

**Updated CSS:**
- `styles/Work.css` — Added `.work-label`, `.work-problem`, `.work-badge`, `.work-tech-wrap`, `.work-highlights` styles
- `styles/About.css` — Added `.about-para-2` for smaller secondary paragraph text
- `styles/Contact.css` — Added `.contact-resume-btn` styled download link

**Page Order after changes:**
`Landing → About → WhatIDo → Career → Work → TechStack → Achievements → Experience → WhyHireMe → Contact`

---

## 📄 License

This project is personal and not open-sourced. All rights reserved.
