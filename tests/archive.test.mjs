import { strict as assert } from "node:assert";
import { test } from "node:test";
import { existsSync, readFileSync } from "node:fs";

const root = "/2026";
const localeDir = "en";
const pages = new Map();
const readPage = (route) => {
  if (!pages.has(route)) {
    const file = `.next/server/pages/${localeDir}${route}.html`;
    assert.ok(existsSync(file), `Missing ${route}. Run npm run build before testing.`);
    pages.set(route, readFileSync(file, "utf8"));
  }
  return pages.get(route);
};
const data = (name) => JSON.parse(readFileSync(`data/2026/${name}.json`, "utf8"));
test(`2026 conference, speakers and scheduled papers`, () => {
  const program = readPage(`${root}/program`);
  for (const path of ["", "/program", "/authors", "/support"]) {
    assert.ok(readPage(root + path).includes(`<title`));
  }
  for (const speaker of data("speakers").filter((s) => !s.tba)) {
    const route = `${root}/keynotes/${speaker.slug}`;
    assert.ok(readPage(root).includes(`href="${route}"`), route);
    assert.ok(readPage(route).includes("About the speaker"), route);
  }
  for (const session of data("program").sessions) {
    if (!session.lectures) continue;
    assert.ok(program.includes(`id="${session.slug}"`), session.slug);
    for (const lecture of session.lectures) {
      const route = `${root}/papers/${lecture.paperId}`;
      const html = readPage(route);
      assert.ok(html.includes(`href="${root}/program#${session.slug}"`), route);
      assert.ok(html.includes(`dateTime="${lecture.startTime}"`), route);
    }
  }
});
test(`2026 local links, anchors and assets`, () => {
  const routes = Object.keys(
    JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8")).routes,
  )
    .map((route) =>
      route.startsWith(`/${localeDir}`) ? route.slice(`/${localeDir}`.length) : route,
    )
    .filter((route) => route === root || route.startsWith(`${root}/`));
  assert.ok(routes.length > 0);
  const base = "https://archive.invalid";
  for (const route of routes) {
    for (const [, href] of readPage(route).matchAll(/\s(?:href|src)="([^"]+)"/g)) {
      const url = new URL(href, base + route);
      if (url.origin !== base || url.pathname.startsWith("/_next/")) continue;
      const message = `${route} -> ${href}`;
      if (existsSync(`public${url.pathname}`) && !routes.includes(url.pathname)) continue;
      const target = readPage(url.pathname);
      if (url.hash) assert.ok(target.includes(`id="${url.hash.slice(1)}"`), message);
    }
  }
});
