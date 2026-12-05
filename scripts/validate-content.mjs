#!/usr/bin/env node
/**
 * Standalone validator for the public content repository.
 * Runs automatically in GitHub Actions on every Pull Request and can be run locally:
 *   node scripts/validate-content.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CONTENT = path.resolve(__dirname, "..");

const MAX_ASSET_BYTES = 500 * 1024; // 500 KB
const ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const HEX_RE = /^#[0-9a-fA-F]{6}$/;
const ALLOWED_EXT = new Set([".png", ".webp", ".svg"]);
const VALID_RARITIES = new Set(["common", "rare", "epic"]);
const VALID_AFFINITIES = new Set([
  "early_bird",
  "hydration_stretch",
  "active_mover",
  "sport_spirit",
  "kindness",
  "consistency",
]);
const VALID_CATEGORIES = new Set(["accessory", "decor"]);
const VALID_SLOTS = new Set([
  "aura",
  "back",
  "head",
  "eyes",
  "neck",
  "hand",
  "floor-left",
  "floor-right",
  "hanging",
  "wall-right",
]);
const VALID_QUEST_CATS = new Set(["hydration", "stretch", "movement", "sport", "social", "wellness"]);

const DANGEROUS_SVG_RE =
  /<\s*script\b|on[a-z]+\s*=|javascript:|data:text\/html|<\s*foreignObject\b|<\s*iframe\b|<\s*embed\b|<\s*object\b/i;

const errors = [];
const err = (file, msg) => errors.push(`❌ ${path.relative(CONTENT, file)}: ${msg}`);

function listJson(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .map((f) => path.join(dir, f));
}

function checkAsset(jsonFile, relUrl, expectedPrefix) {
  if (typeof relUrl !== "string" || !relUrl.startsWith(expectedPrefix)) {
    err(jsonFile, `Asset path must start with "${expectedPrefix}"`);
    return;
  }
  const subPath = path.normalize(relUrl.replace(/^\/content\//, ""));
  const abs = path.join(CONTENT, subPath);
  if (!abs.startsWith(CONTENT + path.sep)) {
    err(jsonFile, `Invalid asset path (path traversal detected): ${relUrl}`);
    return;
  }
  const ext = path.extname(abs).toLowerCase();
  if (!ALLOWED_EXT.has(ext)) {
    err(jsonFile, `Asset must be .png, .webp, or .svg (got ${ext})`);
    return;
  }
  if (!fs.existsSync(abs)) {
    err(jsonFile, `Asset file not found: ${subPath}`);
    return;
  }
  const stat = fs.statSync(abs);
  if (stat.size > MAX_ASSET_BYTES) {
    err(
      jsonFile,
      `Asset file too large (${Math.round(stat.size / 1024)}KB > 500KB limit). Please compress it.`
    );
  }
  if (ext === ".svg") {
    const raw = fs.readFileSync(abs, "utf8");
    if (DANGEROUS_SVG_RE.test(raw)) {
      err(
        jsonFile,
        `Unsafe SVG detected (script/event handler/javascript:/foreignObject forbidden): ${relUrl}`
      );
    }
  }
}

// 1. Validate Pets
const petIds = new Set();
for (const file of listJson(path.join(CONTENT, "pets"))) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    err(file, `Invalid JSON: ${e.message}`);
    continue;
  }
  const expectedId = path.basename(file, ".json");
  if (!ID_RE.test(data.id || "") || data.id !== expectedId) {
    err(file, `"id" must be kebab-case and match filename ("${expectedId}")`);
  }
  if (petIds.has(data.id)) err(file, `Duplicate pet id: ${data.id}`);
  petIds.add(data.id);

  if (typeof data.name !== "string" || data.name.trim().length < 2 || data.name.length > 40) {
    err(file, `"name" must be 2–40 characters`);
  }
  if (typeof data.tagline !== "string" || data.tagline.trim().length < 2 || data.tagline.length > 80) {
    err(file, `"tagline" must be 2–80 characters`);
  }
  if (typeof data.description !== "string" || data.description.trim().length < 4 || data.description.length > 240) {
    err(file, `"description" must be 4–240 characters`);
  }
  if (!VALID_RARITIES.has(data.rarity)) {
    err(file, `"rarity" must be one of: common, rare, epic`);
  }
  if (data.affinity != null && !VALID_AFFINITIES.has(data.affinity)) {
    err(
      file,
      `Invalid "affinity" (${data.affinity}). Choose one of: early_bird, hydration_stretch, active_mover, sport_spirit, kindness, consistency`
    );
  }
  if (data.accentColor && !HEX_RE.test(data.accentColor)) {
    err(file, `"accentColor" must be a hex color like #RRGGBB`);
  }
  if (!Array.isArray(data.stageNames) || data.stageNames.length !== 10) {
    err(file, `"stageNames" must be an array of exactly 10 stage names (Lv 1 → Lv 10)`);
  }
  if (typeof data.author !== "string" || data.author.trim().length < 1 || data.author.length > 40) {
    err(file, `"author" is required (1–40 characters)`);
  }
  checkAsset(file, data.image, "/content/assets/pets/");
  if (data.stageImages && typeof data.stageImages === "object") {
    for (const k of ["baby", "teen", "adult"]) {
      if (data.stageImages[k]) checkAsset(file, data.stageImages[k], "/content/assets/pets/");
    }
  }
}

// 2. Validate Items
const itemIds = new Set();
for (const file of listJson(path.join(CONTENT, "items"))) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    err(file, `Invalid JSON: ${e.message}`);
    continue;
  }
  const expectedId = path.basename(file, ".json");
  if (!ID_RE.test(data.id || "") || data.id !== expectedId) {
    err(file, `"id" must be kebab-case and match filename ("${expectedId}")`);
  }
  if (itemIds.has(data.id)) err(file, `Duplicate item id: ${data.id}`);
  itemIds.add(data.id);

  if (typeof data.name !== "string" || data.name.trim().length < 2 || data.name.length > 40) {
    err(file, `"name" must be 2–40 characters`);
  }
  if (!VALID_CATEGORIES.has(data.category)) {
    err(file, `"category" must be "accessory" or "decor"`);
  }
  if (!VALID_SLOTS.has(data.slot)) {
    err(file, `Invalid "slot" (${data.slot})`);
  }
  if (!Number.isInteger(data.price) || data.price < 5 || data.price > 5000) {
    err(file, `"price" must be an integer between 5 and 5000`);
  }
  if (data.minLevel != null && (!Number.isInteger(data.minLevel) || data.minLevel < 1 || data.minLevel > 10)) {
    err(file, `"minLevel" must be an integer from 1 to 10`);
  }
  if (typeof data.author !== "string" || data.author.trim().length < 1 || data.author.length > 40) {
    err(file, `"author" is required`);
  }
  checkAsset(file, data.image, "/content/assets/items/");
}

// 3. Validate Quests
const questIds = new Set();
for (const file of listJson(path.join(CONTENT, "quests"))) {
  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    err(file, `Invalid JSON: ${e.message}`);
    continue;
  }
  const expectedId = path.basename(file, ".json");
  if (!ID_RE.test(data.id || "") || data.id !== expectedId) {
    err(file, `"id" must be kebab-case and match filename ("${expectedId}")`);
  }
  if (questIds.has(data.id)) err(file, `Duplicate quest id: ${data.id}`);
  questIds.add(data.id);

  if (!VALID_QUEST_CATS.has(data.category)) {
    err(file, `"category" must be: hydration, stretch, movement, or sport`);
  }
  if (!Number.isInteger(data.expReward) || data.expReward < 1 || data.expReward > 100) {
    err(file, `"expReward" must be an integer between 1 and 100`);
  }
  if (!Number.isInteger(data.coinReward) || data.coinReward < 1 || data.coinReward > 100) {
    err(file, `"coinReward" must be an integer between 1 and 100`);
  }
  if (!Number.isInteger(data.maxPerDay) || data.maxPerDay < 1 || data.maxPerDay > 10) {
    err(file, `"maxPerDay" must be an integer between 1 and 10`);
  }
}

if (errors.length > 0) {
  console.error("Validation errors found:\n");
  for (const e of errors) console.error(e);
  process.exit(1);
}

console.log(
  `✅ OK — All content is valid! (${petIds.size} pets, ${itemIds.size} items, ${questIds.size} fit.eta quests)`
);
