import Image from "next/image"
import Link from "next/link"

import { LIFESTYLE } from "@/lib/lifestyle"

type PlatformCard = {
  id: string
  name: string
  meta: string
  stats: string
  piece: string
  accent: string
  lifestyle: string
  lifestyleAlt: string
}

const platforms: PlatformCard[] = [
  {
    id: "unitree-g1",
    name: "Unitree G1",
    meta: "Unitree · humanoid",
    stats: "~127 cm · G1-class fit",
    piece: "Signal collar / chest panel / fleet badge",
    accent: "#C8F542",
    lifestyle: LIFESTYLE.g1,
    lifestyleAlt: "Unitree G1-class robot in night crosswalk fit",
  },
  {
    id: "unitree-r1",
    name: "Unitree R1",
    meta: "Unitree · humanoid",
    stats: "R1-class hands · fleet fit",
    piece: "Grip gloves / accessories",
    accent: "#5CE8FF",
    lifestyle: LIFESTYLE.r1,
    lifestyleAlt: "Unitree R1-class robot in lobby concierge fit",
  },
  {
    id: "universal",
    name: "Universal",
    meta: "Cross-chassis · demo",
    stats: "Adjustable · multi-fit",
    piece: "Harness / headband / apron / jacket",
    accent: "#F5C518",
    lifestyle: LIFESTYLE.sash,
    lifestyleAlt: "Universal demo robot in event sash formal fit",
  },
]

export function PlatformGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:items-end">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-primary uppercase">
            Fit archive / 03 platforms
          </p>
          <h2 className="mt-3 max-w-sm font-heading text-4xl leading-[0.94] tracking-tight sm:text-5xl">
            Dress the chassis. Keep the presence.
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground lg:justify-self-end">
          Every silhouette starts with the machine that wears it. Lifestyle
          stills show Robot Swag concepts in urban formal spaces — not OEM
          photography, not manufacturer claims, and not production fit guides.
        </p>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {platforms.map((platform) => (
          <Link
            key={platform.id}
            href={`/shop?platform=${encodeURIComponent(platform.id)}`}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#10131A]/92 backdrop-blur-sm transition-transform hover:-translate-y-1"
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-[#0d0f13]">
              <Image
                src={platform.lifestyle}
                alt={platform.lifestyleAlt}
                fill
                sizes="(max-width: 1024px) 45vw, 280px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10131A] via-transparent to-black/20" />
              <span
                className="absolute top-3 left-3 z-10 size-2 rounded-full"
                style={{
                  backgroundColor: platform.accent,
                  boxShadow: `0 0 12px ${platform.accent}`,
                }}
              />
              <span className="absolute right-3 bottom-3 font-mono text-[9px] tracking-[0.15em] text-white/55 uppercase">
                urban lookbook
              </span>
            </div>
            <div className="space-y-1 p-3">
              <p className="font-heading text-lg leading-none">{platform.name}</p>
              <p className="text-[11px] text-muted-foreground">{platform.meta}</p>
              <p className="pt-2 font-mono text-[10px] text-primary">{platform.stats}</p>
              <p className="text-xs text-muted-foreground">{platform.piece}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
