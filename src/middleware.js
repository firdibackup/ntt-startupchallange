import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher([
  "/data-startup(.*)",
  "/data-partner(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  const { orgRole } = await auth();
  const { pathname } = req.nextUrl;

  if (isProtectedRoute(req)) await auth.protect();

  if (
    orgRole !== "org:admin" &&
    pathname.includes("/data-startup") &&
    pathname.includes("/data-partner")
  ) {
    return new Response("Forbidden", { status: 403 });
  }
});

// Run Clerk only where auth is needed. On public pages the Clerk dev instance
// redirected Googlebot through its handshake, which answers with
// `X-Robots-Tag: noindex, nofollow` and got the whole site de-indexed.
export const config = {
  matcher: ["/data-startup/:path*", "/data-partner/:path*", "/(api|trpc)(.*)"],
};
