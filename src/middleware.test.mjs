// Run: node --test src/middleware.test.mjs
// Public pages must never go through Clerk: its handshake redirect answers
// with `X-Robots-Tag: noindex`, which drops them from Google.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server.js";

const source = readFileSync(new URL("./middleware.js", import.meta.url), "utf8");
// middleware.js imports Clerk (Next runtime only), so read its config literal.
const configLiteral = source.split("export const config =")[1].trim().replace(/;$/, "");
const config = new Function(`return ${configLiteral}`)();
const matches = (url) => unstable_doesMiddlewareMatch({ config, url });

test("Clerk middleware skips public pages", () => {
  for (const url of ["/", "/team", "/gallery/2026", "/about", "/sign-out"]) {
    assert.equal(matches(url), false, url);
  }
});

test("Clerk middleware still guards protected routes and API", () => {
  for (const url of ["/data-startup", "/data-startup/x", "/data-partner", "/api/get-news"]) {
    assert.equal(matches(url), true, url);
  }
});
