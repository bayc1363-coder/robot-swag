import Image from "next/image"

import { LogoMark } from "@/components/brand/logo"
import { HERO_LIFESTYLE } from "@/lib/lifestyle"

export const metadata = {
  title: "About",
}

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-16">
      <LogoMark className="size-14" />
      <p className="mt-6 font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
        Robot Swag · lab storefront
      </p>
      <h1 className="mt-3 font-heading text-4xl leading-[0.95] tracking-tight sm:text-5xl">
        Fashion for machines entering human spaces.
      </h1>
      <div className="mt-8 space-y-5 text-[0.95rem] leading-relaxed text-muted-foreground">
        <p>
          Robot Swag is a playful demo shop for clothing, accessories, and
          gear designed to be worn or used by humanoid robots — collars,
          gloves, chest panels, harnesses, headpieces, foot covers, jackets,
          and hospitality layers.
        </p>
        <p>
          A robot entering a hotel, office, retail floor, or event is not just
          hardware in motion. Its silhouette, role markers, and visual
          presence shape how people read the room. Every piece here is a
          platform-aware concept with sensor clearance and articulation in
          mind.
        </p>
        <p>
          This lab storefront is inspired by the emerging robot-clothing
          category and the work of houses such as Maison Roboto. Robot Swag is
          not Maison Roboto, does not claim to be affiliated, and is not
          presenting these mock SKUs as production-certified equipment.
        </p>
        <p>
          Prices are demo AUD vibes, not quotes. The cart is local and the
          checkout button never charges. No wallet, no token, no trading
          surface — just a sharper way to imagine machines entering the room.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-3 gap-2">
        {HERO_LIFESTYLE.map((shot) => (
          <figure
            key={shot.src}
            className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10"
          >
            <Image
              src={shot.src}
              alt={shot.caption}
              fill
              sizes="200px"
              className="object-cover"
            />
          </figure>
        ))}
      </div>

      <section className="mt-10 rounded-3xl border border-white/8 bg-[#10131A]/92 p-5 backdrop-blur-sm">
        <h2 className="font-heading text-xl">Brand direction</h2>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>01 · Soft layers for hard bodies.</li>
          <li>02 · Platform-aware, public-space ready.</li>
          <li>03 · Machine presence, with a little personality.</li>
        </ul>
      </section>

      <section className="mt-4 rounded-3xl border border-primary/20 bg-primary/5 p-5 backdrop-blur-sm">
        <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">
          Engineering brief
        </p>
        <h2 className="mt-2 font-heading text-xl">
          Fashion that respects the machine.
        </h2>
        <ul className="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
          <li><strong className="text-foreground">Sensors.</strong> Deliberate windows keep cameras, LIDAR, and IR zones open.</li>
          <li><strong className="text-foreground">Heat.</strong> Vent and mesh routing are design targets around drives and batteries.</li>
          <li><strong className="text-foreground">Joints.</strong> Open or high-stretch zones aim to preserve full range of motion.</li>
          <li><strong className="text-foreground">Durability.</strong> Abrasion and water-resistant fabrics are targets, not tested claims.</li>
          <li><strong className="text-foreground">Dressability.</strong> Snaps, zips, magnets, and detachable layers target sub-60-second dressing.</li>
          <li><strong className="text-foreground">Honesty.</strong> Every piece is a prototype concept, not OEM-certified equipment.</li>
        </ul>
      </section>
    </article>
  )
}
