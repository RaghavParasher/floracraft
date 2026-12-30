<div align="center">

# FloraCraft

**Interactive Companion Garden Studio, Ecology Simulator & Organic Leaf Doctor**

Built for **CrackleHacks 2026** — *Theme: Plants*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-floracraftt.netlify.app-2E7D52?style=for-the-badge&logo=netlify&logoColor=white)](https://floracraftt.netlify.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-RaghavParasher%2Ffloracraft-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/RaghavParasher/floracraft)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

[**Launch Live Studio**](https://floracraftt.netlify.app/) · [**2:20 Demo Script**](./DEMO_SCRIPT.md) · [**Quick Start**](#quick-start)

</div>

---

## Purpose, Inspiration & Connection to *Plants*

Home gardeners, students, and urban balcony growers often lose crops to aphids, root rot, or poor plant pairings—not from lack of effort, but because companion planting rules and microclimate needs are scattered across dense gardening books.

**FloraCraft** brings permaculture science into a tactile, sunlit digital workspace at **[https://floracraftt.netlify.app/](https://floracraftt.netlify.app/)**, helping anyone design thriving, pollinator-friendly companion garden beds and troubleshoot leaf problems using 100% organic, bee-safe remedies.

---

## How It Works

```mermaid
flowchart LR
  P["Botanical Palette<br/>10 Hand-Illustrated SVG Plants"] --> B["5 × 4 Raised Cedar Bed<br/>Sun & Moisture Controls"]
  B --> E["Companion Synergy & Conflict Engine"]
  E --> S["Ecology Health Ring (0-100)<br/>Pollinator & Pest Defense Scores"]
  E --> H["Hover Card Highlights & Watering Plan"]
  D["Organic Leaf Doctor<br/>Symptom Selector / Custom Text"] --> R["Severity & Bee-Safe Treatment Steps"]
```

---

## Key Features

- **Interactive `5 × 4` Raised-Bed Studio:** Plant 10 hand-crafted SVG botanical species (*Heirloom Tomato*, *Sweet Basil*, *French Marigold*, *English Lavender*, *Alpine Strawberry*, *Garden Peppermint*, *Tuscan Rosemary*, *Dwarf Sunflower*, *Golden Zucchini*, *Baby Spinach*) or load 3 curated zero-conflict presets (*Sunlit Kitchen Polyculture*, *Dry Pollinator & Herb Sanctuary*, *Cool Balcony Shade Bed*).
- **Real-Time Companion Synergy & Conflict Engine:** Evaluates adjacent plots for beneficial pairings (*Tomato + Basil*, *Marigold + Zucchini*, *Lavender + Rosemary*) and alerts on crowding or sun/moisture mismatches (*Peppermint × Basil*, *Lavender × Spinach*, full-sun crops in partial shade).
- **Live Ecology Telemetry & Hover Highlights:** Displays an animated **Garden Health SVG Ring**, **Pollinator Score** (with floating pollinator indicator), **Natural Pest Defense**, **Sunlight & Moisture Fit**, and highlights interacting plots on the cedar bed when hovering over any synergy or conflict card.
- **Organic Leaf Doctor:** Identifies *Powdery Mildew*, *Aphid Colonies*, *Overwatering / Root Hypoxia*, *Salt Burn*, and *Nitrogen Deficiency* with step-by-step bee-safe organic remedies.
- **Botanical Field Guide, `localStorage` Save & Blueprint Export:** Inspect Latin names and harvest windows, persist beds across reloads, print layouts (`window.print()`), or download a Markdown garden blueprint.

---

## Technologies Used

- **Framework:** Next.js 15 (Static Export `out/`) & React 19
- **Language & Styling:** TypeScript (strict), Tailwind CSS, custom SVG botanical illustrations
- **Icons & Hosting:** Lucide Icons, Netlify (`netlify.toml`), GitHub
- **Testing:** Node.js native test runner (`node --experimental-strip-types --test`)

---

## Quick Start & Verification

```bash
git clone https://github.com/RaghavParasher/floracraft.git
cd floracraft
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck   # Strict TypeScript check (tsc --noEmit)
npm test            # 4 botanical synergy, stress, preset & Leaf Doctor tests
npm run build       # Static Next.js export to out/
```

---

## Project Structure

```text
floracraft/
├── src/
│   ├── app/
│   │   ├── globals.css                    # Warm botanical parchment & float animations
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── FloraCraftApp.tsx              # Studio bed, telemetry ring, guide & exports
│   │   ├── LeafDoctor.tsx                 # Organic symptom diagnosis workbench
│   │   └── PlantIllustration.tsx          # 10 custom SVG botanical illustrations
│   └── lib/botany/
│       ├── gardenEngine.ts                # Synergy/conflict solver & Leaf Doctor engine
│       ├── plants.ts                      # 10 species profiles & 3 curated presets
│       └── types.ts                       # TypeScript interfaces
├── tests/
│   └── floracraft.test.ts                 # 4 automated unit tests
├── DEMO_SCRIPT.md                         # 2:20 demo video walkthrough script
├── netlify.toml                           # Static publish = "out"
└── next.config.mjs                        # output: "export"
```

---

<div align="center">

Built for **CrackleHacks 2026** · [Live Studio](https://floracraftt.netlify.app/) · [Source Code](https://github.com/RaghavParasher/floracraft)

</div>
