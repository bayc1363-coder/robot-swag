/** Public OEM / presented specs only (SIZING.md, fetched 17 Sep 2026). Not OEM-certified fit maps. */
export type ArchivePlatform = {
  name: string
  heightCm: number
  height: string
  mass: string
  envelope: string
  source: string
  status: "Primary pattern" | "Pattern target" | "Archive only"
  note?: string
}

export const ARCHIVE: ArchivePlatform[] = [
  {
    name: "Unitree R1",
    heightCm: 123,
    height: "123 cm",
    mass: "~27 kg (AIR) · ~29 kg (R1 / EDU)",
    envelope: "1230 × 357 × 190 mm",
    source: "OEM product page",
    status: "Pattern target",
    note: "Calf + thigh 600 mm · forearm + upper arm 420 mm",
  },
  {
    name: "Unitree G1",
    heightCm: 132,
    height: "132 cm",
    mass: "~35 kg",
    envelope: "1320 × 450 × 200 mm",
    source: "OEM product page",
    status: "Primary pattern",
    note: "Calf + thigh 0.6 m · arm span ~0.45 m",
  },
  {
    name: "1X NEO",
    heightCm: 168,
    height: "168 cm",
    mass: "30 kg",
    envelope: "Not published",
    source: "OEM product page",
    status: "Archive only",
  },
  {
    name: "Figure 02 / 03",
    heightCm: 170,
    height: "~170 cm",
    mass: "Not published",
    envelope: "Not published",
    source: "Secondary cite",
    status: "Archive only",
  },
  {
    name: "Tesla Optimus (presented target)",
    heightCm: 173,
    height: "173 cm",
    mass: "57 kg",
    envelope: "Not published",
    source: "Secondary cite (presentation figures)",
    status: "Archive only",
  },
  {
    name: "Unitree H1-2",
    heightCm: 178,
    height: "~178 cm",
    mass: "~70 kg",
    envelope: "(1503 + 285) × 510 × 287 mm",
    source: "OEM product page",
    status: "Archive only",
  },
  {
    name: "Unitree H1",
    heightCm: 180,
    height: "~180 cm",
    mass: "~47 kg",
    envelope: "(1520 + 285) × 570 × 220 mm",
    source: "OEM product page",
    status: "Archive only",
  },
  {
    name: "Boston Dynamics Atlas (electric)",
    heightCm: 190,
    height: "190 cm",
    mass: "90 kg",
    envelope: "Reach 2.3 m",
    source: "OEM product page",
    status: "Archive only",
    note: "Earlier hydraulic generations (~150 cm) are a different platform",
  },
]

export type GarmentZone = { zone: string; pieces: string }

export const ZONES: { platform: string; zones: GarmentZone[] }[] = [
  {
    platform: "Unitree G1",
    zones: [
      { zone: "Neck circumference / mic keep-out", pieces: "Signal Collar" },
      { zone: "Chest width / LiDAR + camera window", pieces: "Articulation Chest Panel, Fleet Badge" },
      { zone: "Shoulder strap path", pieces: "Protocol Jacket, Role Epaulette Pair" },
      { zone: "Knee + elbow girth", pieces: "Joint Cuff Set (G1)" },
      { zone: "Foot / sole length", pieces: "Quiet-Step Foot Covers" },
    ],
  },
  {
    platform: "Unitree R1",
    zones: [
      { zone: "Neck circumference / height", pieces: "Signal Collar (universal strap)" },
      { zone: "Chest width / sensor window", pieces: "Fleet Badge, chest panel" },
      { zone: "Hand / palm / finger allowance", pieces: "Grip Gloves" },
      { zone: "Knee + elbow girth", pieces: "Joint Cuff Set (R1)" },
    ],
  },
  {
    platform: "Universal (strap class)",
    zones: [
      { zone: "Cross-body sash length", pieces: "Field Sash Harness" },
      { zone: "Headband arc (camera keep-out only)", pieces: "Visor Headband" },
      { zone: "Torso coverage / side channels", pieces: "Front-of-House Apron, Event Vest" },
      { zone: "Yoke + shoulder width", pieces: "Drizzle Cape, Protocol Jacket" },
    ],
  },
]
