// Fails if any internal link, image, video or anchor in the exported site points at nothing.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const out = "out";
const walk = (d) => readdirSync(d).flatMap((f) => { const p = path.join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk(out).filter((f) => f.endsWith(".html"));
const bad = [];
let count = 0;
for (const page of pages) {
  const html = readFileSync(page, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
  for (const [, url] of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    count++;
    const [file, hash] = url.split("#");
    let target = file ? path.join(file.startsWith("/") ? out : path.dirname(page), file.split("?")[0]) : page;
    if (existsSync(target) && statSync(target).isDirectory()) target = path.join(target, "index.html");
    if (!existsSync(target)) bad.push(`${page}: ${url}`);
    else if (hash && target.endsWith(".html") && !readFileSync(target, "utf8").includes(`id="${hash}"`)) bad.push(`${page}: missing anchor ${url}`);
  }
}
console.log(`${pages.length} pages, ${count} internal references, ${bad.length} broken`);
if (bad.length) { console.log(bad.join("\n")); process.exit(1); }
