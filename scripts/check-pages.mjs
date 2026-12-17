import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";
import { join } from "node:path";

import { installerUrl, releaseUrl, checksumUrl, version } from "../src/release.js";
const root = "https://github.com/CaptainLand/AporiaX/releases";
assert.equal(installerUrl, root+"/download/local-v"+version+"/AporiaX-Local-Setup-"+version+"-x64.exe");
assert.equal(releaseUrl, root+"/tag/local-v"+version);
assert.equal(checksumUrl, root+"/download/local-v"+version+"/SHA256SUMS-"+version+".txt");

const routes = /(?:\/authorize\/desktop|\/auth\/|\/api\/|\/account\/|desktop_authorize|AuthProvider|Aporia Cloud|安装包准备中|Coming soon|VITE_APORIA_API_URL|登录 Aporia|创建账号|打开账户|releases\/latest)/i;
const index = await readFile("dist/index.html","utf8");
assert(index.includes('/AporiaX_web/assets/'), "Check the GitHub Pages base path");
const guide = await readFile("dist/guide/index.html","utf8");
const markdown = await readFile("dist/guide/AporiaX-使用教程.md","utf8");
const chapters = Array.from(markdown.matchAll(/<a id="([a-z-]+)"><\/a>/g), m => m[1]);
assert(chapters.includes("api-key"), "Desktop API help link must still work");
assert.deepEqual(Array.from(guide.matchAll(/<h2 id="([a-z-]+)"/g), m => m[1]), chapters);
assert(guide.includes("Local " + version) && markdown.includes("Local " + version), "Review the Local guide for this release");
const pictures = Array.from(markdown.matchAll(/!\[.*?\]\((assets\/[^)]+)\)/g), m => m[1]);
assert.deepEqual(Array.from(guide.matchAll(/<figure>[^]*?<img [^>]*src="(assets\/[^"]+)"/g), m => m[1]), pictures);
for (const image of pictures) await access(join("dist/guide", image));
for (const name of await readdir("dist",{recursive:true})) {
  if (!/\.(?:html|css|js|md|json)$/.test(name)) continue;
  const text = await readFile(join("dist",name),"utf8");
  assert(!routes.test(text), "Unexpected account or release link: " + name);
  for (const [,url] of text.matchAll(/(?:href|src)="(https?:\/\/[^"]+)"/g)) {
    assert(["github.com","api-docs.deepseek.com"].includes(new URL(url).hostname), "Review external link: " + url);
  }
}
const {copy} = JSON.parse(await readFile("src/product.json","utf8"));
for (const t of Object.values(copy)) {
  for (const {image} of [...t.steps,...t.capabilities]) await access("dist/product/"+image+".png");
}
console.log("Verified Pages paths, tutorial, product images and account-free static bundle.");
