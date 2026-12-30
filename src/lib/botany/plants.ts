import type { PlantId, PlantSpecies } from "./types.ts";

export const PLANT_CATALOG: Record<PlantId, PlantSpecies> = {
  tomato: {
    id: "tomato",
    name: "Heirloom Tomato",
    latinName: "Solanum lycopersicum",
    role: "crop",
    sunNeed: "full",
    waterNeed: "high",
    pollinatorValue: 6,
    pestDefenseValue: 3,
    daysToHarvest: "65–80 days",
    friends: {
      basil: "Basil repels aphids & hornworms while enhancing tomato fruit aroma.",
      marigold: "Marigolds release alpha-terthienyl from roots, deterring soil nematodes.",
      sunflower: "Sunflowers lure bees to boost tomato blossom pollination."
    },
    foes: {
      rosemary: "Rosemary prefers dry Mediterranean soil, clashing with thirsty tomatoes.",
      lavender: "Lavender dislikes frequent deep watering needed by tomatoes."
    },
    careTip: "Water deeply at the soil base in the morning; keep leaves dry to prevent blight.",
    accentHex: "#c94c38"
  },
  basil: {
    id: "basil",
    name: "Sweet Basil",
    latinName: "Ocimum basilicum",
    role: "pest_shield",
    sunNeed: "full",
    waterNeed: "medium",
    pollinatorValue: 7,
    pestDefenseValue: 9,
    daysToHarvest: "30–45 days",
    friends: {
      tomato: "Thrives in tomato micro-shade and masks tomato scent from whiteflies.",
      zucchini: "Attracts pollinators for squash flowers and deters beetles.",
      marigold: "Doubles aromatic pest deterrence around fruiting crops."
    },
    foes: {
      mint: "Mint's aggressive runners outcompete basil roots quickly."
    },
    careTip: "Pinch off top flower buds early to encourage bushy, fragrant leaf growth.",
    accentHex: "#3e7b47"
  },
  marigold: {
    id: "marigold",
    name: "French Marigold",
    latinName: "Tagetes patula",
    role: "pest_shield",
    sunNeed: "full",
    waterNeed: "medium",
    pollinatorValue: 9,
    pestDefenseValue: 10,
    daysToHarvest: "45–50 days",
    friends: {
      tomato: "Protects tomato roots against parasitic nematodes.",
      zucchini: "Attracts hoverflies whose larvae feed on aphids.",
      strawberry: "Shields ripening berries from slugs and thrips."
    },
    foes: {},
    careTip: "Deadhead faded blooms weekly to trigger continuous golden flowers.",
    accentHex: "#d98a1e"
  },
  lavender: {
    id: "lavender",
    name: "English Lavender",
    latinName: "Lavandula angustifolia",
    role: "pollinator",
    sunNeed: "full",
    waterNeed: "low",
    pollinatorValue: 10,
    pestDefenseValue: 8,
    daysToHarvest: "70–90 days",
    friends: {
      rosemary: "Shares identical arid Mediterranean sun and gritty drainage needs.",
      strawberry: "Draws mason bees and bumblebees to nearby berry blossoms."
    },
    foes: {
      tomato: "High irrigation for tomatoes risks lavender root rot.",
      spinach: "Constant damp soil for spinach causes lavender stem rot."
    },
    careTip: "Let soil dry between waterings; trim lightly just after summer bloom.",
    accentHex: "#7c5cbf"
  },
  strawberry: {
    id: "strawberry",
    name: "Alpine Strawberry",
    latinName: "Fragaria vesca",
    role: "ground_cover",
    sunNeed: "full",
    waterNeed: "medium",
    pollinatorValue: 7,
    pestDefenseValue: 4,
    daysToHarvest: "55–65 days",
    friends: {
      spinach: "Living mulch pairing: both stay low and shade soil moisture.",
      marigold: "Marigold border keeps aphids away from tender berry runners.",
      lavender: "Lavender boosts early-season bee visits for plumper fruit."
    },
    foes: {
      mint: "Mint runners rapidly overtake strawberry crowns."
    },
    careTip: "Tuck straw under berries to keep fruit clean and reduce soil splash.",
    accentHex: "#c94058"
  },
  mint: {
    id: "mint",
    name: "Garden Peppermint",
    latinName: "Mentha × piperita",
    role: "pest_shield",
    sunNeed: "partial",
    waterNeed: "high",
    pollinatorValue: 8,
    pestDefenseValue: 8,
    daysToHarvest: "30–40 days",
    friends: {
      spinach: "Tolerates partial shade and damp soil alongside leafy greens."
    },
    foes: {
      basil: "Spreading mint rhizomes crowd out neighboring basil.",
      strawberry: "Aggressive mint roots choke shallow strawberry runners.",
      rosemary: "Moisture clash and root crowding stress rosemary."
    },
    careTip: "Sink a bottomless pot into the bed if planting mint to contain underground runners!",
    accentHex: "#2d8a68"
  },
  rosemary: {
    id: "rosemary",
    name: "Tuscan Rosemary",
    latinName: "Salvia rosmarinus",
    role: "pest_shield",
    sunNeed: "full",
    waterNeed: "low",
    pollinatorValue: 8,
    pestDefenseValue: 9,
    daysToHarvest: "60–80 days",
    friends: {
      lavender: "Ideal dry-herb companion sharing low water and full sun.",
      spinach: "Deters cabbage moths when watered separately along bed edges."
    },
    foes: {
      tomato: "Wet tomato soil causes rosemary woody root stress.",
      mint: "Mint crowds rosemary and demands much higher moisture."
    },
    careTip: "Avoid overwatering; rosemary thrives in airy soil with full afternoon sun.",
    accentHex: "#466e5d"
  },
  sunflower: {
    id: "sunflower",
    name: "Dwarf Sunflower",
    latinName: "Helianthus annuus",
    role: "pollinator",
    sunNeed: "full",
    waterNeed: "medium",
    pollinatorValue: 10,
    pestDefenseValue: 5,
    daysToHarvest: "55–70 days",
    friends: {
      tomato: "Acts as a pollinator beacon and windbreak for fruiting vines.",
      zucchini: "Boosts bee traffic essential for squash pollination."
    },
    foes: {},
    careTip: "Place on the north edge of raised beds so tall stems don't shade shorter herbs.",
    accentHex: "#d99b26"
  },
  zucchini: {
    id: "zucchini",
    name: "Golden Zucchini",
    latinName: "Cucurbita pepo",
    role: "crop",
    sunNeed: "full",
    waterNeed: "high",
    pollinatorValue: 6,
    pestDefenseValue: 3,
    daysToHarvest: "48–55 days",
    friends: {
      marigold: "Marigold deters squash bugs and attracts predatory wasps.",
      sunflower: "Draws bees needed for male-to-female blossom pollination.",
      basil: "Helps mask squash vines from cucumber beetles."
    },
    foes: {},
    careTip: "Harvest squash young (~15–18 cm) for tender skin and continuous fruiting.",
    accentHex: "#b37c24"
  },
  spinach: {
    id: "spinach",
    name: "Baby Spinach",
    latinName: "Spinacia oleracea",
    role: "ground_cover",
    sunNeed: "partial",
    waterNeed: "high",
    pollinatorValue: 2,
    pestDefenseValue: 3,
    daysToHarvest: "28–40 days",
    friends: {
      strawberry: "Shares cool root zone and shades bare soil to retain moisture.",
      mint: "Thrives in partial afternoon shade with steady moisture."
    },
    foes: {
      lavender: "Frequent spinach watering risks root rot in nearby lavender."
    },
    careTip: "Plant on the shadier side of taller plants to delay bolting in warm weather.",
    accentHex: "#2e6b43"
  }
};

