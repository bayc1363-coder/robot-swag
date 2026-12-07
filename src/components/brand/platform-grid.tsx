import Link from "next/link"

import { LifestyleImage } from "@/components/brand/lifestyle-image"
import { LIFESTYLE, type LifestyleShot } from "@/lib/lifestyle"

type PlatformCard = {
  id: string
  name: string
  role: string
  stats: string
  pieces: string
  shot: LifestyleShot
  alt: string
}

const platforms: PlatformCard[] = [
  {
    id: "unitree-g1",
    name: "Unitree G1",
    role: "Primary pattern target",
    stats: "132 cm · ~35 kg · 1320 × 450 × 200 mm",
    pieces: "Starter kit, badge, chest panel, collar, cuffs",
    shot: { src: LIFESTYLE.g1, position: "56% 40%", zoom: 1.1 },
    alt: "G1-class robot dressed for a night crosswalk",
  },
  {
    id: "unitree-r1",
    name: "Unitree R1",
    role: "Second pattern target",
    stats: "123 cm · ~27–29 kg · 1230 × 357 × 190 mm",
    pieces: "Grip gloves, cuff set (R1 size), universal straps",
    shot: { src: LIFESTYLE.r1, position: "60% 40%", zoom: 1.1 },
    alt: "R1-class robot in a lobby concierge look",
  },
  {
    id: "universal",
    name: "Universal",
    role: "Adjustable straps",
    stats: "Webbing + buckles · R1 → G1 class and up",
    pieces: "Jacket, apron, sash, vest, cape, epaulettes",
    shot: { src: LIFESTYLE.sash, position: "52% 40%", zoom: 1.1 },
    alt: "Robot in a formal look with an event sash",
  },
]

export function PlatformGrid() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow text-primary">Built around real platforms</p>
          <h2 className="mt-5 font-display text-5xl leading-[1] sm:text-6xl">
            Made for the bots
            <br />
            already in your lobby.
          </h2>
        </div>
        <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
          Patterns start from public OEM envelopes for the Unitree G1 and R1,
          then get refined on measured units. Everything else gets adjustable
          webbing. Other platforms live in the{" "}
          <Link href="/fit" className="text-foreground underline underline-offset-4">
            Fit Archive
          </Link>
          . No OEM logos, no “official fit”.
        </p>
      </div>
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {platforms.map((platform) => (
          <Link
            key={platform.id}
            href={`/shop?platform=${platform.id}`}
            className="group flex flex-col"
          >
            <div className="relative overflow-hidden rounded-sm border border-white/10">
              <LifestyleImage
                shot={platform.shot}
                alt={platform.alt}
                sizes="(max-width: 768px) 100vw, 33vw"
                className="aspect-[4/5] w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 font-display text-4xl">{platform.name}</p>
            </div>
            <div className="mt-4 space-y-1.5">
              <p className="eyebrow text-[10px] text-primary">{platform.role}</p>
              <p className="font-mono text-xs text-foreground/85">{platform.stats}</p>
              <p className="text-[13px] text-muted-foreground">{platform.pieces}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
