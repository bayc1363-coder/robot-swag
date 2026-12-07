import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { BotConnect } from "@/components/buyer/bot-connect"
import { CollectionsStrip } from "@/components/brand/collections-strip"
import { LifestyleImage } from "@/components/brand/lifestyle-image"
import { MachinePrinciples } from "@/components/brand/machine-principles"
import { PlatformGrid } from "@/components/brand/platform-grid"
import { ProductCard } from "@/components/product/product-card"
import { Button } from "@/components/ui/button"
import { LIFESTYLE } from "@/lib/lifestyle"
import { formatPrice, getProduct, products, sortByPlatform } from "@/lib/products"

const marquee = [
  "Dress kits, not costumes",
  "Under 60 seconds",
  "Sensor keep-outs",
  "Mesh at hot zones",
  "Accordion joints",
  "Own label only",
  "Not PPE",
  "Mock storefront",
]

const dressSteps = [
  { time: "0:00", label: "Fleet Badge", how: "Magnet to the chest plate" },
  { time: "0:10", label: "Role Epaulettes", how: "Magnet to each shoulder shell" },
  { time: "0:25", label: "Joint Cuffs ×4", how: "Hook-and-loop at knees and elbows" },
  { time: "0:55", label: "Dressed", how: "Walk check, then into the lobby" },
]

const kit = getProduct("starter-dress-kit-g1")!
const featured = sortByPlatform(products.filter((product) => product.slug !== kit.slug)).slice(0, 8)

