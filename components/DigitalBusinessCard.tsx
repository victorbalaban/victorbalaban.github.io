import Image from "next/image";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

const PROJECTS: readonly {
  name: string;
  href: string;
  icon: string;
  featured?: boolean;
}[] = [
  {
    name: "Loftpost",
    href: "https://victorbalaban.com/loftpost/",
    icon: "/images/projects/loftpost.svg",
    featured: true,
  },
  {
    name: "Market Quarry",
    href: "https://victorbalaban.com/market-quarry/",
    icon: "/images/projects/market-quarry.svg",
  },
  {
    name: "Visual Diff Detector",
    href: "https://victorbalaban.com/visual-diff-detector/",
    icon: "/images/projects/visual-diff-detector.svg",
  },
];

const EXPERIENCE = [
  {
    title: "Akiflow, Software Engineer, Mobile",
    detail:
      "Built and maintained Akiflow's Flutter app, native iOS/Android integrations, and custom widgets, owning testing and releases.",
  },
  {
    title: "Gopostly, Co-Founder & CTO",
    detail:
      "Led technical direction and built the Flutter app from scratch, spanning architecture, database schemas, APIs, and cloud.",
  },
  {
    title: "Elektrobit, Software Engineer",
    detail:
      "Grew from Junior to Software Engineer on enterprise Java systems, mastering OOP design, core principles, and agile delivery.",
  },
] as const;

const STACK = [
  {
    label: "Mobile",
    values: "Flutter, Dart, Swift (iOS), Kotlin",
  },
  {
    label: "Web & Local-First",
    values: "TypeScript, React, Next.js, WebAssembly, SQLite",
  },
  {
    label: "Backend & Cloud",
    values:
      "Java, Node.js, Firebase, Google Cloud, AI Agents",
  },
] as const;

function ProfileButtons() {
  return (
    <div className="poster-actions">
      <a
        className="btn btn--ink"
        href="https://www.linkedin.com/in/victor-balaban/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn (opens in a new tab)"
      >
        <LinkedInIcon />
        <span>LinkedIn</span>
      </a>

      <a
        className="btn btn--quiet"
        href="https://github.com/victorbalaban"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub (opens in a new tab)"
      >
        <GitHubIcon />
        <span>GitHub</span>
      </a>
    </div>
  );
}

function ThreeBillboards() {
  const heroId = "hero-name";
  const expId = "poster-experience";
  const workId = "poster-work";

  return (
    <>
      {/* Billboard 1: Identity & Manifesto */}
      <article className="poster-bay poster-bay--1" aria-labelledby={heroId}>
        <div className="poster poster--identity">
          <header className="poster-header">
            <span className="poster-folio">victorbalaban.com</span>
          </header>

          <div className="poster-body">
            <h1 id={heroId} className="poster-title-hero">
              Victor Balaban
            </h1>
            <p className="poster-role">
              Senior Mobile &amp; Full-Stack Engineer
            </p>
            <p className="poster-summary">
              Building production mobile apps, local-first web tools, and AI
              agent workflows. Previously mobile engineer at Akiflow and startup
              CTO.
            </p>
          </div>

          <footer className="poster-footer">
            <ProfileButtons />
          </footer>
        </div>
      </article>

      {/* Billboard 2: Experience */}
      <article className="poster-bay poster-bay--2" aria-labelledby={expId}>
        <div className="poster poster--craft">
          <div className="poster-body">
            <h2 id={expId} className="poster-heading">
              Experience
            </h2>

            <ul className="poster-section-list">
              {EXPERIENCE.map((item) => (
                <li key={item.title} className="poster-section-item">
                  <span className="poster-item-title">{item.title}</span>
                  <span className="poster-item-desc">{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* Billboard 3: Open-Source Projects & Stack */}
      <article className="poster-bay poster-bay--3" aria-labelledby={workId}>
        <div className="poster poster--work">
          <header className="poster-header">
            <h2
              id={workId}
              className="poster-heading poster-heading--inverse"
            >
              Open-source &amp; Stack
            </h2>
          </header>

          <div className="poster-body">
            <nav aria-label="Open-source projects">
              <ul className="project-cards">
                {PROJECTS.map((project) => (
                  <li
                    key={project.href}
                    className={
                      project.featured
                        ? "project-card-item--featured"
                        : undefined
                    }
                  >
                    <a className="project-card-link" href={project.href}>
                      <Image
                        className="project-card-icon"
                        src={project.icon}
                        alt=""
                        width={24}
                        height={24}
                        aria-hidden="true"
                      />
                      <span className="project-card-name">{project.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <footer className="poster-footer">
            <div className="stack-grid" aria-label="Core engineering stack">
              {STACK.map((row) => (
                <div key={row.label} className="stack-row">
                  <span className="stack-label">{row.label}</span>
                  <span className="stack-values">{row.values}</span>
                </div>
              ))}
            </div>
          </footer>
        </div>
      </article>
    </>
  );
}

export function DigitalBusinessCard() {
  return (
    <main id="main" className="street-viewport">
      {/* Responsive street stage: 16:9 on desktop/landscape, 9:16 vertical on mobile/portrait */}
      <section
        className="street-stage"
        aria-label="Victor Balaban street billboards"
      >
        <picture className="street-backdrop">
          <source
            media="(max-width: 899px), (orientation: portrait)"
            type="image/avif"
            srcSet="/images/street-mobile-2k.avif 1440w, /images/street-mobile-4k.avif 2160w"
            sizes="(max-width: 599px) 160vw, 130vw"
          />
          <source
            media="(max-width: 899px), (orientation: portrait)"
            type="image/jpeg"
            srcSet="/images/street-mobile.jpg"
          />
          <source
            media="(min-width: 1440px) and (orientation: landscape)"
            type="image/avif"
            srcSet="/images/street-desktop-4k.avif"
          />
          <source
            type="image/avif"
            srcSet="/images/street-desktop-2k.avif 2560w, /images/street-desktop-4k.avif 3840w"
            sizes="(min-aspect-ratio: 16/9) 100vw, 178vh"
          />
          <img
            src="/images/street-desktop.jpg"
            alt="Sunlit sandstone street wall with a dark timber and steel three-bay poster kiosk framed by overhanging ivy and potted plants"
            className="street-backdrop-img"
            width={3840}
            height={2160}
            fetchPriority="high"
          />
        </picture>
        <ThreeBillboards />
      </section>
    </main>
  );
}
