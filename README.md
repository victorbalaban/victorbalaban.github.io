<div align="center">

# Victor Balaban — `victorbalaban.com`

**Personal portfolio & digital business card for Victor Balaban**  
*Senior Mobile & Full-Stack Engineer*

[![Live Site](https://img.shields.io/badge/Live-victorbalaban.com-1F1D1B?style=flat-square&logo=googlechrome&logoColor=white)](https://victorbalaban.com)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![CSS3](https://img.shields.io/badge/CSS3-Custom_Tokens-1572B6?style=flat-square&logo=css3&logoColor=white)](./app/tokens.css)
[![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)](./.github/workflows/deploy.yml)

</div>

---

## Overview

Instead of a conventional landing page or minimal business card, **victorbalaban.com** stages Victor's profile, engineering experience, open-source work, and core stack inside **three physical street posters** mounted on a sunlit sandstone-and-timber street kiosk.

All copy, links, and interactive controls are real, selectable, accessible HTML/CSS rendered inside percentage-locked poster bays over responsive photorealistic photography:

| Billboard | Focus | Contents |
| :--- | :--- | :--- |
| **01** | **Identity & Manifesto** | Name, role, positioning summary, and **LinkedIn** / **GitHub** actions |
| **02** | **Experience** | **Akiflow** (Mobile Engineer), **Gopostly** (Co-Founder & CTO), **Elektrobit** (Software Engineer) |
| **03** | **Open-Source & Stack** | **Market Quarry**, **Visual Diff Detector**, and Mobile / Web & Local-First / Backend & Cloud stack |

---

## Architecture & Highlights

* **Dual-Scene Coordinate System**
  * **Desktop & Landscape (`>= 900px`):** Full-screen `100dvh` stage with a locked `16:9` aspect ratio (`max(100%, calc(100dvh * 16 / 9))`) so all three horizontal poster bays stay aligned with the physical kiosk frames across ultrawide, laptop, and desktop viewports.
  * **Mobile & Portrait (`< 900px` or `orientation: portrait`):** Switches to a dedicated `9:16` vertical three-tier street wall (`130%` width on portrait tablets, `160%` on phones `< 600px`) with `>= 44px` touch targets.
* **Container-Query Typography:** Poster layouts use `container-type: inline-size` and `cqw` units so headings, body copy, cards, and buttons scale proportionally inside each bay without drifting.
* **Optimized Imagery:** Serves responsive 2K/4K AVIF sources with JPEG fallbacks via `<picture>` and `fetchPriority="high"`.
* **SEO & Machine-Readable Metadata:** Open Graph & Twitter cards, Schema.org JSON-LD (`Person` and `SoftwareSourceCode`), `robots.txt`, `sitemap.xml`, and [`public/llms.txt`](./public/llms.txt).
* **Accessibility:** Semantic landmarks, keyboard `:focus-visible` outlines, and `prefers-reduced-motion` support.

---

## Tech Stack

* **Framework:** Next.js 16 (App Router, static `output: "export"`)
* **UI & Language:** React 19 & TypeScript
* **Styling:** Custom CSS token architecture ([`app/tokens.css`](./app/tokens.css), [`app/base.css`](./app/base.css), [`app/globals.css`](./app/globals.css))
* **Typography:** General Sans (via Fontshare)
* **Deployment:** GitHub Pages via GitHub Actions ([`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml))

---

## Local Development

Requires **Node.js `>= 20.9.0`**.

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Run TypeScript type-checking, ESLint, and static production build (outputs to ./out)
npm run validate
```

<details>
<summary>Other npm scripts</summary>

* `npm run type-check` — Run `tsc --noEmit`
* `npm run lint` — Run ESLint
* `npm run build` — Build static export into `./out`

</details>

---

## Deployment (GitHub Pages)

The site is configured for static export (`output: "export"` and `images: { unoptimized: true }` in [`next.config.ts`](./next.config.ts)) and deploys automatically on every push to `main` via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml).

1. Push the repository to GitHub with `main` as the default branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Ensure DNS for `victorbalaban.com` points to GitHub Pages (configured via [`public/CNAME`](./public/CNAME)).

---

## Project Structure

```text
├── .github/workflows/
│   └── deploy.yml                # GitHub Pages build & deploy workflow
├── app/
│   ├── base.css                  # Reset, typography defaults, reduced-motion & accessibility rules
│   ├── error.tsx                 # Client error boundary fallback
│   ├── globals.css               # Dual-scene billboard stage, poster layouts & responsive rules
│   ├── icon.svg                  # Site favicon
│   ├── layout.tsx                # Metadata, Open Graph, JSON-LD & font preconnect/stylesheet
│   ├── not-found.tsx             # Static 404 fallback page (exported as 404.html)
│   ├── page.tsx                  # Home route
│   ├── robots.ts                 # Static robots.txt generator
│   ├── sitemap.ts                # Static sitemap.xml generator
│   └── tokens.css                # Design tokens (:root palette, typography, spacing, motion)
├── components/
│   ├── DigitalBusinessCard.tsx   # Main 3-billboard street stage component
│   └── Icons.tsx                 # LinkedIn and GitHub SVG icons
├── public/
│   ├── images/                   # Responsive AVIF & JPEG street-billboard scenes
│   ├── .nojekyll                 # Ensures _next/ assets are served on GitHub Pages
│   ├── CNAME                     # Custom domain configuration (victorbalaban.com)
│   ├── llms.txt                  # Machine-readable profile summary
│   └── og-image.png              # Social sharing preview image
├── DESIGN.md                     # Visual system & dual-scene coordinate architecture
├── PRODUCT.md                    # Product concept & billboard content specification
└── next.config.ts                # Next.js static export configuration
```