export default function HomePage() {
  return (
    <div>
      <section className="relative">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 pt-16 pb-20 sm:px-8 sm:pt-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20 lg:pb-28">
          <div>
            <p className="eyebrow text-primary">Robot Swag · Winter 26 prototypes</p>
            <h1 className="mt-8 font-display text-[clamp(3.6rem,8.5vw,7.75rem)] leading-[0.9] text-balance drop-shadow-[0_2px_30px_rgba(0,0,0,0.6)]">
              Dress kits
              <br />
              for <em className="text-primary">humanoids</em>.
            </h1>
            <p className="mt-8 max-w-md text-xl leading-snug text-foreground/90">
              Made for the bots already in your lobby.
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Accessories-first and modular. Sensor-aware by design. Dressed in
              under 60 seconds with magnets and webbing — built around the
              Unitree G1 and R1 people actually own.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                nativeButton={false}
                className="h-12 rounded-full px-7 text-[13px] tracking-[0.12em] uppercase"
                render={<Link href="/shop" />}
              >
                Shop dress kits
              </Button>
              <BotConnect />
            </div>
            <p className="mt-5 max-w-md text-xs leading-relaxed text-muted-foreground">
              Humans buy for their bots today. Bot accounts come later — no
              wallet, no crypto, no payment in this mock.
            </p>

            <dl className="mt-14 grid max-w-lg grid-cols-3 border-t border-white/12 pt-6">
              {[
                ["< 60 s", "Dress time target"],
                ["0", "Tools required"],
                ["G1 · R1", "Patterned first"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="font-display text-3xl">{value}</dt>
                  <dd className="mt-1 text-[11px] text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <figure className="relative overflow-hidden rounded-sm border border-white/12 shadow-2xl shadow-black/50">
              <LifestyleImage
                shot={{ src: LIFESTYLE.g1, position: "56% 45%", zoom: 1.05 }}
                alt="G1-class robot crossing a wet street at night in a Robot Swag look"
                sizes="(max-width: 1024px) 100vw, 560px"
                priority
                hoverZoom={false}
                className="aspect-[4/5] w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/30" />
              <figcaption className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
                <span className="font-mono text-[10px] tracking-[0.18em] text-white/80 uppercase">
                  Look 01 · Night crosswalk
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">
                  G1-class
                </span>
              </figcaption>
            </figure>
            <figure className="absolute -bottom-10 -left-10 hidden w-44 overflow-hidden rounded-sm border border-white/15 shadow-2xl shadow-black/60 lg:block xl:w-52">
              <LifestyleImage
                shot={{ src: LIFESTYLE.r1, position: "60% 35%", zoom: 1.2 }}
                alt="R1-class robot as a lobby concierge"
                sizes="208px"
                hoverZoom={false}
                className="aspect-[3/4] w-full"
              />
              <figcaption className="absolute bottom-2 left-3 font-mono text-[9px] tracking-[0.16em] text-white/85 uppercase">
                Look 02 · Lobby
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-white/10 bg-[#07080C]/80 backdrop-blur-sm">
        <p className="animate-marquee py-4 font-display text-xl whitespace-nowrap text-foreground/85 italic">
          {Array.from({ length: 2 }).map((_, copy) => (
            <span key={copy}>
              {marquee.map((item) => (
                <span key={`${copy}-${item}`} className="mx-6">
                  {item}
                  <span className="ml-12 text-primary not-italic">✦</span>
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>

      <CollectionsStrip />

      <section className="border-y border-white/8 bg-[#07080C]/70 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Link href={`/product/${kit.slug}`} className="group relative block overflow-hidden rounded-sm border border-white/10">
            <LifestyleImage
              shot={{ src: LIFESTYLE.g1, position: "57% 30%", zoom: 1.5 }}
              alt="Starter Dress Kit styled on a G1-class robot"
              sizes="(max-width: 1024px) 100vw, 600px"
              className="aspect-[5/6] w-full"
            />
            <span className="absolute top-4 left-4 rounded-full bg-primary px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-primary-foreground uppercase">
              New · Prototype
            </span>
          </Link>
          <div>
            <p className="eyebrow text-primary">The hero kit · {kit.sku}</p>
            <h2 className="mt-5 font-display text-5xl leading-[1] sm:text-6xl">
              The Starter Dress Kit.
            </h2>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              {kit.description}
            </p>
            <ol className="mt-10 border-t border-white/10">
              {dressSteps.map((step) => (
                <li
                  key={step.time}
                  className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 border-b border-white/10 py-4"
                >
                  <span className="font-mono text-sm text-primary">{step.time}</span>
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="text-[15px]">{step.label}</span>
                    <span className="text-[13px] text-muted-foreground">{step.how}</span>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Button
                nativeButton={false}
                className="h-12 rounded-full px-7 text-[13px] tracking-[0.12em] uppercase"
                render={<Link href={`/product/${kit.slug}`} />}
              >
                View the kit — {formatPrice(kit.price)}
              </Button>
              <span className="text-xs text-muted-foreground">
                Target time for one operator; timed on measured units only.
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow text-primary">The prototypes</p>
            <h2 className="mt-5 font-display text-5xl leading-[1] sm:text-6xl">
              Pieces, not costumes.
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            Shop the full line <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <MachinePrinciples />

      <PlatformGrid />

      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="relative overflow-hidden rounded-sm border border-white/10">
          <LifestyleImage
            shot={{ src: LIFESTYLE.r1, position: "50% 40%" }}
            alt="Robot concierge in a hotel lobby"
            sizes="100vw"
            hoverZoom={false}
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07080C] via-[#07080C]/85 to-[#07080C]/20" />
          <div className="relative max-w-xl px-8 py-20 sm:px-14 sm:py-24">
            <p className="eyebrow text-primary">For fleets</p>
            <h2 className="mt-5 font-display text-5xl leading-[1] sm:text-6xl">
              Twelve bots.
              <br />
              One uniform.
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
              Colourway programs for brands, numbered sets for fleets, and role
              colours your visitors learn in a glance. Request a fitting and
              we&apos;ll plan the kit around your units.
            </p>
            <Button
              nativeButton={false}
              variant="outline"
              className="mt-10 h-12 rounded-full border-white/25 bg-transparent px-7 text-[13px] tracking-[0.12em] uppercase"
              render={<Link href="/fleets" />}
            >
              Explore fleet programs
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
