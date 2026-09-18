export type ProductCategory = "essentials" | "corporate" | "hospitality" | "accessories"
/** Slug ids for querystrings; labels carry the brief names. */
export type ProductPlatform = "unitree-g1" | "unitree-r1" | "universal"

export type ProductKind =
  | "collar"
  | "chest-panel"
  | "gloves"
  | "harness"
  | "headband"
  | "foot-covers"
  | "jacket"
  | "apron"
  | "badge"

export type Product = {
  slug: string
  sku: string
  name: string
  price: number
  category: ProductCategory
  platform: ProductPlatform
  kind: ProductKind
  tagline: string
  description: string
  details: string[]
  colors: string[]
  badge?: "drop" | "limited" | "restock"
  palette: { bg: string; cloth: string; accent: string; ink: string }
}

export const categories: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "All lines" },
  { id: "essentials", label: "Essentials" },
  { id: "corporate", label: "Corporate" },
  { id: "hospitality", label: "Hospitality" },
  { id: "accessories", label: "Accessories" },
]

export const platforms: { id: ProductPlatform | "all"; label: string }[] = [
  { id: "all", label: "Every platform" },
  { id: "unitree-g1", label: "Unitree G1" },
  { id: "unitree-r1", label: "Unitree R1" },
  { id: "universal", label: "Universal" },
]

/** Accept slug ids and common aliases from deep links. */
export function resolvePlatformParam(raw?: string | null): ProductPlatform | "all" {
  if (!raw) return "all"
  const value = decodeURIComponent(raw).trim().toLowerCase().replace(/[\s_]+/g, "-")
  const aliases: Record<string, ProductPlatform | "all"> = {
    all: "all",
    "unitree-g1": "unitree-g1",
    g1: "unitree-g1",
    "unitree-g1-class": "unitree-g1",
    "unitree-r1": "unitree-r1",
    r1: "unitree-r1",
    universal: "universal",
  }
  return aliases[value] ?? "all"
}

