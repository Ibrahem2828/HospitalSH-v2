import { access, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const requiredFiles = [
  "apps/web/package.json",
  "apps/api/package.json",
  "apps/web/src/lib/supabase/client.ts",
  "apps/web/src/lib/supabase/server.ts",
  "apps/web/src/lib/supabase/middleware.ts",
  "apps/web/src/middleware.ts",
  "apps/web/.env.local.example",
  "apps/api/src/main.ts",
  "apps/api/src/health/health.controller.ts",
  "docs/01-PHASE-1-SUPABASE-AND-SCAFFOLDING.md"
];

function fail(message) {
  throw new Error(message);
}

function validateEmptyEnvironmentExample(filePath, content) {
  const assignments = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));

  for (const assignment of assignments) {
    const separator = assignment.indexOf("=");
    if (separator < 1) fail(`${filePath} contains an invalid environment assignment.`);
    if (assignment.slice(separator + 1).trim()) {
      fail(`${filePath} must contain placeholder values only.`);
    }
  }

  if (/https?:\/\/[^\s#]+/i.test(content) || /eyJ[A-Za-z0-9_-]{20,}/.test(content)) {
    fail(`${filePath} appears to contain a real Supabase URL or key.`);
  }
}

async function run() {
  const passed = [];

  for (const file of requiredFiles) {
    await access(path.join(root, file));
  }
  passed.push(`${requiredFiles.length} required Phase 1 files exist`);

  const rootEnvPath = ".env.example";
  const webEnvPath = "apps/web/.env.local.example";
  validateEmptyEnvironmentExample(
    rootEnvPath,
    await readFile(path.join(root, rootEnvPath), "utf8")
  );
  validateEmptyEnvironmentExample(
    webEnvPath,
    await readFile(path.join(root, webEnvPath), "utf8")
  );
  passed.push("environment examples contain empty placeholders only");

  const browserClient = await readFile(
    path.join(root, "apps/web/src/lib/supabase/client.ts"),
    "utf8"
  );
  if (/SUPABASE_SECRET_KEY|SERVICE_ROLE|service[_ -]?role/i.test(browserClient)) {
    fail("The browser Supabase client references a secret or service-role key.");
  }
  passed.push("browser client contains no secret or service-role key reference");

  const gitignore = await readFile(path.join(root, ".gitignore"), "utf8");
  const ignoreLines = gitignore.split(/\r?\n/).map((line) => line.trim());
  if (!ignoreLines.includes(".env.*") && !ignoreLines.includes("apps/web/.env.local")) {
    fail(".gitignore does not ignore .env.local files.");
  }
  if (!ignoreLines.includes("!**/.env.local.example")) {
    fail(".gitignore does not allow the web environment example to be committed.");
  }
  passed.push(".env.local files are ignored and the example is allowed");

  const webPackage = JSON.parse(
    await readFile(path.join(root, "apps/web/package.json"), "utf8")
  );
  const apiPackage = JSON.parse(
    await readFile(path.join(root, "apps/api/package.json"), "utf8")
  );
  for (const dependency of ["@supabase/supabase-js", "@supabase/ssr"]) {
    if (!webPackage.dependencies?.[dependency]) {
      fail(`${dependency} is missing from apps/web.`);
    }
    if (apiPackage.dependencies?.[dependency] || apiPackage.devDependencies?.[dependency]) {
      fail(`${dependency} must not be installed in apps/api during Phase 1.`);
    }
  }
  passed.push("Supabase packages are scoped to apps/web");

  console.log("Phase 1 check passed:");
  passed.forEach((message) => console.log(`- ${message}`));
}

run().catch((error) => {
  console.error("Phase 1 check failed:");
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
