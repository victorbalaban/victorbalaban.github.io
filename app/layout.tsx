import type { Metadata } from "next";
import "./globals.css";

const SITE_URL = "https://victorbalaban.com";
const SITE_TITLE = "Victor Balaban, Senior Mobile & Full-Stack Engineer";
const SITE_DESCRIPTION =
  "Building production mobile apps, local-first web tools, and AI agent workflows. Previously mobile engineer at Akiflow and startup CTO.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Victor Balaban",
    "Senior Mobile Engineer",
    "Full-Stack Engineer",
    "Flutter",
    "Dart",
    "iOS",
    "Swift",
    "Android",
    "Kotlin",
    "TypeScript",
    "JavaScript",
    "React",
    "WebAssembly",
    "Next.js",
    "SQLite",
    "OpenCV.js",
    "Java",
    "Node.js",
    "Firebase",
    "Google Cloud",
    "Cloud Functions",
    "CI/CD",
    "AI Agents",
    "Akiflow",
    "Gopostly",
    "Elektrobit",
    "Market Quarry",
    "Visual Diff Detector",
    "Brașov",
  ],
  authors: [{ name: "Victor Balaban", url: SITE_URL }],
  creator: "Victor Balaban",
  publisher: "Victor Balaban",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "profile",
    firstName: "Victor",
    lastName: "Balaban",
    username: "victorbalaban",
    url: SITE_URL,
    siteName: "Victor Balaban",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Victor Balaban",
      url: SITE_URL,
      jobTitle: "Senior Mobile & Full-Stack Engineer",
      description: SITE_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Brașov",
        addressCountry: "RO",
      },
      sameAs: [
        "https://www.linkedin.com/in/victor-balaban/",
        "https://github.com/victorbalaban",
      ],
      knowsAbout: [
        "Flutter",
        "Dart",
        "Mobile Architecture",
        "iOS",
        "Swift",
        "Android",
        "Kotlin",
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "WebAssembly",
        "SQLite",
        "OpenCV.js",
        "Java",
        "Node.js",
        "Firebase",
        "Google Cloud",
        "Cloud Functions",
        "CI/CD",
        "AI Agents",
      ],
      knowsLanguage: [
        { "@type": "Language", name: "English" },
        { "@type": "Language", name: "German" },
        { "@type": "Language", name: "Romanian" },
      ],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Universitatea Transilvania din Brașov",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Hochschule Heilbronn",
        },
      ],
    },
    {
      "@type": "SoftwareSourceCode",
      name: "Market Quarry",
      url: `${SITE_URL}/market-quarry/`,
      codeRepository: "https://github.com/victorbalaban/market-quarry",
      programmingLanguage: ["TypeScript", "SQL"],
      runtimePlatform: "Next.js, SQLite",
      description:
        "Local-first, zero-API-key e-commerce intelligence workbench combining a Next.js dashboard and local SQLite persistence with agentic workflows, deterministic scraping across RO/EU/US/DTC storefronts, regional VAT stripping, ECB FX normalization, Voice-of-Customer mining, and provenance tagging.",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "Visual Diff Detector",
      url: `${SITE_URL}/visual-diff-detector/`,
      codeRepository: "https://github.com/victorbalaban/visual-diff-detector",
      programmingLanguage: ["JavaScript", "WebAssembly"],
      runtimePlatform: "Browser, Web Worker, OpenCV.js 4.8.0",
      description:
        "Zero-backend, privacy-preserving instant image comparison utility running OpenCV.js via WebAssembly in a dedicated Web Worker with zero-copy ArrayBuffer transfers, explicit WASM heap cleanup, aspect-ratio-aware alignment, live threshold tuning, and four visualization modes (Boxes, Heatmap, Mask, Split Slider).",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "SoftwareSourceCode",
      name: "Loftpost",
      url: `${SITE_URL}/loftpost/`,
      codeRepository: "https://github.com/victorbalaban/loftpost",
      programmingLanguage: ["Dart"],
      runtimePlatform: "Flutter PWA",
      description: "Open-source Flutter PWA project.",
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="preconnect"
          href="https://cdn.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
