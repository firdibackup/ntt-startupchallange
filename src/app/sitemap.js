import { GALLERY_BY_YEAR } from "@/constant/gallery-content";
import {
  TOP_20_STARTUPS_BY_YEAR,
  TOP_STARTUP_FINALISTS_BY_YEAR,
} from "@/constant/top-startup";

const SITE_URL = "https://www.ntt-startupchallenge.com";

// Only final, indexable URLs (status 200, self-canonical). Redirecting paths
// such as /gallery, /nsc-2026 and the year-less top-20/top-50 pages are left out.
// lastModified is omitted on purpose: `new Date()` on every build tells Google
// that every page changed, which makes the value worthless.
export default function sitemap() {
  const staticPages = [
    { path: "/", changeFrequency: "weekly", priority: 1 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/agenda", changeFrequency: "weekly", priority: 0.7 },
    { path: "/why-attend", changeFrequency: "monthly", priority: 0.7 },
    { path: "/register", changeFrequency: "monthly", priority: 0.7 },
    { path: "/team", changeFrequency: "monthly", priority: 0.5 },
    { path: "/nsc-2025", changeFrequency: "yearly", priority: 0.6 },
    { path: "/nsc-2024", changeFrequency: "yearly", priority: 0.5 },
    { path: "/infographics", changeFrequency: "yearly", priority: 0.4 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.2 },
  ];

  const yearPages = [
    ...Object.keys(GALLERY_BY_YEAR).map((y) => `/gallery/${y}`),
    ...Object.keys(TOP_20_STARTUPS_BY_YEAR).map(
      (y) => `/top-20-startup-of-ntt-challange/${y}`
    ),
    ...Object.keys(TOP_STARTUP_FINALISTS_BY_YEAR).map(
      (y) => `/top-50-startup-of-ntt-challange/${y}`
    ),
  ].map((path) => ({ path, changeFrequency: "yearly", priority: 0.6 }));

  return [...staticPages, ...yearPages].map(
    ({ path, changeFrequency, priority }) => ({
      url: `${SITE_URL}${path}`,
      changeFrequency,
      priority,
    })
  );
}
