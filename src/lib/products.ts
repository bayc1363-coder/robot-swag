export type ProductCollection = "fleet-identity" | "front-of-house" | "event-street" | "care-fit"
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
  | "kit"
  | "epaulette"
  | "cuff"
  | "cape"
  | "vest"

export type Product = {
  slug: string
  sku: string
  name: string
  price: number
  collection: ProductCollection
  platform: ProductPlatform
  /** Extra platforms the piece is patterned for (shown in filters and on the PDP). */
  alsoFits?: ProductPlatform[]
  kind: ProductKind
  tagline: string
  description: string
  details: string[]
  colors: string[]
  sizes?: string[]
  includes?: string[]
  /** Operator dress-time target — a design goal, not a tested figure. */
  dressTime: string
  isNew?: boolean
  palette: { bg: string; cloth: string; accent: string; ink: string }
}

export type CollectionInfo = {
  id: ProductCollection
  index: string
  label: string
  short: string
  blurb: string
}

export const collections: CollectionInfo[] = [
  {
    id: "fleet-identity",
    index: "01",
    label: "Fleet Identity",
    short: "Make a fleet readable as staff.",
    blurb:
      "Badges, role epaulettes, and numbered chest panels so identical units read as a team — with colourway programs for brands.",
  },
  {
    id: "front-of-house",
    index: "02",
    label: "Front of House",
    short: "Urban formal for lobbies and floors.",
    blurb:
      "Protocol jacket, waistcoat-style layers, collar modules, and hand covers for hospitality, retail, and concierge units.",
  },
  {
    id: "event-street",
    index: "03",
    label: "Event & Street",
    short: "Activation pieces for public space.",
    blurb:
      "Sashes, a style-only event vest, and a drizzle cape for launches, street activations, and demo days. Appearance only — not PPE.",
  },
  {
    id: "care-fit",
    index: "04",
    label: "Care & Fit",
    short: "Keep the chassis moving and unscuffed.",
    blurb:
      "Accordion joint cuffs, soft covers, and the fit archive — the quiet layer that protects finishes and range of motion.",
  },
]

export const platforms: { id: ProductPlatform | "all"; label: string }[] = [
  { id: "all", label: "Every platform" },
  { id: "unitree-g1", label: "Unitree G1" },
  { id: "unitree-r1", label: "Unitree R1" },
  { id: "universal", label: "Universal" },
]

const platformOrder: Record<ProductPlatform, number> = {
  "unitree-g1": 0,
  "unitree-r1": 1,
  universal: 2,
}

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

export function resolveCollectionParam(raw?: string | null): ProductCollection | "all" {
  if (!raw) return "all"
  const value = decodeURIComponent(raw).trim().toLowerCase().replace(/[\s_&]+/g, "-").replace(/-+/g, "-")
  const aliases: Record<string, ProductCollection> = {
    "fleet-identity": "fleet-identity",
    fleet: "fleet-identity",
    "front-of-house": "front-of-house",
    foh: "front-of-house",
    "event-street": "event-street",
    event: "event-street",
    street: "event-street",
    "care-fit": "care-fit",
    care: "care-fit",
    fit: "care-fit",
  }
  return aliases[value] ?? "all"
}

