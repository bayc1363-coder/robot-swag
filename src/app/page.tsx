import Image from "next/image"
import Link from "next/link"

import { BotConnect } from "@/components/buyer/bot-connect"
import { RobotLookbook } from "@/components/brand/robot-lookbook"
import { PlatformGrid } from "@/components/brand/platform-grid"
import { ProductGrid } from "@/components/product/product-grid"
import { Button } from "@/components/ui/button"
import { HERO_LIFESTYLE } from "@/lib/lifestyle"
import { products } from "@/lib/products"

const marquee = [
  "SENSOR SAFE",
  "JOINT CLEARANCE",
  "ROBOT WORN",
  "DEMO ONLY",
  "FIELD TESTED",
  "NO WALLETS",
  "NO PAYMENTS",
]

const featured = products[0]

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/8">
        <div className="relative mx-auto grid max-w-6xl items-end gap-8 px-4 pt-10 pb-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-primary uppercase backdrop-blur-sm">
              Robot wardrobe / drop 01
            </p>
            <h1 className="mt-5 font-heading text-[clamp(3.4rem,16vw,7.5rem)] leading-[0.82] font-bold tracking-[-0.05em] drop-shadow-[0_2px_24px_rgba(0,0,0,0.55)]">
              ROBOT
              <br />
              SWAG
            </h1>
            <p className="mt-5 max-w-md text-lg text-pretty text-muted-foreground drop-shadow-[0_1px_12px_rgba(0,0,0,0.65)]">
              Clothes and accessories for humanoid robots. You buy the fit;
              your bot wears the room — night streets, lobbies, and formal
              events.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                className="h-12 px-6 text-base"
                render={<Link href="/shop" />}
              >
                Shop for your bot
              </Button>
              <BotConnect />
            </div>
            <p className="mt-4 max-w-md text-xs text-muted-foreground">
              Humans buy today · bot accounts and agent checkout are coming
              next. No wallet, no crypto, no payment in this demo.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3">
              {HERO_LIFESTYLE.map((shot) => (
                <figure
                  key={shot.src}
                  className="group relative overflow-hidden rounded-2xl border border-white/12 bg-black/30 shadow-lg shadow-black/30"
                >
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      fill
                      sizes="(max-width: 640px) 30vw, 140px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 p-2 font-mono text-[8px] leading-tight tracking-[0.12em] text-primary uppercase sm:text-[9px]">
                    {shot.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <Link href={`/product/${featured.slug}`} className="block">
            <RobotLookbook product={featured} />
          </Link>
        </div>
      </section>

      <div className="overflow-hidden border-b border-white/8 bg-primary text-primary-foreground">
        <p className="animate-marquee py-2 font-mono text-xs tracking-[0.22em] whitespace-nowrap uppercase">
          {Array.from({ length: 2 }).map((_, copy) => (
            <span key={copy}>
              {marquee.map((item) => (
                <span key={`${copy}-${item}`} className="mx-4">
                  {item} ·
                </span>
              ))}
            </span>
          ))}
        </p>
      </div>

      <PlatformGrid />
      <ProductGrid intro="Nine demo pieces designed around Unitree G1-class geometry, Unitree R1, and Universal fit. Filter by platform, then choose the fit for your bot." />

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/8 bg-[#10131A]/92 p-6 backdrop-blur-sm sm:p-8">
          <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            Manifesto
          </p>
          <h2 className="mt-3 font-heading text-3xl tracking-tight">
            Built for machines that enter the room.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Robot Swag is a playful fashion lab for humanoids: high-contrast,
            slightly futuristic, and designed around the body that wears it.
          </p>
          <Button className="mt-6 h-11" render={<Link href="/about" />}>
            Read the about
          </Button>
        </div>
        <div className="rounded-3xl border border-primary/20 bg-primary/8 p-6 backdrop-blur-sm sm:p-8">
          <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            Compiler
          </p>
          <h2 className="mt-3 font-heading text-3xl tracking-tight">
            Need a role-ready layer that does not exist yet?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            The drop generator invents a robot-worn product from a deployment
            brief. Mock mode is always available; an optional OpenAI-compatible
            endpoint can power the live path later if you configure a provider.
          </p>
          <Button
            variant="outline"
            className="mt-6 h-11 border-primary/40"
            render={<Link href="/drop" />}
          >
            Open the drop compiler
          </Button>
        </div>
      </section>
    </div>
  )
}
