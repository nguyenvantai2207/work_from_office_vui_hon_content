# AGENTS.md — AI Agent Guide for Contributing Pets, Gear & Quests

Welcome, AI Agent! This is the **public content repository** (`content/` submodule) for **WFO Vui Hơn × fit.eta**.
Employees across the company (including non-programmers) will ask you to **add new pet species**, **add wearable pet accessories or nest decor**, or **add new `fit.eta` movement quests**.

> **Golden Rule:** Every pet, item, or quest is a single standalone JSON file plus an optional image asset. Never touch other contributors' files — that guarantees zero merge conflicts!

---

## 1. Adding a New Pet Species (`pets/<id>.json`)

1. Choose a lowercase `kebab-case` `id` (e.g., `capybara`, `baby-owl`, `fit-turtle`).
2. Generate or prepare an illustration following `ART_STYLE_GUIDE.md` and save it to:
   - `assets/pets/<id>.png` (or `.webp`, `.svg`, size `<= 500KB`, `1:1` square, transparent background).
3. Create `pets/<id>.json` *(note: `"image"` must keep the `/content/assets/pets/...` runtime URL prefix!)*:

```json
{
  "id": "capybara",
  "name": "Capybara Thư Giãn",
  "nameEn": "Chill Capybara",
  "tagline": "Đi làm bình tĩnh, uống nước đều đặn",
  "taglineEn": "Calm at the office, always staying hydrated",
  "description": "Luôn giữ tâm bất biến giữa dòng deadline, rất thích giãn cơ cùng đồng nghiệp.",
  "descriptionEn": "Always calm under deadlines and loves stretching with teammates.",
  "rarity": "common",
  "affinity": "hydration_stretch",
  "image": "/content/assets/pets/capybara.png",
  "accentColor": "#e9a96b",
  "stageNames": [
    "Quả trứng bí ẩn",
    "Capy sơ sinh",
    "Capy ham ăn",
    "Capy tập đi",
    "Capy chăm chỉ",
    "Capy năng động",
    "Capy fit.eta",
    "Capy sành điệu",
    "Capy siêu cấp",
    "Capy Tốt Nghiệp"
  ],
  "stageNamesEn": [
    "Mystery Egg",
    "Baby Capy",
    "Hungry Capy",
    "Waddling Capy",
    "Diligent Capy",
    "Active Capy",
    "fit.eta Capy",
    "Stylish Capy",
    "Super Capy",
    "Graduated Capy"
  ],
  "author": "@your-github-handle"
}
```

- `rarity`: `"common"` | `"rare"` | `"epic"`
- `affinity` *(optional — gently boosts hatch probability based on recent positive habits, never hard-locked)*:
  - `"early_bird"` — checks in early before `09:00`
  - `"hydration_stretch"` — water breaks & 2-minute desk stretches
  - `"active_mover"` — stairs, post-lunch walks, wrapping up before `19:00`
  - `"sport_spirit"` — logging `fit.eta` sports sessions
  - `"kindness"` — sending cheer hearts to colleagues
  - `"consistency"` — steady `Mr/Ms Consistency` rhythm
- `stageNames`: array of exactly 10 strings (Lv 1 → Lv 10).
- `stageImages` *(optional)*: `{ "baby": "/content/assets/pets/...", "teen": "...", "adult": "..." }` to swap artwork at Lv 2–4, Lv 5–7, and Lv 8–10.

---

## 2. Adding a Wearable Accessory or Nest Decor (`items/<id>.json`)

1. Choose a lowercase `kebab-case` `id` (e.g., `viking-helm`, `bubble-tea`, `angel-wings`).
2. Save the transparent artwork to `assets/items/<id>.png` (or `.webp`, `.svg`, `<= 500KB`, NO `<script>`, `onload`, `onerror`, `javascript:`, or `<foreignObject>` inside SVGs).
3. Create `items/<id>.json` *(note: `"image"` must keep the `/content/assets/items/...` runtime URL prefix!)*:

```json
{
  "id": "viking-helm",
  "name": "Mũ Chiến Binh Viking",
  "nameEn": "Viking Warrior Helmet",
  "description": "Đội mũ sừng vàng cực ngầu lên văn phòng!",
  "descriptionEn": "A horned helmet for fearless office days!",
  "category": "accessory",
  "slot": "head",
  "rarity": "rare",
  "price": 75,
  "minLevel": 2,
  "image": "/content/assets/items/viking-helm.svg",
  "placement": { "offsetX": 0, "offsetY": 0, "scale": 1 },
  "author": "@your-github-handle"
}
```

### Supported `category` & `slot` Presets
- **`category: "accessory"`** *(worn on the pet — all 6 slots can be equipped together)*:
  - `aura` (behind pet glow), `back` (wings/capes), `head`, `eyes`, `neck`, `hand`
- **`category: "decor"`** *(placed around the wooden balcony nest)*:
  - `floor-left`, `floor-right`, `hanging`, `wall-right`

---

## 3. Adding a `fit.eta` Movement Quest (`quests/<id>.json`)

Create `quests/<id>.json` following `quests/_schema.json` (remember bilingual `title`/`titleEn`, `description`/`descriptionEn`, `steps`/`stepsEn`).

---

## 4. Validate Before Opening a Pull Request

```bash
node scripts/validate-content.mjs
```
Once it prints `OK`, commit your files and open a Pull Request!
