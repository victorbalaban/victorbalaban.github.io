# PRODUCT.md — Victor Balaban (`victorbalaban.com`)

## Concept

**Three Street Billboards** is a full-viewport, editorial portfolio website for **Victor Balaban** (Senior Mobile & Full-Stack Engineer). Instead of a conventional SaaS landing page or minimal digital business card, the site stages Victor's biography, engineering track record, and open-source work as **three physical street posters** mounted inside a sunlit architectural street kiosk.

All copy, links, and actions remain real, selectable, accessible HTML/CSS rendered inside the physical poster bays of a photorealistic street scene.

---

## Target Audience

* **Engineering leaders & founders** evaluating Victor for senior mobile, full-stack, or technical leadership roles.
* **Product teams & collaborators** looking for someone who ships end-to-end across native mobile, local-first web, and AI agent workflows.
* **Developers & peers** exploring Victor's open-source tools and engineering background.

---

## Goals

1. **Immediate Presence:** Preserve a full-screen hero experience where the entire story is immediately visible on desktop without scrolling, and naturally scannable on mobile.
2. **Depth Without Clutter:** Present meaningful engineering context—experience, core stack, and open-source work—directly on the posters without hiding content behind modals or drawers.
3. **True Cross-Device Fidelity:** Work seamlessly across ultrawide, laptop, tablet, and mobile viewports while keeping the photorealistic street atmosphere intact.

---

## Information Architecture (The 3 Billboards)

### Poster 1 — Identity & Manifesto (Left / Top)
* **Title:** Victor Balaban
* **Role:** Senior Mobile & Full-Stack Engineer
* **Positioning:** Building production mobile apps, local-first web tools, and AI agent workflows. Previously mobile engineer at Akiflow and startup CTO.
* **Primary Actions:** LinkedIn, GitHub.

### Poster 2 — Experience (Center / Middle)
* **Experience:**
  * **Akiflow, Software Engineer, Mobile** — Built and maintained Akiflow's Flutter app, native iOS/Android integrations, and custom widgets, owning testing and releases.
  * **Gopostly, Co-Founder & CTO** — Led technical direction and built the Flutter app from scratch, spanning architecture, database schemas, APIs, and cloud.
  * **Elektrobit, Software Engineer** — Grew from Junior to Software Engineer on enterprise Java systems, mastering OOP design, core principles, and agile delivery.

### Poster 3 — Open-source & Stack (Right / Bottom)
* **Open-Source Projects:**
  * **Market Quarry** — `victorbalaban.com/market-quarry/` (GitHub: `victorbalaban/market-quarry`)
  * **Visual Diff Detector** — `victorbalaban.com/visual-diff-detector/` (GitHub: `victorbalaban/visual-diff-detector`)
* **Core Stack:**
  * **Mobile:** Flutter, Dart, Swift (iOS), Kotlin
  * **Web & Local-First:** TypeScript, React, Next.js, WebAssembly, SQLite
  * **Backend & Cloud:** Java, Node.js, Firebase, Google Cloud, Cloud Functions, AI Agents

---

## Responsive Experience

* **Desktop & Landscape (`>= 900px` and landscape):** Full-screen `100dvh` street scene with all three billboards side by side in a 3-bay architectural kiosk.
* **Mobile & Portrait (`< 900px` or `orientation: portrait`):** Dedicated vertical street-wall scene where the three billboards are stacked vertically (`top → middle → bottom`) inside the `9:16` kiosk bays, zoomed to `180%` on phones (`< 600px`) and `130%` on portrait tablets so copy and `>= 44px` buttons remain legible and tappable.