export const products: Product[] = [
  {
    slug: "starter-dress-kit-g1",
    sku: "RS-FI-101",
    name: "Starter Dress Kit (G1)",
    price: 189,
    collection: "fleet-identity",
    platform: "unitree-g1",
    kind: "kit",
    isNew: true,
    tagline: "Badge, epaulettes, cuffs. Dressed in under 60 seconds.",
    description:
      "The first wardrobe for a Unitree G1-class unit: a magnetic Fleet Badge, a Role Epaulette Pair, and a Joint Cuff Set in one box. Designed so one operator can dress a bot with magnets and webbing — no tools, nothing fixed to the shell.",
    includes: ["Fleet Badge", "Role Epaulette Pair", "Joint Cuff Set (G1 size)", "Garment pouch"],
    details: [
      "Patterned around the public Unitree G1 envelope (1320 × 450 × 200 mm)",
      "Magnet + webbing attachment — nothing pierces or sticks to OEM shells",
      "Dress target under 60 s for one operator; we time it on the measured unit",
      "Prototype bundle — not OEM-approved, not PPE",
    ],
    colors: ["Void / Signal", "Steel / Arc"],
    dressTime: "< 60 s",
    palette: { bg: "#10161A", cloth: "#1E2A2E", accent: "#C8F542", ink: "#F3F0E7" },
  },
  {
    slug: "fleet-badge",
    sku: "RS-AC-031",
    name: "Fleet Badge",
    price: 95,
    collection: "fleet-identity",
    platform: "unitree-g1",
    kind: "badge",
    tagline: "Magnetic identity for the line.",
    description:
      "A chest ID badge designed around Unitree G1-class torso geometry. Magnet-back with a strap-on backup, a high-contrast unit number, and a soft back so painted shells don't scuff. Own-label only, no OEM logos.",
    details: [
      "Designed around the Unitree G1-class chest zone",
      "Magnet plate primary, webbing strap backup",
      "High-contrast fleet number field for venue ops",
      "Identity marker only — not an RFID tag or OEM badge",
    ],
    colors: ["Signal", "Chassis"],
    dressTime: "~10 s",
    palette: { bg: "#10161A", cloth: "#1E2A2E", accent: "#C8F542", ink: "#F3F0E7" },
  },
  {
    slug: "role-epaulette-pair",
    sku: "RS-FI-102",
    name: "Role Epaulette Pair",
    price: 59,
    collection: "fleet-identity",
    platform: "universal",
    alsoFits: ["unitree-g1", "unitree-r1"],
    kind: "epaulette",
    isNew: true,
    tagline: "Guide, tech, host — readable from across the floor.",
    description:
      "A magnetic shoulder pair that tells visitors what a unit is for. Colour-coded roles sit on the shoulder shell, away from head sensors, and lift off in seconds when the bot changes jobs.",
    details: [
      "Universal magnet mount with soft-touch liner",
      "Role colours: Guide, Tech, Host, VIP — or a brand colourway",
      "Sits on the shoulder, clear of the head LiDAR window",
      "Matte face; no reflective trim near the head",
    ],
    colors: ["Guide Lime", "Tech Cyan", "Host Ember", "VIP Paper"],
    dressTime: "~10 s",
    palette: { bg: "#11151B", cloth: "#232A33", accent: "#C8F542", ink: "#F3F0E7" },
  },
  {
    slug: "articulation-chest-panel",
    sku: "RS-ES-014",
    name: "Articulation Chest Panel",
    price: 320,
    collection: "fleet-identity",
    platform: "unitree-g1",
    kind: "chest-panel",
    tagline: "A clean front plane with a number on it.",
    description:
      "A modular chest bib drafted around Unitree G1-class torso seams, battery access, and shoulder travel, with a large unit number for fleets. Cutouts leave marked sensor windows open on the measured unit.",
    details: [
      "Unitree G1-class bib with front service clearance",
      "Two-way stretch technical knit face, soft liner behind",
      "Large numbered field — sets of 01–12 available for fleets",
      "Cutouts at marked windows; we don't claim cloth is sensor-transparent",
    ],
    colors: ["Chassis", "Paper"],
    dressTime: "~45 s",
    palette: { bg: "#171A20", cloth: "#C5C7C2", accent: "#5CE8FF", ink: "#111318" },
  },
  {
    slug: "protocol-jacket",
    sku: "RS-CO-404",
    name: "Protocol Jacket",
    price: 280,
    collection: "front-of-house",
    platform: "universal",
    alsoFits: ["unitree-g1"],
    kind: "jacket",
    tagline: "Corporate presence, robot clearance.",
    description:
      "A cropped outer layer for a robot representing a team, venue, or company. Open shoulders, an open back service channel, and mesh at hot zones. The one piece in the line that takes longer than a minute to dress.",
    details: [
      "Universal / G1-class pattern with shoulder articulation",
      "Open back service channel; neck-back ports stay reachable",
      "Removable identity panel for venue or brand",
      "Demo garment; no safety certification",
    ],
    colors: ["Void", "Chassis"],
    dressTime: "~2 min",
    palette: { bg: "#12151A", cloth: "#222833", accent: "#C8F542", ink: "#5CE8FF" },
  },
  {
    slug: "signal-collar",
    sku: "RS-ES-001",
    name: "Signal Collar",
    price: 145,
    collection: "front-of-house",
    platform: "unitree-g1",
    kind: "collar",
    tagline: "A soft boundary for a hard neck.",
    description:
      "A low-profile collar module — worn plain or with a tie or scarf insert — designed around Unitree G1-class neck geometry (132 cm class). Rear buckle closure stays clear of the neck-back interfaces.",
    details: [
      "Designed around Unitree G1-class neck geometry, adjustable",
      "Webbing core, softshell face, soft liner against the shell",
      "Tie and scarf inserts swap in for front-of-house looks",
      "Prototype — neck measurement on your unit required",
    ],
    colors: ["Void", "Signal"],
    dressTime: "~20 s",
    palette: { bg: "#10161A", cloth: "#1B2A2A", accent: "#C8F542", ink: "#F3F0E7" },
  },
  {
    slug: "grip-gloves",
    sku: "RS-ES-007",
    name: "Grip Gloves",
    price: 185,
    collection: "front-of-house",
    platform: "unitree-r1",
    kind: "gloves",
    tagline: "Soft hands, precise intent.",
    description:
      "A soft hand covering for public-facing tasks on Unitree R1-class end-effectors. Palm zones stay open; the back-of-hand panel turns hardware into a recognisable signature.",
    details: [
      "Unitree R1-class hand fit with finger allowance",
      "Palm zones left open for grip and touch",
      "Pair with left/right markers",
      "Demo only — may limit athletic hand motions; not PPE",
    ],
    colors: ["Bone", "Arc"],
    dressTime: "~30 s",
    palette: { bg: "#131820", cloth: "#D8D4C8", accent: "#FF6A3D", ink: "#18202A" },
  },
  {
    slug: "front-of-house-apron",
    sku: "RS-HS-011",
    name: "Front-of-House Apron",
    price: 295,
    collection: "front-of-house",
    platform: "universal",
    kind: "apron",
    tagline: "For robots with places to be.",
    description:
      "A waistcoat-cut front layer for greeters, concierges, and service units. Open sides keep torso vents clear; the name panel is large enough to read from the door.",
    details: [
      "Universal fit with open shoulder and side channels",
      "High-contrast name / role panel",
      "Decorative pocket — no props near sensor windows",
      "Hotel, retail, and event scenarios — not PPE",
    ],
    colors: ["Canvas", "Void"],
    dressTime: "~40 s",
    palette: { bg: "#1C1712", cloth: "#BDA47C", accent: "#FF6A3D", ink: "#2A1A12" },
  },
  {
    slug: "event-vest",
    sku: "RS-ES-302",
    name: "Event Vest",
    price: 119,
    collection: "event-street",
    platform: "universal",
    alsoFits: ["unitree-g1", "unitree-r1"],
    kind: "vest",
    isNew: true,
    tagline: "Hi-vis colourway. Style only.",
    description:
      "An activation vest in a hi-vis-styled colourway with a mesh back so heat can leave. This is an appearance piece for photos and crowds — it is not personal protective equipment and is not certified to any hi-vis standard.",
    details: [
      "Universal side-release buckles, adjustable across R1 → G1 class",
      "Open mesh back over hot zones",
      "Reflective accents at the hem only — kept away from head sensors",
      "Explicitly not PPE; not AS/NZS or any hi-vis certification",
    ],
    colors: ["Signal Yellow", "Ember"],
    dressTime: "~40 s",
    palette: { bg: "#17150E", cloth: "#E3D24A", accent: "#FF6A3D", ink: "#17150E" },
  },
  {
    slug: "drizzle-cape",
    sku: "RS-ES-301",
    name: "Drizzle Cape",
    price: 149,
    collection: "event-street",
    platform: "universal",
    alsoFits: ["unitree-g1", "unitree-r1"],
    kind: "cape",
    isNew: true,
    tagline: "A splash cover for the walk between venues.",
    description:
      "A short shell cape for light drizzle on a street activation. Vents at the back, keep-outs around the head sensors, and a cut that clears the arms. A splash cover for short walks — we make no waterproofing claim.",
    details: [
      "Universal yoke with magnet closures at the shoulder",
      "Rear vents; never seals over cooling intakes",
      "Head keep-out — no hood or peak near the LiDAR or depth camera",
      "Splash cover only; not waterproof, not weather-certified",
    ],
    colors: ["Void", "Steel"],
    dressTime: "~30 s",
    palette: { bg: "#0E1218", cloth: "#2A313B", accent: "#5CE8FF", ink: "#F3F0E7" },
  },
  {
    slug: "field-sash-harness",
    sku: "RS-CO-003",
    name: "Field Sash Harness",
    price: 265,
    collection: "event-street",
    platform: "universal",
    kind: "harness",
    tagline: "A visual role marker with room to move.",
    description:
      "A lightweight cross-body sash for events, showrooms, and field demos. Breakaway closure, room for a venue identifier, and no load on moving joints.",
    details: [
      "Universal diagonal path, adjustable webbing",
      "Breakaway closure for supervised demos",
      "Clear zone for team or venue identifier",
      "Not a lifting harness, PPE, or safety device",
    ],
    colors: ["Signal", "Ember"],
    dressTime: "~20 s",
    palette: { bg: "#17130F", cloth: "#24231D", accent: "#C8F542", ink: "#F5C518" },
  },
  {
    slug: "visor-headband",
    sku: "RS-AC-022",
    name: "Visor Headband",
    price: 110,
    collection: "event-street",
    platform: "universal",
    kind: "headband",
    tagline: "A little attitude below the sensor line.",
    description:
      "An expressive band that frames the head without covering it. Designed to keep the head LiDAR window and depth camera clear on the units we measure — a photo piece, removed for navigation tests.",
    details: [
      "Universal stretch band, adjustable",
      "Keep-out geometry around head sensors; no FOV claims",
      "Matte finish — no reflective trim near the head",
      "Remove before navigation or safety-critical testing",
    ],
    colors: ["Arc", "Void"],
    dressTime: "~15 s",
    palette: { bg: "#0D1720", cloth: "#16242D", accent: "#5CE8FF", ink: "#C8F542" },
  },
  {
    slug: "joint-cuff-set",
    sku: "RS-CF-201",
    name: "Joint Cuff Set",
    price: 79,
    collection: "care-fit",
    platform: "unitree-g1",
    alsoFits: ["unitree-r1"],
    kind: "cuff",
    isNew: true,
    sizes: ["G1", "R1"],
    tagline: "Accordion stretch for knees and elbows.",
    description:
      "Four soft cuffs for knees and elbows with an accordion stretch section, so the joint can travel without the fabric binding. Soft liner protects painted shells from scuffs during demos.",
    details: [
      "G1 and R1 sizes — patterned from public limb lengths, refined on measured units",
      "Accordion section sized for G1 knee travel (0–165° published)",
      "Hook-and-loop closure with soft-touch liner",
      "Demo trim — remove for full range-of-motion tests",
    ],
    colors: ["Void", "Steel"],
    dressTime: "~30 s",
    palette: { bg: "#0F1317", cloth: "#2B3138", accent: "#C8F542", ink: "#F3F0E7" },
  },
  {
    slug: "quiet-step-foot-covers",
    sku: "RS-ES-019",
    name: "Quiet-Step Foot Covers",
    price: 210,
    collection: "care-fit",
    platform: "unitree-g1",
    kind: "foot-covers",
    tagline: "Less clack. More arrival.",
    description:
      "A soft foot cover concept designed around Unitree G1-class sole clearance. Softens contact noise on polished floors and protects finishes between demos.",
    details: [
      "Designed around Unitree G1-class sole clearance",
      "High-friction tread concept",
      "Reflective rear marker, far from head sensors",
      "Requires gait and floor testing before use — not PPE",
    ],
    colors: ["Void", "Paper"],
    dressTime: "~45 s",
    palette: { bg: "#13161B", cloth: "#252A32", accent: "#C8F542", ink: "#F3F0E7" },
  },
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}

