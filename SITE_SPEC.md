# Portfolio Site Spec — Jackson Kelly

## Overview

A personal portfolio site for Jackson Kelly, a new-grad Software Engineer (graduating May 2026, University of Florida). The site targets SWE/ML roles at tech companies and should present Jackson as technically strong, shipped real production software, and comfortable across the full stack — with an ML edge. Tone: professional enough for recruiters, human enough to feel like a real person built it.

---

## Tech Stack

| Concern | Choice | Reason |
|---|---|---|
| Framework | Next.js (App Router) | Best fit for static export, good ecosystem for 3D/WebGL, component model |
| Language | TypeScript | Type safety, better DX |
| Styling | Tailwind CSS | Utility-first, fast to build, easy to maintain |
| 3D Splat Viewer | gsplat.js | Actively maintained WebGL Gaussian splatting library with React integration |
| Animations | Framer Motion | Scroll-triggered fade-ins, section transitions |
| Fonts | Inter (body/UI) + Geist Mono (code/accent) | Clean, technical, modern — free via Google Fonts / Vercel |
| Hosting | Vercel | Free tier, perfect for Next.js, easy custom domain later |
| Icons | Lucide React | Lightweight, consistent icon set |

---

## Visual Design

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `bg-base` | `#09090f` | Page background (very dark blue-black) |
| `bg-surface` | `#13131d` | Cards, nav |
| `bg-border` | `#1e1e2e` | Dividers, card borders |
| `accent-primary` | `#818cf8` | Indigo-400 — headings, highlights, active states |
| `accent-secondary` | `#22d3ee` | Cyan — gradient complements, tag chips |
| `text-primary` | `#f1f5f9` | Body text |
| `text-muted` | `#94a3b8` | Labels, secondary text, dates |
| `gradient` | indigo → cyan | Hero headline gradient, select accents |

The palette is dark-tech with a cool indigo/cyan accent — dramatic enough to frame the 3D splat viewer, readable for recruiters.

### Typography

| Element | Style |
|---|---|
| Hero name | 72–96px, bold, gradient (indigo→cyan) or white |
| Section headings | 36–48px, semibold, `text-primary` |
| Subheadings / company names | 20–24px, medium, `text-primary` |
| Body / bullets | 16px, regular, `text-muted` or `text-primary` |
| Tags / chips | 12–13px, mono, `accent-secondary` with subtle bg |
| Nav links | 14px, medium, `text-muted` → `text-primary` on hover |

### Layout & Spacing

- Max content width: `1100px`, centered
- Section vertical padding: `96–128px`
- Card border radius: `12px`
- Consistent `gap-6` / `gap-8` grid spacing
- Mobile-first — responsive at `sm`, `md`, `lg` breakpoints

### Motion

- Scroll-triggered fade-up on section entries (Framer Motion `useInView`)
- Subtle hover states on cards (slight border brightening, translateY -2px)
- Nav link underline slide-in on hover
- No excessive animation — nothing that makes the page feel slow or distracting

---

## Tagline

**Chosen:** `"Building at the intersection of software and AI."`

Timeless, confident, and accurate — describes the range of work without over-claiming.

---

## Site Structure — Single-Page Scroll

```
┌─────────────────────────────────────┐
│  NAV (sticky)                       │
│  [About] [Skills] [Experience]      │
│  [Projects] [Contact]   [Resume ↗]  │
├─────────────────────────────────────┤
│  HERO                               │
│  Name + tagline + one-liner         │
│  [View Projects ↓]  [GitHub ↗]      │
├─────────────────────────────────────┤
│  ABOUT                              │
│  Bio paragraph(s) + why hire me     │
├─────────────────────────────────────┤
│  SKILLS                             │
│  4-column tag grid by category      │
├─────────────────────────────────────┤
│  EXPERIENCE                         │
│  Timeline — 2 entries               │
├─────────────────────────────────────┤
│  PROJECTS                           │
│  3 cards — Gaussian splat featured  │
├─────────────────────────────────────┤
│  CONTACT                            │
│  Short line + GitHub / LinkedIn / Email icons │
├─────────────────────────────────────┤
│  FOOTER                             │
└─────────────────────────────────────┘
```

---

## Section Specs

### 1. Nav

- Fixed/sticky at top
- Transparent when at top of page, transitions to `bg-surface` with backdrop blur on scroll
- Left: `JK` monogram or `Jackson Kelly` wordmark
- Right: section links + `Resume` button (outlined, accent color → opens resume PDF in new tab)
- Mobile: hamburger menu → full-screen overlay nav

---

### 2. Hero

**Layout:** Full viewport height, vertically centered content, subtle animated background.

**Background:** Animated gradient blob (slow CSS-only animation, no perf cost). Two or three large blurred radial gradients in `accent-primary` and `accent-secondary` at low opacity, animating position slowly. Creates a living, atmospheric feel behind the text.

**Content:**
```
[small label: "Hi, I'm"]
Jackson Kelly
[tagline — chosen from options above]
[one-liner: "CS + Statistics @ University of Florida · Fed Reserve · UPS"]

[View My Work ↓]   [GitHub ↗]
```

