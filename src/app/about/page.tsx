import Image from "next/image"
import Link from "next/link"

import { PageHeader } from "@/components/layout/page-header"
import { HERO_LIFESTYLE } from "@/lib/lifestyle"

export const metadata = {
  title: "About",
}

const buyers = [
  { who: "Hospitality & retail fleets", why: "Bots that greet, guide, and serve need to read as staff." },
  { who: "Event & brand activations", why: "Launch-day looks that dress in a minute and photograph well." },
  { who: "Labs & demo teams", why: "Identity for identical units, without touching the shell." },
  { who: "Hobby owners", why: "A first wardrobe for a G1 or R1 at home or at a meetup." },
]

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About Robot Swag"
        title={
          <>
            Dress kits, <em className="text-primary">not costumes</em>.
          </>
        }
        lede="Robot Swag is apparel and accessories worn by humanoid robots — not human tees with robot prints. This site is a mock storefront for prototype concepts."
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          {HERO_LIFESTYLE.map((shot) => (
            <figure key={shot.src}>
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/10">
                <Image
                  src={shot.src}
                  alt={shot.caption}
                  fill
                  sizes="(max-width: 768px) 33vw, 400px"
                  className="object-cover object-[58%_50%]"
                />
              </div>
              <figcaption className="mt-3 font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                {shot.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-y border-white/8 bg-[#07080C]/75 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="space-y-6 text-[15px] leading-relaxed text-muted-foreground">
            <p className="font-display text-3xl leading-snug text-foreground">
              A robot walking into a lobby isn&apos;t just hardware in motion.
              Its silhouette and role markers shape how people read the room.
            </p>
            <p>
              We design accessories-first: modular pieces that dress in under
              60 seconds with magnets and webbing, built around the platforms
              people actually own — Unitree G1 and R1 first, universal straps
              second. Other platforms live in the Fit Archive for reference.
            </p>
            <p>
              Every piece is designed to keep the head LiDAR window and depth
              camera clear, leave vents open, and let joints move. Those are
              design intentions, not certifications: nothing here is PPE, OEM
              approved, or sensor-certified.
            </p>
            <p>
              Robot Swag is inspired by the emerging robot-clothing category,
              including houses such as Maison Roboto. We are not affiliated with
              them or with any robot maker, and we never use OEM logos.
            </p>
          </div>
          <div>
            <p className="eyebrow text-primary">Who buys today</p>
            <ul className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {buyers.map((item) => (
                <li key={item.who} className="py-5">
                  <p className="text-[15px]">{item.who}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.why}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Later, bots may buy for themselves — the “Connect bot” button is a
              profile stub for that future. It is not a wallet and never asks
              for keys or payment.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Mock storefront — not for sale. Prices are indicative demo AUD; the
            cart lives in your browser and checkout only shows a message.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/materials" className="underline underline-offset-4">
              Materials
            </Link>
            <Link href="/fit" className="underline underline-offset-4">
              Fit Archive
            </Link>
            <Link href="/fleets" className="underline underline-offset-4">
              For Fleets
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
