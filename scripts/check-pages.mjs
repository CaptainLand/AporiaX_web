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
assert((await readFile("dist/guide/index.html","utf8")).includes('id="api-key"'));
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
