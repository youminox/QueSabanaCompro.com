#!/usr/bin/env node
/**
 * Vault ISR Manager CLI for QueSabanaCompro.com (modeled on fuxion.site)
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 5
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

const args = process.argv.slice(2);
const cmd = args[0] || "status";
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const today = todayIso();

if (cmd === "status") {
  let activeNow = 0;
  let day1Indexed = 0;
  let vaultPendingRelease = 0;
  let completedFiles = 0;
  const byMonth = {};

  for (const item of plan) {
    if (item.status === "completed") completedFiles++;
    const isPublished =
      item.seoStatus === "indexed" || (item.seoStatus === "vault" && today >= item.releaseAt);
    if (isPublished) activeNow++;
    if (item.seoStatus === "indexed") day1Indexed++;
    else if (today < item.releaseAt) {
      vaultPendingRelease++;
      const ym = item.releaseAt.slice(0, 7);
      byMonth[ym] = (byMonth[ym] || 0) + 1;
    }
  }

  console.log("=== QUE SABANA COMPRO — VAULT ISR STATUS ===");
  console.log(`Date (UTC): ${today}`);
  console.log(`Total Plan: ${plan.length} | Written on disk: ${completedFiles}/${plan.length}`);
  console.log(`Day-1 Indexed: ${day1Indexed} | Currently Active: ${activeNow} | Still in Vault: ${vaultPendingRelease}`);
  console.log("Upcoming Vault Releases by Month:", byMonth);
} else if (cmd === "release") {
  const countIdx = args.indexOf("--count");
  const count = countIdx >= 0 ? Number(args[countIdx + 1]) : 0;
  if (!Number.isInteger(count) || count <= 0) {
    console.error("Usage: node scripts/manage_vault.mjs release --count <N>");
    process.exit(1);
  }
  const candidates = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > today)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const c of candidates) {
    c.seoStatus = "indexed";
    c.releaseAt = today;
    const fp = path.join(ARTICLES_DIR, `${c.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = today;
      art.publishedAt = today;
      art.updatedAt = today;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const lines = plan.map((o) => "  " + JSON.stringify(o));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
  console.log(`Manually released ${candidates.length} vault articles to ${today}. Run rebuild-article-index.mjs next.`);
} else {
  console.error("Unknown command. Use: status | release --count N");
  process.exit(1);
}
