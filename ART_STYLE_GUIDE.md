# Art Style Guide

To keep community-contributed pets, accessories, and decorations visually cohesive across the game, follow these guidelines when generating or illustrating artwork:

## 1. Visual Standards
- **Style:** Warm hand-painted 2D casual mobile game art (cozy Tamagotchi / Plants vs Zombies / Clash of Critters cartoon look), bright and friendly palette.
- **Outlines:** Clean, bold dark-brown ink outlines (`#3a1e06`). Avoid ultra-thin lines or glossy photorealistic 3D renders.
- **Background:** Transparent PNG, WebP, or clean SVG (or flat `#FFFFFF` background cleanly removed before committing).
- **Dimensions & File Size:**
  - Pets & items: `1:1` square (`448×448` or `512×512` ideal), file size **`<= 500 KB`**.
  - Nest scenes: `4:3` landscape (`960×720`), file size **`<= 500 KB`**.
- **No embedded text** inside artwork.
- **SVG security:** Never include `<script>`, `onload`/`onerror` handlers, `javascript:` URLs, or `<foreignObject>`.

## 2. Prompt Template — New Pet Species
Replace `[PET DESCRIPTION]`:

> Generate a single cute 2D casual mobile game character sprite (square 1:1): an adorable chubby **[PET DESCRIPTION, e.g. baby capybara with a tiny tangerine on its head and rosy cheeks]**, standing happily facing front-three-quarters. Art style: warm hand-painted 2D mobile game sprite with bold clean dark brown outlines (#3a1e06), vibrant cozy colors, expressive friendly eyes. Centered with generous padding on a transparent background (or flat pure white #FFFFFF background for cutout), NO cast shadows on the floor, NO scenery, NO text.

## 3. Prompt Template — Wearable Gear & Nest Decor
Replace `[ITEM DESCRIPTION]`:

> Generate a single cute 2D casual mobile game item icon (square 1:1): **[ITEM DESCRIPTION, e.g. glowing cyan mecha wings / a cozy ceramic coffee mug with warm steam]**. Art style: warm hand-painted 2D mobile game illustration with bold clean dark brown outlines (#3a1e06), vibrant colors. Centered with padding on a transparent background, NO text, NO scenery.

## 4. Size & Format Tips
- Convert large PNGs to `.webp` (85% quality) or resize to `448×448` to stay lightweight (30–200 KB).
- For clean props and gear (helmets, glasses, wings, swords, coffee mugs), `.svg` files are crisp at any screen size and weigh only 2–5 KB!
