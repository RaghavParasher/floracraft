# FloraCraft — Companion Garden Studio & Organic Plant Doctor

Built for **CrackleHacks 2026** (*Theme: Plants*).

**FloraCraft** is a tactile, sunlit botanical workspace where gardeners, students, and balcony growers design companion-planted polyculture beds, evaluate pollinator & pest-defense ecology in real time, and diagnose common leaf symptoms with 100% organic remedies.

---

## Key Features

- **Interactive `5 × 4` Raised-Bed Garden Studio:** Paint 10 hand-illustrated SVG botanical species (`Heirloom Tomato`, `Sweet Basil`, `French Marigold`, `English Lavender`, `Alpine Strawberry`, `Garden Peppermint`, `Tuscan Rosemary`, `Dwarf Sunflower`, `Golden Zucchini`, `Baby Spinach`) or load curated polyculture guilds.
- **Companion Synergy & Conflict Engine:** Evaluates adjacent plant pairs for beneficial permaculture partnerships (e.g., *Tomato + Basil*, *Marigold + Zucchini*, *Lavender + Rosemary*) and flags crowding or moisture conflicts (*Mint × Basil*, *Lavender × Spinach*).
- **Live Ecology Telemetry:** Computes **Garden Health Score**, **Pollinator Score** (with floating pollinator visual indicator), **Natural Pest Defense**, **Sun & Moisture Fit**, and tailored **Watering Plans**.
- **Organic Leaf Doctor:** Identifies *Powdery Mildew*, *Aphid Colonies*, *Overwatering / Root Hypoxia*, *Salt Burn*, and *Nitrogen Deficiency* with step-by-step bee-safe organic treatments.
- **Botanical Field Guide & Printable Blueprints:** Browse detailed Latin species cards, plant straight into the studio, print bed layouts (`window.print()`), or export Markdown blueprints.

---

## Quick Start & Verification

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck   # Strict TypeScript check
npm test            # 4 botanical synergy, conflict & Leaf Doctor tests
npm run build       # Static Next.js production build
```
