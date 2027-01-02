import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { globby } from "globby";
import subsetFont from "subset-font";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "fonts-src/xiaolai-mono.woff2");
const target = path.join(root, "public/fonts/xiaolai/xiaolai-mono.woff2");
const cacheFile = path.join(root, "node_modules/.cache/curve-font-subset.json");

const scanFiles = await globby(
  [
    "**/*.{md,vue,mjs,js,ts,json,yml,yaml,html}",
    "!node_modules/**",
    "!.git/**",
    "!fonts-src/**",
    "!public/**",
    "!.vitepress/dist/**",
    "!.vitepress/cache/**",
  ],
  { cwd: root, absolute: true },
);

const chars = new Set();
for (let code = 32; code <= 126; code += 1) chars.add(String.fromCharCode(code));
chars.add("你好，欢迎来到洛嗷呜の小站");

for (const file of scanFiles) {
  const text = await fs.readFile(file, "utf-8");
  for (const char of text) {
    const code = char.codePointAt(0);
    if (code >= 32 && code !== 127) chars.add(char);
  }
}

const text = [...chars].join("");
const hash = createHash("sha256")
  .update(text)
  .update(await fs.readFile(source))
  .digest("hex");

let cachedHash = "";
try {
  cachedHash = JSON.parse(await fs.readFile(cacheFile, "utf-8")).hash;
} catch {
  // 没有缓存时重新生成
}

let targetExists = true;
try {
  await fs.access(target);
} catch {
  targetExists = false;
}

if (targetExists && cachedHash === hash) {
  console.log(`[fonts] 小赖字体子集无需更新（${chars.size} 个字符）`);
  process.exit(0);
}

console.log(`[fonts] 正在裁剪小赖字体：${chars.size} 个字符...`);
const sourceFont = await fs.readFile(source);
const subsetBuffer = await subsetFont(sourceFont, text, {
  targetFormat: "woff2",
  noHinting: true,
});
await fs.mkdir(path.dirname(target), { recursive: true });
await fs.writeFile(target, subsetBuffer);
await fs.mkdir(path.dirname(cacheFile), { recursive: true });
await fs.writeFile(cacheFile, JSON.stringify({ hash }));
console.log(
  `[fonts] 已生成 public/fonts/xiaolai/xiaolai-mono.woff2（${(subsetBuffer.length / 1024).toFixed(1)} KB）`,
);
