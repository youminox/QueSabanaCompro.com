#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json from src/content/articles/*.json
 * and syncs status ("completed" | "pending") in data/seo-plan.json.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMAGE_BYTES = 100 * 1024;

function countWords(article) {
  const parts = [];
  if (article.title) parts.push(article.title);
  if (article.directAnswer) parts.push(article.directAnswer);
  for (const s of article.sections || []) {
    if (s.heading) parts.push(s.heading);
    for (const p of s.paragraphs || []) parts.push(p);
    for (const b of s.bullets || []) parts.push(b);
    if (s.callout?.text) parts.push(s.callout.text);
    if (s.table?.rows) {
      for (const r of s.table.rows) parts.push(r.join(" "));
    }
  }
  for (const p of article.products || []) {
    parts.push(p.name || "", p.bestFor || "", p.analysis || "");
    for (const x of p.keySpecs || []) parts.push(x);
    for (const x of p.pros || []) parts.push(x);
    for (const x of p.cons || []) parts.push(x);
  }
  if (article.comparisonTable?.rows) {
    for (const r of article.comparisonTable.rows) parts.push(r.join(" "));
  }
  if (article.buyersGuide) {
    parts.push(article.buyersGuide.heading || "");
    for (const p of article.buyersGuide.paragraphs || []) parts.push(p);
  }
  for (const f of article.faqs || []) {
    parts.push(f.question || "", f.answer || "");
  }
  return parts
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function validWebp(imgPath) {
  if (!imgPath || typeof imgPath !== "string") return false;
  const abs = path.join(PUBLIC_DIR, imgPath.replace(/^\/+/, ""));
  if (!fs.existsSync(abs)) return false;
  const st = fs.statSync(abs);
  return st.size > 0 && st.size < MAX_IMAGE_BYTES;
}

fs.mkdirSync(ARTICLES_DIR, { recursive: true });
const plan = fs.existsSync(PLAN_PATH) ? JSON.parse(fs.readFileSync(PLAN_PATH, "utf8")) : [];
const planBySlug = new Map(plan.map((p) => [p.slug, p]));

const files = fs
  .readdirSync(ARTICLES_DIR)
  .filter((f) => f.endsWith(".json"))
  .sort();

const indexEntries = [];
const completedSlugs = new Set();

for (const file of files) {
  const fp = path.join(ARTICLES_DIR, file);
  const a = JSON.parse(fs.readFileSync(fp, "utf8"));
  const p = planBySlug.get(a.slug);
  const wc = countWords(a);
  a.wordCount = wc;
  a.readTime = `${Math.max(4, Math.ceil(wc / 210))} min de lectura`;
  if (p) {
    a.seoStatus = p.seoStatus;
    a.releaseAt = p.releaseAt;
    a.publishedAt = p.releaseAt;
    a.updatedAt = p.releaseAt;
    a.requiresImage = p.requiresImage;
    if (p.requiresImage) {
      a.image = `/images/articles/${a.slug}.webp`;
      a.imageWidth = 840;
      a.imageHeight = 560;
      a.imageAlt = a.imageAlt || a.title;
    } else {
      a.image = null;
      a.imageWidth = null;
      a.imageHeight = null;
      a.imageAlt = null;
    }
  }
  fs.writeFileSync(fp, JSON.stringify(a, null, 2) + "\n", "utf8");

  const hasImg = a.type === "transactional" && a.requiresImage && validWebp(a.image);
  indexEntries.push({
    slug: a.slug,
    type: a.type,
    transactionalSubtype: a.type === "transactional" ? a.transactionalSubtype : null,
    cluster: a.cluster,
    title: a.title,
    metaDescription: a.metaDescription,
    primaryKeyword: a.primaryKeyword,
    wordCount: wc,
    requiresImage: Boolean(hasImg),
    image: hasImg ? a.image : null,
    imageWidth: hasImg ? a.imageWidth || 840 : null,
    imageHeight: hasImg ? a.imageHeight || 560 : null,
    imageAlt: hasImg ? a.imageAlt || a.title : null,
    readTime: a.readTime,
    seoStatus: a.seoStatus,
    releaseAt: a.releaseAt,
    publishedAt: a.publishedAt,
    updatedAt: a.updatedAt,
  });
  completedSlugs.add(a.slug);
}

// Sort by plan ID order
indexEntries.sort((a, b) => {
  const ia = planBySlug.get(a.slug)?.id ?? 9999;
  const ib = planBySlug.get(b.slug)?.id ?? 9999;
  return ia - ib;
});

fs.writeFileSync(INDEX_PATH, JSON.stringify(indexEntries, null, 2) + "\n", "utf8");

if (plan.length > 0) {
  for (const item of plan) {
    item.status = completedSlugs.has(item.slug) ? "completed" : "pending";
  }
  const lines = plan.map((o) => "  " + JSON.stringify(o));
  fs.writeFileSync(PLAN_PATH, "[\n" + lines.join(",\n") + "\n]\n", "utf8");
}

console.log(
  `Rebuilt data/article-index.json (${indexEntries.length} articles). Completed in plan: ${completedSlugs.size}/${plan.length}.`
);
