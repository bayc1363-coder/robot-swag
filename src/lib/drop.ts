export type DropConcept = {
  name: string
  category: string
  platform: string
  tagline: string
  price: number
  colorway: string
  why: string
  print: string
  sku: string
}

const platforms = ["Unitree G1", "Unitree R1", "Universal"]
const categories = ["Essentials", "Corporate", "Hospitality", "Accessories"]
const pieces = [
  "Sensor Collar",
  "Service Harness",
  "Front-of-House Apron",
  "Articulation Panel",
  "Grip Glove Pair",
  "Quiet-Step Covers",
  "Protocol Jacket",
  "Visor Headpiece",
]
const taglines = [
  "A little presence for a very precise machine.",
  "Looks intentional. Leaves the sensors alone.",
  "Public-space polish for a moving chassis.",
  "Soft layer, hard requirements.",
  "For the unit with somewhere to be.",
]
const colorways = [
  "Void + Signal Lime",
  "Chassis Steel + Arc Cyan",
  "Canvas + Ember",
  "Paper + Hazard Yellow",
]
const briefs = [
  "a hotel concierge that needs to feel approachable",
  "a corporate demo unit with a clear team identity",
  "a showroom robot with a quiet, premium silhouette",
  "an event robot that needs a role marker and sensor clearance",
]

function pick<T>(list: T[], seed: number) {
  return list[Math.abs(seed) % list.length]
}

function hash(input: string) {
  let value = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    value ^= input.charCodeAt(i)
    value = Math.imul(value, 16777619)
  }
  return value >>> 0
}

export function inventDrop(prompt: string): DropConcept {
  const seed = hash(prompt.trim().toLowerCase() || "robot public space")
  const platform = pick(platforms, seed)
  const category = pick(categories, seed >> 3)
  const piece = pick(pieces, seed >> 5)
  const price = 110 + (seed % 7) * 55
  const vibe = prompt.trim() || pick(briefs, seed >> 7)

  return {
    name: `${platform} ${piece}`,
    category,
    platform,
    tagline: pick(taglines, seed >> 9),
    price,
    colorway: pick(colorways, seed >> 11),
    print: "a role marker, sensor-clear seam map, and one tiny visor detail",
    sku: `RS-LAB-${String(seed % 900 + 100)}`,
    why: `Built for ${vibe}. A small-batch robot-worn concept with clear demo intent — not a human tee with a robot printed on it.`,
  }
}

export function parseModelDrop(raw: string, prompt: string): DropConcept | null {
  try {
    const jsonStart = raw.indexOf("{")
    const jsonEnd = raw.lastIndexOf("}")
    if (jsonStart === -1 || jsonEnd === -1) return null
    const parsed = JSON.parse(raw.slice(jsonStart, jsonEnd + 1)) as Partial<DropConcept>
    if (!parsed.name || !parsed.tagline) return null
    const fallback = inventDrop(prompt)
    return {
      name: String(parsed.name),
      category: String(parsed.category ?? fallback.category),
      platform: String(parsed.platform ?? fallback.platform),
      tagline: String(parsed.tagline),
      price: Number(parsed.price) || fallback.price,
      colorway: String(parsed.colorway ?? fallback.colorway),
      why: String(parsed.why ?? fallback.why),
      print: String(parsed.print ?? fallback.print),
      sku: String(parsed.sku ?? fallback.sku),
    }
  } catch {
    return null
  }
}