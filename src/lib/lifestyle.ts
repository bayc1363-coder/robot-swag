import type { Product, ProductCollection } from "@/lib/products"

/** Local lifestyle stills under public/lifestyle — robots wearing clothes in urban spaces. */
export const LIFESTYLE = {
  bg: "/lifestyle/bg-urban-night-empty.png",
  g1: "/lifestyle/g1-night-crosswalk.png",
  r1: "/lifestyle/r1-lobby-concierge.png",
  sash: "/lifestyle/optimus-event-sash.png",
  lineup: "/fit/lookbook-lineup-to-scale-v3.png",
} as const

export type LifestyleSrc = (typeof LIFESTYLE)[keyof typeof LIFESTYLE]

/** A crop of a lifestyle still: object-position plus an optional zoom toward that point. */
export type LifestyleShot = {
  src: LifestyleSrc
  position: string
  zoom?: number
}

const bySlug: Record<string, LifestyleShot> = {
  "starter-dress-kit-g1": { src: LIFESTYLE.g1, position: "56% 45%" },
  "fleet-badge": { src: LIFESTYLE.g1, position: "59% 29%", zoom: 2.8 },
  "role-epaulette-pair": { src: LIFESTYLE.g1, position: "50% 21%", zoom: 2.8 },
  "articulation-chest-panel": { src: LIFESTYLE.g1, position: "57% 36%", zoom: 1.45 },
  "protocol-jacket": { src: LIFESTYLE.sash, position: "53% 45%", zoom: 1.15 },
  "signal-collar": { src: LIFESTYLE.r1, position: "59% 29%", zoom: 2.6 },
  "grip-gloves": { src: LIFESTYLE.r1, position: "50% 64%", zoom: 2.5 },
  "front-of-house-apron": { src: LIFESTYLE.r1, position: "60% 50%", zoom: 1.3 },
  "event-vest": { src: LIFESTYLE.sash, position: "54% 58%", zoom: 1.7 },
  "drizzle-cape": { src: LIFESTYLE.sash, position: "50% 40%" },
  "field-sash-harness": { src: LIFESTYLE.sash, position: "53% 60%", zoom: 2.4 },
  "visor-headband": { src: LIFESTYLE.sash, position: "51% 15%", zoom: 2.6 },
  "joint-cuff-set": { src: LIFESTYLE.g1, position: "57% 68%", zoom: 2.6 },
  "quiet-step-foot-covers": { src: LIFESTYLE.g1, position: "60% 93%", zoom: 3 },
}

const fallback: LifestyleShot = { src: LIFESTYLE.g1, position: "56% 45%" }

export function lifestyleForProduct(product: Pick<Product, "slug">): LifestyleShot {
  return bySlug[product.slug] ?? fallback
}

export const COLLECTION_SHOTS: Record<ProductCollection, LifestyleShot> = {
  "fleet-identity": { src: LIFESTYLE.g1, position: "57% 30%", zoom: 1.35 },
  "front-of-house": { src: LIFESTYLE.r1, position: "60% 40%", zoom: 1.1 },
  "event-street": { src: LIFESTYLE.sash, position: "52% 45%", zoom: 1.1 },
  "care-fit": { src: LIFESTYLE.lineup, position: "14% 62%", zoom: 1.35 },
}

export const HERO_LIFESTYLE = [
  {
    src: LIFESTYLE.g1,
    label: "G1-class · night crosswalk",
    caption: "Unitree G1-class presence on the street",
  },
  {
    src: LIFESTYLE.r1,
    label: "R1-class · lobby concierge",
    caption: "Hospitality silhouette in the lobby",
  },
  {
    src: LIFESTYLE.sash,
    label: "Event sash · formal",
    caption: "Role marker for venues and demos",
  },
] as const