export const products: Product[] = [
  {
    slug: "signal-collar",
    sku: "RS-ES-001",
    name: "Signal Collar",
    price: 145,
    category: "essentials",
    platform: "unitree-g1",
    kind: "collar",
    tagline: "A soft boundary for a hard neck.",
    description:
      "A low-profile, sensor-aware collar designed around Unitree G1-class neck geometry (~127 cm class). Adjustable rear closure keeps mic and camera keep-outs clear — demo fit only, not an OEM part.",
    details: [
      "Designed around Unitree G1-class neck geometry (~127 cm), adjustable",
      "Soft spacer textile with low-friction edge binding",
      "Keeps clear of neck cameras and microphones",
      "Prototype only — fit map required before deployment",
    ],
    colors: ["Void", "Signal"],
    badge: "drop",
    palette: { bg: "#10161A", cloth: "#1B2A2A", accent: "#C8F542", ink: "#F3F0E7" },
  },
  {
    slug: "articulation-chest-panel",
    sku: "RS-ES-014",
    name: "Articulation Chest Panel",
    price: 320,
    category: "essentials",
    platform: "unitree-g1",
    kind: "chest-panel",
    tagline: "A clean front plane for a moving machine.",
    description:
      "A modular sensor-window bib drafted around Unitree G1-class torso seams, battery access, and shoulder travel. Graphic geometry makes a service unit feel intentional in a room — demo only, no OEM logos.",
    details: [
      "Unitree G1-class sensor-window bib with front service clearance",
      "Two-way stretch technical knit",
      "High-contrast panels for easy fleet identification",
      "Magnetic-free closure concept for lab testing",
    ],
    colors: ["Chassis", "Paper"],
    palette: { bg: "#171A20", cloth: "#C5C7C2", accent: "#5CE8FF", ink: "#111318" },
  },
  {
    slug: "grip-gloves",
    sku: "RS-ES-007",
    name: "Grip Gloves",
    price: 185,
    category: "essentials",
    platform: "unitree-r1",
    kind: "gloves",
    tagline: "Soft hands, precise intent.",
    description:
      "A sensor-safe hand covering for public-facing tasks on Unitree R1-class and similar end-effectors. Palm zones stay tactile; the back-of-hand graphic turns hardware into a recognizable signature. No Figure/OEM hand claims.",
    details: [
      "Unitree R1-class / universal hand demo fit with finger allowance",
      "Conductive palm zones left open for touch feedback",
      "Pair of gloves with left/right markers",
      "Motion tested in the concept only — not PPE",
    ],
    colors: ["Bone", "Arc"],
    badge: "restock",
    palette: { bg: "#131820", cloth: "#D8D4C8", accent: "#FF6A3D", ink: "#18202A" },
  },
  {
    slug: "field-sash-harness",
    sku: "RS-CO-003",
    name: "Field Sash Harness",
    price: 265,
    category: "corporate",
    platform: "universal",
    kind: "harness",
    tagline: "A visual role marker with room to move.",
    description:
      "A lightweight cross-body harness for events, showrooms, and field demos. Universal demo geometry gives a robot a legible identity without putting load on moving joints.",
    details: [
      "Universal diagonal role-marker geometry",
      "Breakaway closure concept for supervised demos",
      "Clear zone for team or venue identifier",
      "Not a lifting harness, PPE, or safety device",
    ],
    colors: ["Signal", "Ember"],
    badge: "limited",
    palette: { bg: "#17130F", cloth: "#24231D", accent: "#C8F542", ink: "#F5C518" },
  },
  {
    slug: "visor-headband",
    sku: "RS-AC-022",
    name: "Visor Headband",
    price: 110,
    category: "accessories",
    platform: "universal",
    kind: "headband",
    tagline: "A little attitude above the sensor line.",
    description:
      "An expressive headpiece that frames a robot's sensor cluster without covering it. Camera keep-out geometry only — no OEM FOV claims. Designed for demos where the machine needs a little more presence.",
    details: [
      "Universal adjustable concept",
      "Camera keep-out framing; no OEM FOV claims",
      "High-visibility trim for venue floors",
      "Fits the demo, not a production robot — yet",
    ],
    colors: ["Arc", "Void"],
    palette: { bg: "#0D1720", cloth: "#16242D", accent: "#5CE8FF", ink: "#C8F542" },
  },
  {
    slug: "quiet-step-foot-covers",
    sku: "RS-ES-019",
    name: "Quiet-Step Foot Covers",
    price: 210,
    category: "essentials",
    platform: "unitree-g1",
    kind: "foot-covers",
    tagline: "Less clack. More arrival.",
    description:
      "A protective footwear cover concept designed around Unitree G1-class sole clearance. Softens contact noise on polished floors and makes a machine's stride feel more considered in public space.",
    details: [
      "Designed around Unitree G1-class sole clearance (universal-friendly)",
      "High-friction tread concept",
      "Reflective rear marker for human collaborators",
      "Requires gait and floor testing before use — not PPE",
    ],
    colors: ["Void", "Paper"],
    badge: "drop",
    palette: { bg: "#13161B", cloth: "#252A32", accent: "#C8F542", ink: "#F3F0E7" },
  },
  {
    slug: "protocol-jacket",
    sku: "RS-CO-404",
    name: "Protocol Jacket",
    price: 280,
    category: "corporate",
    platform: "universal",
    kind: "jacket",
    tagline: "Corporate presence, robot clearance.",
    description:
      "A cropped outer layer for a robot representing a team, venue, or company. Universal / G1-class demo silhouette — corporate outlier in the catalog, still inside the accessible demo band. Not an OEM jacket.",
    details: [
      "Universal / G1-class demo pattern with shoulder articulation",
      "Open back service channel",
      "Removable corporate identity panel",
      "Demo garment; no safety certification",
    ],
    colors: ["Void", "Chassis"],
    palette: { bg: "#12151A", cloth: "#222833", accent: "#C8F542", ink: "#5CE8FF" },
  },
  {
    slug: "front-of-house-apron",
    sku: "RS-HS-011",
    name: "Front-of-House Apron",
    price: 295,
    category: "hospitality",
    platform: "universal",
    kind: "apron",
    tagline: "For robots with places to be.",
    description:
      "A hospitality-ready front layer for greeters, concierges, and service units. Universal demo fit. Pocket geometry is decorative in this demo; real builds map every sensor and joint first.",
    details: [
      "Universal demo fit with open shoulder zones",
      "High-contrast name / role panel",
      "Front pocket concept for non-sensitive props",
      "Designed for hotel, retail, and event scenarios — not PPE",
    ],
    colors: ["Canvas", "Void"],
    badge: "limited",
    palette: { bg: "#1C1712", cloth: "#BDA47C", accent: "#FF6A3D", ink: "#2A1A12" },
  },
  {
    slug: "fleet-badge",
    sku: "RS-AC-031",
    name: "Fleet Badge",
    price: 95,
    category: "accessories",
    platform: "unitree-g1",
    kind: "badge",
    tagline: "Magnetic / strap-on identity for the line.",
    description:
      "A chest ID / fleet badge designed around Unitree G1-class torso geometry. Magnetic or strap-on identity for showroom and event fleets — demo hardware language only, no OEM logos.",
    details: [
      "Designed around Unitree G1-class chest / bib zone",
      "Magnetic plate + strap-on backup concept",
      "High-contrast fleet ID field for venue ops",
      "Prototype identity marker — not a certified RFID/OEM badge",
    ],
    colors: ["Signal", "Chassis"],
    badge: "drop",
    palette: { bg: "#10161A", cloth: "#1E2A2E", accent: "#C8F542", ink: "#F3F0E7" },
  },
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function engineeringNotes(product: Product): string[] {
  const notesByKind: Record<ProductKind, string[]> = {
    collar: [
      "Sensors: keep-outs for G1 head LiDAR (Livox MID-360 / 905 nm) + depth cam; no fabric over marked windows; no retroreflectors near LiDAR",
      "Cooling: leave OEM local-air vents open; mesh only if a cover is unavoidable — never blanket intakes",
      "Joints: stretch / accordion at the neck; soft liner so painted shells don’t scratch",
      "Dress: side-release buckle + webbing, magnets optional; accessory kit target <60s, no tools",
      "Materials: webbing + softshell face + soft liner (demo BOM, not OEM-certified)",
    ],
    "chest-panel": [
      "Sensors: cutouts / keep-outs at marked windows — ordinary cloth is not see-through for cameras or LiDAR",
      "Cooling: mesh or leave vents open; never blanket local air cooling on the torso",
      "Joints: stretch / gusset at shoulder; soft liner vs shell scratch",
      "Dress: magnets + snaps / Velcro; accessory kit target <60s",
      "Materials: softshell / poly panel + soft liner",
    ],
    gloves: [
      "Sensors: tactile palm zones stay open; no covering of marked wrist ports",
      "Cooling: breathable mesh on the back of the hand",
      "Joints: stretch / accordion at finger and wrist flex; demo trim may restrict athletic ROM",
      "Dress: quick-pull tabs; kit target <60s",
      "Materials: stretch knit + soft liner",
    ],
    harness: [
      "Sensors: chest / head keep-outs — no sash peak in G1 LiDAR volume; no retroreflectors near LiDAR",
      "Cooling: open back; do not seal local-air intakes",
      "Joints: breakaway path so waist yaw and shoulder travel stay free",
      "Dress: buckles + Velcro breakaway; accessory kit target <60s",
      "Materials: PP / polyester webbing + optional reflective trim away from the head",
    ],
    headband: [
      "Sensors: hard keep-out for G1 head LiDAR (Livox MID-360 / 905 nm) + RealSense-class depth cam; no retroreflectors near LiDAR",
      "Cooling: leave crown / head vents open",
      "Joints: stretch band for head turn; soft liner vs finish scratch",
      "Dress: magnetic or Velcro closure; under 60s, no tools",
      "Materials: stretch rib + soft liner — not a visor over the LiDAR housing",
    ],
    "foot-covers": [
      "Sensors: ankle markers unobstructed; no covering of unmarked ports",
      "Cooling: don’t seal sole / calf vents; mesh if covering is unavoidable",
      "Joints: stretch / accordion for G1 knee 0–165°; no stiff vinyl cuff",
      "Dress: pull-on + Velcro; kit target <60s",
      "Materials: stretch knit + soft liner (demo trim — remove for full ROM tests)",
    ],
    jacket: [
      "Sensors: service / camera cutouts stay open; no fabric over marked windows",
      "Cooling: mesh at hot zones; never blanket local air cooling",
      "Joints: open shoulder and elbow stretch panels",
      "Dress: magnets + zip / snap hybrid; not a <60s accessory — allow extra time",
      "Materials: softshell + mesh vents + soft liner",
    ],
    apron: [
      "Sensors: front array stays visible; no covering of marked windows",
      "Cooling: open side channels — don’t seal torso vents",
      "Joints: shoulder clearance; no binding at the waist yaw",
      "Dress: detachable front layer, buckles / Velcro; kit target <60s",
      "Materials: poly / softshell face + webbing ties",
    ],
    badge: [
      "Sensors: sits off G1 head LiDAR / depth-cam volume; no retroreflectors near LiDAR",
      "Cooling: thin plate — do not cover torso vents",
      "Joints: strap path clear of shoulder travel; soft back vs shell scratch",
      "Dress: magnet primary + buckle / Velcro backup; accessory kit target <60s",
      "Materials: magnet-back badge + optional webbing (not PPE, not OEM ID)",
    ],
  }
  return notesByKind[product.kind]
}


export function platformLabel(id: ProductPlatform) {
  return platforms.find((item) => item.id === id)?.label ?? id
}

export function formatPrice(aud: number) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(aud)
}
