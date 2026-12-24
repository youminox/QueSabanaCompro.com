#!/usr/bin/env node
/**
 * Full Article SEO, Word Count, Anti-Cliché & Image Guardrail Validator for QueSabanaCompro.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");

const BANNED_PHRASES = [
  "en el mundo actual",
  "en la era digital actual",
  "sumérgete en",
  "sumergete en",
  "ya seas un experto o un principiante",
  "en conclusión,",
  "en conclusion,",
  "es crucial destacar que",
];

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const planBySlug = new Map(plan.map((p) => [p.slug, p]));
const errors = [];

const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

let txOk = 0;
let infoOk = 0;
let imgOk = 0;

for (const file of files) {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8"));
  const p = planBySlug.get(a.slug);
  if (!p) {
    errors.push(`Orphan article not in seo-plan.json: ${file}`);
    continue;
  }

  const minWords = a.type === "transactional" ? 1100 : 850;
  if (!a.wordCount || a.wordCount < minWords) {
    errors.push(`WORD COUNT TOO LOW on ${a.slug} (${a.type}): ${a.wordCount} < ${minWords}`);
  } else if (a.type === "transactional") {
    txOk++;
  } else {
    infoOk++;
  }

  if (!a.directAnswer || a.directAnswer.length < 120) {
    errors.push(`Short or missing directAnswer on ${a.slug}`);
  }
  const renderedH2s =
    (Array.isArray(a.sections) ? a.sections.length : 0) +
    (a.comparisonTable ? 1 : 0) +
    (Array.isArray(a.products) && a.products.length > 0 ? 1 : 0) +
    (a.buyersGuide ? 1 : 0) +
    (Array.isArray(a.faqs) && a.faqs.length > 0 ? 1 : 0);

  if (a.type === "informational" && (!Array.isArray(a.sections) || a.sections.length < 4)) {
    errors.push(`Too few H2 sections on informational ${a.slug}: ${a.sections?.length || 0} (need >= 4)`);
  }
  if (a.type === "transactional" && (renderedH2s < 5 || !Array.isArray(a.sections) || a.sections.length < 2)) {
    errors.push(`Too few rendered H2 sections on transactional ${a.slug}: ${renderedH2s}`);
  }
  if (!Array.isArray(a.faqs) || a.faqs.length < 3) {
    errors.push(`Need >= 3 FAQs on ${a.slug}`);
  }
  if (!Array.isArray(a.products) || a.products.length < 1) {
    errors.push(`Missing Amazon product card(s) on ${a.slug}`);
  }
  if (a.type === "transactional" && a.products.length < 2) {
    errors.push(`Transactional ${a.slug} should compare >= 2 real Amazon models`);
  }

  // Check banned AI clichés
  const fullText = JSON.stringify(a).toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (fullText.includes(phrase)) {
      errors.push(`Banned AI cliché "${phrase}" found in ${a.slug}`);
    }
  }

  // Check temporal link safety
  for (const rel of a.relatedSlugs || []) {
    const t = planBySlug.get(rel);
    if (!t) errors.push(`Broken relatedSlug "${rel}" in ${a.slug}`);
    else if (t.releaseAt > a.releaseAt) {
      errors.push(`Future link in ${a.slug} (${a.releaseAt}) -> ${rel} (${t.releaseAt})`);
    }
  }

  // Check strict image cap & <100 KB WebP
  if (p.requiresImage) {
    const imgPath = path.join(IMAGES_DIR, `${a.slug}.webp`);
    if (!fs.existsSync(imgPath)) {
      errors.push(`Missing required WebP image for ${a.slug}`);
    } else {
      const sz = fs.statSync(imgPath).size;
      if (sz >= 100 * 1024) errors.push(`Image >= 100 KB on ${a.slug}: ${sz} bytes`);
      else imgOk++;
    }
  } else if (a.image) {
    errors.push(`Unauthorized image set on non-image article ${a.slug}`);
  }
}

const allWebps = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];
if (allWebps.length > 20) {
  errors.push(`IMAGE HARD CAP EXCEEDED: ${allWebps.length} > 20 WebP files on disk!`);
}

console.log("=== ARTICLE VALIDATION SUMMARY ===");
console.log(
  `Files checked: ${files.length}/${plan.length} | Transactional OK: ${txOk} | Informational OK: ${infoOk} | Valid Images: ${imgOk}/20 (disk total: ${allWebps.length}/20)`
);

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors.slice(0, 40)) console.error("  -", e);
  if (errors.length > 40) console.error(`  ...and ${errors.length - 40} more`);
  process.exit(1);
}
console.log("\nALL ARTICLE VALIDATION CHECKS PASSED.");