**Notes:**
- Name uses the indigo→cyan gradient
- One-liner is subtle (`text-muted`), reinforces credibility fast
- Scroll indicator arrow at bottom of hero (animates bounce)

---

### 3. About

**Layout:** Centered, `max-w-2xl`, 2–3 short paragraphs.

**Draft content (to be refined):**

> I'm a Computer Science student at the University of Florida (graduating May 2026), with a minor in Statistics and a certificate in AI Fundamentals and Applications. I care about building software that actually does something useful — whether that's automating a manual workflow, making sense of unstructured data, or reconstructing a 3D scene from a video.

> Over the past two summers I've interned at the Federal Reserve Board, where I built a RAG application that let analysts query internal datasets in plain English, and at UPS in Singapore, where I shipped a full-stack IT request management system end-to-end in ten weeks. I work across the stack — Python backends, React frontends, ML pipelines — and I take projects from idea to deployed.

> I'm looking for software engineering roles where the problems are hard and the code ships. Strong GPA (3.87), strong opinions about clean abstractions, and a tendency to reach for the ML hammer when it's the right tool.

**Notes:**
- "Why hire me" is embedded: shipped real systems, works across stack, academic rigor + practical delivery
- Tone: first-person, direct, a bit of personality in the last paragraph
- Optional: profile photo in a circle frame to the right on desktop (if Jackson has one he likes — **TBD**)

---

### 4. Skills

**Layout:** 4 columns on desktop, 2 on tablet, 1 on mobile. Each column is a card with a category label and tag chips.

**Content:**

| Category | Tags |
|---|---|
| **Languages** | Python, JavaScript / TypeScript, R, C++, SQL, HTML/CSS |
| **ML / AI / CV** | PyTorch, Neural Networks, RAG, LLMs, OpenCV, OpenSfM, OpenSplat, Chroma (vector DB), scikit-learn |
| **Web & Frameworks** | React, Next.js, FastAPI, Node.js, Microsoft PowerApps, Power Automate |
| **Tools & DevOps** | Git, Docker, REST APIs, Agile/Scrum, Linux, Vercel |

**Styling:**
- Category label: small all-caps `text-muted` heading
- Tags: pill chips with `accent-secondary` border at low opacity, `text-accent-secondary` or `text-primary`, `bg-surface`
- Cards have subtle border and hover brightening

---

### 5. Experience

**Layout:** Vertical timeline. Left-aligned date/company metadata, right-aligned content (or stacked on mobile). Thin vertical line connecting entries.

---

**Entry 1: Federal Reserve Board**
- **Role:** Software Developer Intern
- **Period:** May 2025 – Aug. 2025
- **Location:** Washington, D.C.
- **Bullets:**
  - Built a Retrieval-Augmented Generation (RAG) application using FastAPI and an internal LLM API, enabling analysts to query datasets through natural language and auto-generate SQL — replacing a manual documentation-search workflow with conversational data discovery.
  - Engineered automated ingestion and profiling pipelines using Python and Chroma (vector DB) to index internal datasets, enabling semantic search and contextual retrieval across previously independent data sources.
- **Tech tags:** `Python` `FastAPI` `RAG` `LLMs` `Chroma` `SQL`

---

**Entry 2: United Parcel Service**
- **Role:** Software Engineer Intern
- **Period:** June 2024 – Aug. 2024
- **Location:** Singapore
- **Bullets:**
  - Delivered a full-stack IT request management system using Microsoft PowerApps and Power Automate, modernizing a manual email-based workflow for UPS's Asia-Pacific region; scoped, designed, and shipped end-to-end within a 10-week internship.
  - Worked within an Agile development cycle, participating in sprint planning and weekly stakeholder reviews to deliver incremental updates and maintain alignment with project requirements.
- **Tech tags:** `PowerApps` `Power Automate` `Full-Stack` `Agile`

---

**Education note:** A small education card at the bottom of this section (or inline at the top):
- University of Florida — B.S. Computer Science, Minor in Statistics
- Honors Program · AI Fundamentals and Applications Certificate · GPA: 3.87
- Graduating May 2026

---

### 6. Projects

**Layout:** 3 cards in a grid (featured card is larger / full-width, two smaller below — or all equal with the splat one having an interactive embed inline).

---

#### Project 1 (Featured): 3D Gaussian Splatting Pipeline

- **Title:** 3D Gaussian Splatting Pipeline
- **Subtitle / tagline:** End-to-end 3D reconstruction from user-uploaded video
- **GitHub:** `https://github.com/JacksonKelly2354/CIS4914-gaussian-splatting`
- **Tech tags:** `Python` `React` `FastAPI` `OpenCV` `OpenSfM` `OpenSplat` `WebGL`

**Description:**
> Full-stack pipeline that takes a raw video, runs OpenCV preprocessing, performs sparse 3D reconstruction with OpenSfM, and generates a neural radiance field using OpenSplat — all orchestrated through a React + FastAPI interface. The viewer below renders an actual output of the pipeline.

