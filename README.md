# 🐣 WFO Vui Hơn × fit.eta — Community Content Repository

Welcome! This is the **public community content repository** for **WFO Vui Hơn × fit.eta**.

Anyone in the company — including non-programmers using an AI coding/design agent — can open a **Pull Request** here to contribute:
- 🐾 **New Pet Species** (`pets/<id>.json` + `assets/pets/<id>.png`)
- ⚔️ **New Wearable Pet Gear & Nest Decor** (`items/<id>.json` + `assets/items/<id>.svg` or `.png`)
- 🏃 **New `fit.eta` Movement Quests** (`quests/<id>.json`)

Every merged contribution automatically appears in the app with your author credit displayed right under your pet or item!

📖 **Read [CONTRIBUTING.md](./CONTRIBUTING.md)** for step-by-step submission rules, exact JSON formats, slot presets, and PR checklist.

## Quick Start with an AI Agent
Just open this repo in your favorite AI Agent and ask:
> *"Read `AGENTS.md` and `ART_STYLE_GUIDE.md`, then create a new pet (or wearable item / nest decor) and open a Pull Request!"*

## Local Validation
```bash
node scripts/validate-content.mjs
```
GitHub Actions automatically runs this validator on every Pull Request to check JSON schemas, asset file sizes (`<= 500KB`), and SVG safety.
