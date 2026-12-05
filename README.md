# 🐣 WFO Vui Hơn × fit.eta — Community Hub & Content Repository

Welcome to the public hub for **WFO Vui Hơn × fit.eta** — a cozy, self-hosted internal web platform built to make coming to the office healthier, warmer, and more fun!

---

## 🌟 What We Are Building

We want going to the office to feel genuinely joyful — **never forced, never competitive**:
- **Zero-install mobile experience:** Scan a QR code at the office to check in via GPS right in your phone browser (bilingual **VI | EN**).
- **100% Positive Pet Raising:** Hatch mystery eggs into cute companions, unlock cool & cute wearable gear (mecha wings, glowing auras, helmets, rackets…), decorate your wooden balcony nest, and grow your Pet Album. On WFH days, pets simply nap peacefully — no penalties, no pet deaths.
- **Built for `09:00 – 19:00` Work-Life Balance:** Celebrates arriving early before `09:00` (*Early Bird* gift), encourages wrapping up cleanly before `19:00`, and shifts to restful evening scenes after 7 PM (never incentivizing overtime).
- **`fit.eta` Movement Micro-Quests:** Gentle reminders to stand up, drink water, do a 2-minute desk stretch, take the stairs, or go for a post-lunch walk so nobody sits still for too long.
- **"Better Me" & "Mr/Ms Consistency":** Inspired by 6 seasons of `fit.eta` — **no 1st/2nd/3rd rankings**. Everyone only compares against their own yesterday, and everyone keeping a steady rhythm is celebrated equally on the **Mr/Ms Consistency** wall.

---

## 🤝 Two Ways to Contribute

### 1. Contribute Pets, Gear, Decor & Quests (Open to Everyone — No Coding Needed!)
This public repository holds all live game content (mounted as the `content/` submodule of the platform):
- 🐾 **New Pet Species** (`pets/<id>.json` + `assets/pets/<id>.png`)
- ⚔️ **New Wearable Pet Gear & Nest Decor** (`items/<id>.json` + `assets/items/<id>.svg` or `.png`)
- 🏃 **New `fit.eta` Movement Quests** (`quests/<id>.json`)

Every merged contribution appears in the app automatically with **your author credit** shown right beneath your creation!

- 📖 **[CONTRIBUTING.md](./CONTRIBUTING.md)** — Exact JSON formats, slot presets, and PR checklist.
- 🤖 **[AGENTS.md](./AGENTS.md)** — Ready-to-use guide for AI Agents (just prompt your AI Agent: *"Read `AGENTS.md` and `ART_STYLE_GUIDE.md`, create a new pet/item, and open a PR"*).
- 🎨 **[ART_STYLE_GUIDE.md](./ART_STYLE_GUIDE.md)** — Cohesive 2D game illustration style & prompt templates.

Validate locally before opening a Pull Request (GitHub Actions also checks every PR automatically):
```bash
node scripts/validate-content.mjs
```

---

### 2. Join as a Core Contributor (Backend, Frontend UI, Security & Infra)
To keep anti-cheat logic and internal server security safe, the core platform codebase (`work_from_office_vui_hon`) is hosted in a **private repository**.

Interested in helping develop the web UI, server features, animations, or infrastructure?
👉 **[Request Core Contributor Access (Open an Issue)](https://github.com/nguyenvantai2207/work_from_office_vui_hon_content/issues/new?template=request-core-access.md)**

Once reviewed by the maintainer (`@nguyenvantai2207`), you'll be added as a collaborator on the core repository!
