// Tells Bing and other IndexNow search engines which pages changed. Google doesn't use IndexNow.
// Run it after a push, once the new version is live:
//   node _src/indexnow.mjs              pages updated in the last 7 days
//   node _src/indexnow.mjs 2026-12-27   pages updated on or after that date
// Add --dry-run to print the list without sending it.
// The key is public by design: search engines read /<key>.txt to check that we own the site.
import { site } from "./config/site.mjs";

const KEY = "68a1fa7e335b7bd12f5ad960fed53278";
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
const since = args.find((a) => !a.startsWith("--")) ?? weekAgo;

function stop(message) {
  console.error(message);
  process.exit(1);
}

async function readLive(path) {
  const res = await fetch(`${site.origin}${path}`, { cache: "no-store" });
  if (!res.ok) stop(`${site.origin}${path} returned ${res.status}. Is the push live yet?`);
  return res.text();
}

if (!/^\d{4}-\d{2}-\d{2}$/.test(since)) stop(`"${since}" is not a date like 2026-12-27.`);

// Read the live sitemap, not the local one, so only published pages are sent.
const sitemap = await readLive("/sitemap.xml");
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g)]
  .filter(([, , updated]) => updated >= since)
  .map(([, url]) => url);

if (!urlList.length) stop(`No live pages updated since ${since}.`);
console.log(`Pages updated since ${since}:\n${urlList.join("\n")}`);
if (dryRun) process.exit(0);

const keyPath = `/${KEY}.txt`;
if ((await readLive(keyPath)).trim() !== KEY) stop(`${keyPath} does not contain the key.`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(site.origin).host,
    key: KEY,
    keyLocation: `${site.origin}${keyPath}`,
    urlList,
  }),
});
if (!res.ok) stop(`IndexNow refused the request: ${res.status} ${await res.text()}`);
console.log(`\nSent ${urlList.length} page(s) to IndexNow (${res.status}).`);