export const PLANT_LIST = Object.values(PLANT_CATALOG);

export interface GardenPreset {
  id: string;
  name: string;
  subtitle: string;
  sunExposure: "full" | "partial";
  moistureRegime: "low" | "medium" | "high";
  cells: Array<PlantId | null>; // 5 x 4 = 20 cells
}

export const GARDEN_PRESETS: GardenPreset[] = [
  {
    id: "mediterranean-harvest",
    name: "Sunlit Kitchen Polyculture",
    subtitle: "Tomatoes, Basil, Marigolds & Sunflowers in zero-conflict synergy",
    sunExposure: "full",
    moistureRegime: "medium",
    cells: [
      "sunflower", "tomato", "basil", "marigold", "sunflower",
      "marigold", "basil", "tomato", "zucchini", "marigold",
      "strawberry", "strawberry", "marigold", "basil", "strawberry",
      null, null, null, null, null
    ]
  },
  {
    id: "pollinator-sanctuary",
    name: "Dry Pollinator & Herb Sanctuary",
    subtitle: "Water-wise Lavender & Rosemary guild built for bees",
    sunExposure: "full",
    moistureRegime: "low",
    cells: [
      "lavender", "rosemary", "lavender", "rosemary", "lavender",
      "marigold", "lavender", "sunflower", "lavender", "marigold",
      null, "rosemary", null, "rosemary", null,
      null, null, null, null, null
    ]
  },
  {
    id: "shade-greens",
    name: "Cool Balcony Shade Bed",
    subtitle: "Partial-sun Spinach, Mint & Strawberries for urban balconies",
    sunExposure: "partial",
    moistureRegime: "high",
    cells: [
      null, "spinach", "strawberry", "spinach", null,
      "mint", "spinach", "marigold", "spinach", null,
      null, null, "strawberry", null, null,
      null, null, null, null, null
    ]
  }
];
