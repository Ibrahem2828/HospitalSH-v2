import { access } from "node:fs/promises";
import path from "node:path";

const requiredDocs = [
  "00-PHASE-0-FOUNDATION.md",
  "01-PHASE-1-SUPABASE-AND-SCAFFOLDING.md",
  "BACKEND_REBUILD_ANALYSIS.md",
  "BACKEND_REBUILD_PLAN.md",
  "API_CONTRACT.md",
  "DATABASE_SCHEMA.md",
  "PERMISSIONS_MATRIX.md",
  "SUPABASE_SETUP.md",
  "MIGRATION_NOTES.md",
  "RISKS_AND_DECISIONS.md"
];

for (const document of requiredDocs) {
  await access(path.join(process.cwd(), "docs", document));
}

console.log(`Documentation check passed: ${requiredDocs.length} required files exist.`);
