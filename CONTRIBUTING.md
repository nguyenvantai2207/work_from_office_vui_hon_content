# Contributing Guide — WFO Vui Hơn × fit.eta Content

Thank you for helping make **WFO Vui Hơn × fit.eta** more fun for everyone! 🎉
You **do not need to know how to code** to contribute — you can either use an AI Agent (fastest!) or submit files manually on GitHub.

---

## Option 1: Fastest Way (Using an AI Agent)

1. Fork or clone this repository (`work_from_office_vui_hon_content`).
2. Open it in your AI Agent (Antigravity, Claude, ChatGPT, Cursor, GitHub Copilot, etc.).
3. Copy and paste a prompt like:
   > *"Read `AGENTS.md` and `ART_STYLE_GUIDE.md`. Create a new pet species called **Chill Capybara** (with bilingual Vietnamese + English text, `hydration_stretch` affinity, and a matching transparent 2D cartoon illustration) and validate it with `node scripts/validate-content.mjs`."*
4. Open a **Pull Request** to `main`. GitHub Actions will automatically check your submission!

---

## Option 2: Submitting Manually (Exact File Formats)

> **Important:** Always add **new files** with your unique lowercase `kebab-case` `id` (e.g., `capybara`, `bubble-tea`, `viking-helm`). Never edit other contributors' files so there are zero merge conflicts.

### A. Adding a New Pet Species
1. **Image:** Save to `assets/pets/<id>.png` (or `.webp`, `.svg`)
   - Square `1:1` (`448×448` or `512×512`), transparent background, **`<= 500 KB`**, warm 2D cartoon style with `#3a1e06` dark-brown outline (see [ART_STYLE_GUIDE.md](./ART_STYLE_GUIDE.md)).
2. **Metadata JSON:** Create `pets/<id>.json` (filename must match `"id"`):
   ```json
   {
     "id": "capybara",
     "name": "Capybara Thư Giãn",
     "nameEn": "Chill Capybara",
     "tagline": "Đi làm bình tĩnh, uống nước đều đặn",
     "taglineEn": "Calm at the office, always staying hydrated",
     "description": "Luôn giữ tâm bất biến giữa dòng deadline.",
     "descriptionEn": "Always calm under deadlines and loves stretching.",
     "rarity": "common",
     "affinity": "hydration_stretch",
     "image": "/content/assets/pets/capybara.png",
     "accentColor": "#e9a96b",
     "stageNames": [
       "Quả trứng bí ẩn", "Capy sơ sinh", "Capy ham ăn", "Capy tập đi", "Capy chăm chỉ",
       "Capy năng động", "Capy fit.eta", "Capy sành điệu", "Capy siêu cấp", "Capy Tốt Nghiệp"
     ],
     "stageNamesEn": [
       "Mystery Egg", "Baby Capy", "Hungry Capy", "Waddling Capy", "Diligent Capy",
       "Active Capy", "fit.eta Capy", "Stylish Capy", "Super Capy", "Graduated Capy"
     ],
     "author": "@your-github-username"
   }
   ```
   - `rarity`: `"common"` | `"rare"` | `"epic"`
   - `affinity` *(optional — gently boosts hatch rate by habit, never hard-locked)*:
     `early_bird` | `hydration_stretch` | `active_mover` | `sport_spirit` | `kindness` | `consistency`
   - `stageNames`: **exact array of 10 strings** (Lv 1 → Lv 10).
   - `stageImages` *(optional)*: `{ "baby": "...", "teen": "...", "adult": "..." }` for Lv 2–4, Lv 5–7, Lv 8–10 evolution art.

### B. Adding a Wearable Pet Accessory or Nest Decoration
1. **Image:** Save to `assets/items/<id>.svg` (or `.png`, `.webp`)
   - Square `1:1`, transparent background, **`<= 500 KB`**.
   - **SVG Security Rule:** SVGs must NOT contain `<script>`, `onload`/`onerror`, `javascript:`, or `<foreignObject>`.
2. **Metadata JSON:** Create `items/<id>.json` (filename must match `"id"`):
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
     "author": "@your-github-username"
   }
   ```
   - **Wearable slots (`category: "accessory"`):**
     | `slot` | Position on Pet | Examples |
     |---|---|---|
     | `aura` | Glowing energy behind the pet | Lightning aura, sparkles |
     | `back` | Behind the pet's back | Wings, mecha thrusters, capes |
     | `head` | On top of head | Helmets, crowns, headbands, hats |
     | `eyes` | Across the eyes | Cyber visors, sunglasses |
     | `neck` | Neck / chest | Scarves, medals, bows |
     | `hand` | Held beside the pet | Energy swords, rackets, coffee |
   - **Nest decor slots (`category: "decor"`):**
     `floor-left` | `floor-right` | `hanging` | `wall-right`

### C. Adding a `fit.eta` Movement Quest
Create `quests/<id>.json` matching [quests/_schema.json](./quests/_schema.json). Remember our positive **Better Me** & **09:00–19:00** culture (healthy, quick, inclusive breaks — no competitive rankings or overtime incentives).

---

## Pre-Submission Checklist

Before opening your Pull Request, verify:
- [ ] `"id"` matches your JSON filename and uses lowercase `kebab-case`.
- [ ] `"image"` starts with `/content/assets/pets/` or `/content/assets/items/` and the matching file exists in `assets/`.
- [ ] Image size is `<= 500 KB` with transparent background and no embedded text.
- [ ] Both Vietnamese and English fields (`name`/`nameEn`, `description`/`descriptionEn`, etc.) are included if possible.
- [ ] `"author"` is set to your name or `@github-handle` (this is displayed right inside the app!).
- [ ] Automated validator passes:
  ```bash
  node scripts/validate-content.mjs
  ```
