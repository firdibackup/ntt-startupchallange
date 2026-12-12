export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Internal dashboards and auth/API routes have no search value.
      disallow: ["/api/", "/data-startup", "/data-partner", "/sign-out"],
    },
    sitemap: "https://www.ntt-startupchallenge.com/sitemap.xml",
  };
}
