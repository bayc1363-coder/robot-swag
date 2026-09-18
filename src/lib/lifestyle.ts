import type { Product, ProductKind, ProductPlatform } from "@/lib/products"

/** Local lifestyle stills under public/lifestyle — robots wearing clothes in urban spaces. */
export const LIFESTYLE = {
  bg: "/lifestyle/bg-urban-night-empty.png",
  g1: "/lifestyle/g1-night-crosswalk.png",
  r1: "/lifestyle/r1-lobby-concierge.png",
  sash: "/lifestyle/optimus-event-sash.png",
} as const

export type LifestyleSrc = (typeof LIFESTYLE)[keyof typeof LIFESTYLE]

const bySlug: Partial<Record<string, LifestyleSrc>> = {
  "signal-collar": LIFESTYLE.g1,
  "articulation-chest-panel": LIFESTYLE.g1,
  "quiet-step-foot-covers": LIFESTYLE.g1,
  "fleet-badge": LIFESTYLE.g1,
  "grip-gloves": LIFESTYLE.r1,
  "front-of-house-apron": LIFESTYLE.r1,
  "field-sash-harness": LIFESTYLE.sash,
  "protocol-jacket": LIFESTYLE.sash,
  "visor-headband": LIFESTYLE.sash,
}

const byPlatform: Record<ProductPlatform, LifestyleSrc> = {
  "unitree-g1": LIFESTYLE.g1,
  "unitree-r1": LIFESTYLE.r1,
  universal: LIFESTYLE.sash,
}

const byKind: Partial<Record<ProductKind, LifestyleSrc>> = {
  apron: LIFESTYLE.r1,
  harness: LIFESTYLE.sash,
  jacket: LIFESTYLE.sash,
  gloves: LIFESTYLE.r1,
}

/** Prefer slug, then kind, then platform. Always returns a lifestyle still for catalog cards. */
export function lifestyleForProduct(
  product: Pick<Product, "slug" | "platform" | "kind">
): LifestyleSrc {
  return (
    bySlug[product.slug] ??
    byKind[product.kind] ??
    byPlatform[product.platform] ??
    LIFESTYLE.g1
  )
}

export const HERO_LIFESTYLE = [
  {
    src: LIFESTYLE.g1,
    label: "G1 · night crosswalk",
    caption: "Unitree G1-class presence on the street",
  },
  {
    src: LIFESTYLE.r1,
    label: "R1 · lobby concierge",
    caption: "Hospitality silhouette in the lobby",
  },
  {
    src: LIFESTYLE.sash,
    label: "Event sash · formal",
    caption: "Role marker for venues and demos",
  },
] as const
