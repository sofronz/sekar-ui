import { chromium } from "playwright-core";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, resolve } from "node:path";

/**
 * Generate README screenshots from the built preview app.
 *
 * Usage:
 *   bun run build
 *   bun run screenshots
 */
const root = resolve(import.meta.dirname, "..");
const dist = resolve(root, "apps/preview/dist");
const out = resolve(root, "docs/screenshots");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".json": "application/json",
};

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");
    const filePath = resolve(dist, `.${url.pathname === "/" ? "/index.html" : url.pathname}`);
    if (!filePath.startsWith(dist)) {
      response.writeHead(403).end();
      return;
    }
    const body = await readFile(filePath);
    response.writeHead(200, { "content-type": MIME[extname(filePath)] ?? "application/octet-stream" });
    response.end(body);
  } catch {
    const body = await readFile(resolve(dist, "index.html"));
    response.writeHead(200, { "content-type": MIME[".html"] });
    response.end(body);
  }
});

await new Promise((resolveServer) => server.listen(4173, "127.0.0.1", resolveServer));

const shots = [
  { name: "dashboard", hash: "#/", height: 1100 },
  { name: "transactions", hash: "#/transactions", height: 1000 },
  { name: "transaction-detail", hash: "#/transactions/%23TRX-78492", height: 1000 },
  { name: "users", hash: "#/users", height: 1000 },
  { name: "products", hash: "#/products", height: 1000 },
  { name: "analytics", hash: "#/analytics", height: 1000 },
  { name: "components", hash: "#/components/data-table", height: 1100 },
  { name: "mail-welcome", hash: "#/mail/welcome", height: 1100 },
];

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  channel: process.env.CHROME_PATH ? undefined : "chrome",
  headless: true,
});

for (const shot of shots) {
  // Page baru per screenshot memastikan initial hash route dimuat bersih.
  const page = await browser.newPage({
    viewport: { width: 1440, height: shot.height },
    deviceScaleFactor: 1,
  });
  await page.goto(`http://127.0.0.1:4173/${shot.hash}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  await page.screenshot({ path: resolve(out, `${shot.name}.png`) });
  await page.close();
  console.log(`captured ${shot.name}.png`);
}

await browser.close();
server.close();
