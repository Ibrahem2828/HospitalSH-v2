import { access, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const requiredDirectories = [
  "apps/web",
  "apps/api",
  "packages/contracts",
  "packages/database",
  "packages/config",
  "docs",
  "scripts"
];
const requiredFiles = [
  "README.md",
  ".gitignore",
  ".editorconfig",
  ".env.example",
  "package.json"
];

for (const entry of [...requiredDirectories, ...requiredFiles]) {
  await access(path.join(root, entry));
}

JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));

const envExample = await readFile(path.join(root, ".env.example"), "utf8");
const assignments = envExample
  .split(/\r?\n/)
  .filter((line) => line && !line.startsWith("#"));

if (assignments.some((line) => !line.endsWith("="))) {
  throw new Error(".env.example must contain empty placeholder values only.");
}

const gitignore = await readFile(path.join(root, ".gitignore"), "utf8");
if (!gitignore.split(/\r?\n/).includes(".env.*")) {
  throw new Error(".gitignore does not ignore .env.local through .env.*.");
}

console.log("Phase 0 check passed: structure, JSON, environment placeholders, and ignores are valid.");