export function productPlatforms(product: Pick<Product, "platform" | "alsoFits">): ProductPlatform[] {
  return [product.platform, ...(product.alsoFits ?? [])]
}

export function matchesPlatform(product: Product, platform: ProductPlatform | "all") {
  return platform === "all" || productPlatforms(product).includes(platform)
}

/** Unitree G1 first, then R1, then Universal. Stable within each platform. */
export function sortByPlatform(list: Product[]) {
  return [...list].sort((a, b) => platformOrder[a.platform] - platformOrder[b.platform])
}

export function getCollection(id: ProductCollection) {
  return collections.find((item) => item.id === id) ?? collections[0]
}

export function collectionLabel(id: ProductCollection) {
  return getCollection(id).label
}

export function engineeringNotes(product: Product): string[] {
  const notesByKind: Record<ProductKind, string[]> = {
    collar: [
      "Sensors: designed to keep the head LiDAR (MID-360) and depth camera windows clear; no retroreflectors near the head",
      "Heat: leaves OEM local-air vents open; mesh only where a cover is unavoidable",
      "Joints: stretch section at the neck; soft liner so painted shells don’t scratch",
      "Dress: side-release buckle + webbing; under 60 s, no tools",
      "Materials: webbing core, softshell face, soft liner",
    ],
    "chest-panel": [
      "Sensors: cutouts at marked windows — ordinary cloth is not see-through for cameras or LiDAR",
      "Heat: mesh or open panels over vents; never blankets the torso",
      "Joints: stretch gusset at the shoulder; soft liner vs shell scuffs",
      "Dress: magnets + hook-and-loop; under 60 s",
      "Materials: stretch knit face, soft liner, magnet plates",
    ],
    gloves: [
      "Sensors: palm zones stay open; marked wrist ports uncovered",
      "Heat: breathable mesh on the back of the hand",
      "Joints: stretch at finger and wrist flex; may restrict athletic motions",
      "Dress: quick-pull tabs; under 60 s",
      "Materials: stretch knit, soft liner",
    ],
    harness: [
      "Sensors: no sash peak near the head LiDAR volume; reflective edge kept at the hip",
      "Heat: narrow path — does not seal local-air intakes",
      "Joints: breakaway path so waist yaw and shoulder travel stay free",
      "Dress: buckles + hook-and-loop breakaway; under 60 s",
      "Materials: polyester webbing, optional reflective trim away from the head",
    ],
    headband: [
      "Sensors: hard keep-out around the head LiDAR (MID-360) and depth camera; matte, no reflective trim",
      "Heat: leaves head vents open",
      "Joints: stretch band for head turn; soft liner vs finish scuffs",
      "Dress: hook-and-loop closure; under 60 s, no tools",
      "Materials: stretch rib, soft liner — never a visor over the LiDAR housing",
    ],
    "foot-covers": [
      "Sensors: ankle markers unobstructed; unmarked ports left uncovered",
      "Heat: does not seal calf or sole vents",
      "Joints: stretch cuff for G1 knee and ankle travel; no stiff vinyl",
      "Dress: pull-on + hook-and-loop; under 60 s",
      "Materials: stretch knit, soft liner, tread concept",
    ],
    jacket: [
      "Sensors: no fabric over marked windows; collar sits below the head",
      "Heat: mesh at hot zones; open back channel",
      "Joints: open shoulder and elbow stretch panels",
      "Dress: magnets + snap hybrid; allow ~2 min — not a sub-60 s piece",
      "Materials: softshell, mesh vents, soft liner",
    ],
    apron: [
      "Sensors: front windows stay visible; nothing over marked apertures",
      "Heat: open side channels — torso vents stay clear",
      "Joints: shoulder clearance; no cinch that binds waist yaw",
      "Dress: buckles + hook-and-loop; under 60 s",
      "Materials: softshell face, webbing ties",
    ],
    badge: [
      "Sensors: sits off the head LiDAR and depth-camera volume; matte face",
      "Heat: thin plate — does not cover torso vents",
      "Joints: strap path clear of shoulder travel; soft back vs shell scuffs",
      "Dress: magnet primary, buckle backup; ~10 s",
      "Materials: magnet-back badge, optional webbing strap",
    ],
    kit: [
      "Sensors: every piece sits below the head; nothing near the LiDAR or depth-camera windows",
      "Heat: accessories only — no torso wrap, vents stay open",
      "Joints: accordion cuffs at knees and elbows so range of motion isn’t limited",
      "Dress: magnets + webbing + hook-and-loop; whole kit under 60 s, no tools",
      "Materials: magnet badge, softshell epaulettes, stretch cuffs, soft liners",
    ],
    epaulette: [
      "Sensors: shoulder-mounted, clear of the head LiDAR window; matte face",
      "Heat: small footprint — does not cover shoulder vents",
      "Joints: sits on the shell, not across the shoulder joint",
      "Dress: magnet mount; ~10 s for the pair",
      "Materials: softshell over a stiff insert, soft-touch liner, magnets",
    ],
    cuff: [
      "Sensors: limb-only; nothing near head or chest sensors",
      "Heat: thin, open-ended cuffs; no sealed sleeves over actuators",
      "Joints: accordion stretch sized for published G1 knee travel (0–165°)",
      "Dress: hook-and-loop wrap; four cuffs in ~30 s",
      "Materials: stretch accordion knit, soft liner",
    ],
    cape: [
      "Sensors: no hood or peak near the head; keep-outs around LiDAR and depth camera",
      "Heat: rear vents; never sealed over cooling intakes",
      "Joints: short cut clears arm swing and hip travel",
      "Dress: shoulder magnets; ~30 s",
      "Materials: lightweight shell fabric — splash cover, no waterproofing claim",
    ],
    vest: [
      "Sensors: reflective accents at the hem only, away from head sensors",
      "Heat: open mesh back over hot zones",
      "Joints: open arms and sides; nothing across the waist yaw",
      "Dress: side-release buckles; ~40 s",
      "Materials: polyester face, mesh back — style only, not PPE",
    ],
  }
  return notesByKind[product.kind]
}

export function splitNote(note: string) {
  const index = note.indexOf(":")
  if (index === -1) return { label: "", text: note }
  const text = note.slice(index + 1).trim()
  return { label: note.slice(0, index), text: text.charAt(0).toUpperCase() + text.slice(1) }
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