**Interactive splat viewer:**
- Embedded WebGL viewer using `gsplat.js` rendering the `.splat` output file
- Contained in a `aspect-video` box inside the card with orbit/drag controls
- Fallback: static screenshot if the file hasn't loaded
- Note on file size: `.splat` files can be 50MB+. The file should be hosted in `public/splats/` or on a CDN (Vercel's edge network is fine for static assets up to a reasonable size). **Asset needed: the actual `.splat` file from Jackson.**

---

#### Project 2: Neural Network Image Classifier

- **Title:** Multi-Class Image Classifier
- **GitHub:** `https://github.com/JacksonKelly2354/MLEFinal`
- **Tech tags:** `Python` `PyTorch` `Neural Networks` `Computer Vision` `Jupyter`

**Description:**
> Custom convolutional neural network built from scratch to classify images across 12 object categories. Explored architecture choices, regularization, and augmentation strategies — achieved ~58% validation accuracy on a challenging multi-class problem, with analysis of failure modes and class confusion patterns.

**Note on the accuracy:** 58% is honest and worth owning. In the description, frame it as an exploratory research project — the analysis and architecture decisions matter more than hitting a number. Optionally include a confusion matrix screenshot.

---

#### Project 3: Clinical Classification Model (R)

- **Title:** Clinical Outcome Classification
- **GitHub:** `https://github.com/JacksonKelly2354/ProgRProject1`
- **Tech tags:** `R` `Statistical Modeling` `Classification` `Feature Selection` `Hypothesis Testing`

**Description:**
> Classification model built in R on a dataset of 700+ patient records. Applied correlation analysis, hypothesis testing, and systematic feature selection across clinical predictors to achieve 81% accuracy on a held-out test set. Demonstrates rigorous statistical methodology beyond typical ML workflows.

---

### 7. Contact

**Layout:** Centered, minimal. One short sentence then icon links.

**Content:**
```
Let's connect.

[GitHub icon]   [LinkedIn icon]   [Email icon]
JacksonKelly2354    jacksonlkelly     jacksonlloydkelly2004@gmail.com
```

**Notes:**
- Icons from Lucide React
- Hover: icon + label animate up slightly, accent color
- Email opens `mailto:`
- No contact form — just direct links

---

### 8. Footer

```
Jackson Kelly · 2026 · Built with Next.js
```

Small, `text-muted`, centered.

---

## 3D Gaussian Splat — Implementation Notes

**Library:** [`gsplat.js`](https://github.com/huggingface/gsplat.js) (HuggingFace, actively maintained)

**Approach:**
- Wrap in a `<Suspense>` boundary with a skeleton/spinner fallback
- Load the `.splat` file from `public/splats/scene.splat` (or a CDN URL)
- Enable orbit controls so the user can rotate/zoom the scene
- Lazy-load the component (Next.js `dynamic()` with `ssr: false`) — WebGL can't run server-side
- Add a small info overlay: `"Drag to rotate · Scroll to zoom"`
- On mobile: touch controls, reduced point budget if performance is an issue

**Asset needed:** `scene.splat` (or whatever the output file is named) from the `CIS4914-gaussian-splatting` repo. Jackson needs to provide this file — it goes in `public/splats/`.

**Fallback plan:** If the `.splat` file is too large for Vercel's free tier (>100MB), host it on Hugging Face's free model/dataset hosting or Cloudflare R2.

---

## Assets Checklist

- [ ] `scene.splat` — output file from the Gaussian splatting pipeline
- [ ] `resume.pdf` — linked from Nav and optionally the Hero
- [ ] Profile photo (optional) — for About section; cropped square or circle
- [ ] Screenshots of MLEFinal and ProgRProject1 (confusion matrix, plots, etc.) — for project cards
- [ ] Favicon — could be a stylized `JK` monogram

---

## External Links

| Link | URL |
|---|---|
| GitHub | `https://github.com/JacksonKelly2354` |
| LinkedIn | `https://www.linkedin.com/in/jacksonlkelly/` |
| Resume PDF | **TBD — Jackson to provide** |
| Email | `jal.kelly23@gmail.com` |

---

## File Assets — Drop in `c:\Users\jacks\Downloads\site\`

Use these exact filenames so the project can reference them consistently when scaffolded:

| File | Filename | Status |
|---|---|---|
| Resume PDF | `resume.pdf` | ⬜ TBD |
| Gaussian splat output | `gator_high.splat` | ✅ Provided |
| Profile photo (optional) | `photo.jpg` or `photo.png` | ⬜ Optional |
| Neural net classifier screenshot | `screenshot-classifier.png` | ⬜ Optional |
| R model screenshot | `screenshot-r-model.png` | ⬜ Optional |

**Hosting:** Vercel free tier (no custom domain initially — will be `jacksonkelly.vercel.app` or similar). Custom domain can be added later.

## Resolved Decisions

| Decision | Choice |
|---|---|
| Tagline | "Building at the intersection of software and AI." |
| Hero background | Animated gradient blob (CSS, no JS) |
| Email | `jal.kelly23@gmail.com` |
| Domain | None yet — Vercel subdomain |
| Profile photo | TBD — optional |
