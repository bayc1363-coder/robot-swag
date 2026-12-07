import Link from "next/link"

import { LifestyleImage } from "@/components/brand/lifestyle-image"
import { PageHeader } from "@/components/layout/page-header"
import { LIFESTYLE } from "@/lib/lifestyle"

export const metadata = {
  title: "Materials",
  description: "Materials, sensor keep-outs, and the claims Robot Swag won't make.",
}

const materials = [
  {
    name: "Softshell & technical polyester",
    why: "Abrasion against aluminium and plastic shells; wipes clean between demos; drapes on rigid geometry.",
    use: "Chest panel faces, collar wraps, vest and apron fronts.",
  },
  {
    name: "Open mesh",
    why: "Motors, batteries, and compute shed heat. Solid fabric over a vent risks thermal throttling.",
    use: "Vest back, jacket hot zones, cape vents — only where a cover is unavoidable.",
  },
  {
    name: "Webbing",
    why: "Adjustable load paths that span R1 to G1 class without sewing every size.",
    use: "Collar core, Field Sash, vest straps, badge backup strap.",
  },
  {
    name: "Stretch & accordion",
    why: "Robot joints travel far past human assumptions — the G1 knee is published at 0–165°.",
    use: "Joint Cuff Set, neck band, shoulder gussets.",
  },
  {
    name: "Soft liners",
    why: "Keeps painted shells from scuffing; friction-holds without screws or adhesive.",
    use: "Inside every collar, cuff, badge, and epaulette.",
  },
  {
    name: "Magnets",
    why: "Tool-free, self-aligning, and nothing pierces an OEM housing.",
    use: "Fleet Badge, Role Epaulettes, cape closures — kept away from connectors and ports.",
  },
  {
    name: "Buckles & tri-glides",
    why: "One closure that adjusts across neck and torso sizes on different platforms.",
    use: "Signal Collar, Event Vest, Field Sash.",
  },
  {
    name: "Hook-and-loop",
    why: "Fast to dress, forgiving on fit, and easy to break away.",
    use: "Joint cuffs, sash breakaway, patch backs.",
  },
]

const sensors = [
  {
    sensor: "3D LiDAR (MID-360)",
    where: "Head",
    rule: "360° horizontal, ~59° vertical field. No fabric, collar peak, or hood near the housing; no reflective trim near the head.",
  },
  {
    sensor: "Depth camera",
    where: "Head, front",
    rule: "Ordinary cloth isn't see-through for vision. Hard keep-out — cutouts, never cover.",
  },
  {
    sensor: "Microphone array",
    where: "Head / upper body",
    rule: "Ports aren't published as a garment map, so nothing covers visible apertures on the measured unit.",
  },
  {
    sensor: "Speaker",
    where: "Body",
    rule: "Never sealed with softshell.",
  },
  {
    sensor: "Local air cooling",
    where: "Body",
    rule: "Intakes and exhausts are marked on the unit, then left open or meshed.",
  },
  {
    sensor: "Neck-back interfaces",
    where: "Back of neck",
    rule: "Collars clear maintenance ports; magnets stay away from connectors.",
  },
]

const attachment = [
  { method: "Magnets", role: "Primary", note: "Badges, epaulettes, chest accents." },
  { method: "Side-release buckles + webbing", role: "Primary", note: "Collar, vest, sash." },
  { method: "Hook-and-loop", role: "Secondary", note: "Cuffs, seams, breakaway panels." },
  { method: "Breakaway sash", role: "Design goal", note: "Snag-safe, still looks intentional." },
]

const wontClaim = [
  "LiDAR-safe, LiDAR-transparent, or sensor-transparent",
  "Camera-transparent or navigation-neutral",
  "OEM-approved, OEM-certified, or endorsed by any robot maker",
  "PPE, hi-vis certified, flame-resistant, or any AS/NZS standard",
  "Waterproof or weather-certified",
  "Won't overheat or thermally certified",
  "Fits all humanoids or an “official fit” for any platform",
  "Antimicrobial, food-safe, or industrial protection",
]

const willSay = [
  "Designed to keep the head LiDAR window and depth camera clear on the units we measured.",
  "No fabric over marked sensor windows on the fitted unit.",
  "Reflective trim placed away from head perception sensors.",
  "Prototype fit — not OEM-certified. Re-check after any walk demo.",
]

const leftOut = [
  "Graphene or Kevlar couture fabrics",
  "Welded PVC contamination suits",
  "Hypalon, aramid, or FR industrial covers",
  "Phase-change thermal linings",
  "Conductive e-textile skins (research only)",
]

export default function MaterialsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Materials & sensors"
        title={
          <>
            Soft layers,
            <br />
            <em className="text-primary">hard rules</em>.
          </>
        }
        lede="Comfort is irrelevant to a robot. Abrasion, heat, sensor fields, joint travel, and a fast human-operated dress are what matter — so that's what our materials are chosen for."
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {materials.map((item, index) => (
            <article key={item.name} className="flex flex-col bg-[#090b10]/95 p-6 sm:p-7">
              <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
                M—0{index + 1}
              </span>
              <h2 className="mt-6 font-display text-[1.75rem] leading-[1.05]">{item.name}</h2>
              <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{item.why}</p>
              <p className="mt-auto pt-6 text-xs leading-relaxed">
                <span className="eyebrow mr-2 text-[9px] text-muted-foreground">Used in</span>
                {item.use}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/8 bg-[#07080C]/75 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-primary">Sensor keep-outs · G1-class</p>
            <h2 className="mt-5 font-display text-5xl leading-[1]">Cutouts over clever cloth.</h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Independent data on fashion fabric versus robot sensors is thin.
              So we don&apos;t bet on “transparent” textiles — we leave the
              windows open and keep every piece below the head.
            </p>
            <div className="mt-10 overflow-hidden rounded-sm border border-white/10">
              <LifestyleImage
                shot={{ src: LIFESTYLE.sash, position: "51% 22%", zoom: 1.9 }}
                alt="Close crop of a robot head with the collar and sash kept well below it"
                sizes="(max-width: 1024px) 100vw, 500px"
                className="aspect-[4/3] w-full"
              />
            </div>
          </div>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {sensors.map((item) => (
              <div key={item.sensor} className="grid gap-2 py-5 sm:grid-cols-[12rem_1fr] sm:gap-6">
                <dt>
                  <p className="text-[15px]">{item.sensor}</p>
                  <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
                    {item.where}
                  </p>
                </dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{item.rule}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <blockquote className="mx-auto max-w-4xl text-center">
          <p className="eyebrow text-primary">The heat rule</p>
          <p className="mt-8 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] text-balance">
            “If it covers a vent, it needs a hole or mesh. If unsure,{" "}
            <em className="text-primary">don&apos;t cover it</em>.”
          </p>
        </blockquote>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow text-primary">Dress & undress</p>
            <h2 className="mt-5 font-display text-5xl leading-[1]">Under a minute, no tools.</h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Robots can&apos;t dress themselves, so a fast human-operated dress
              is a first-class requirement. The accessory kit targets under 60
              seconds for one person; full garments take longer and say so.
            </p>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {attachment.map((item) => (
              <li key={item.method} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-[15px]">{item.method}</span>
                <span className="flex items-baseline gap-4 text-sm text-muted-foreground">
                  {item.note}
                  <span className="w-24 shrink-0 text-right font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
                    {item.role}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="claims" className="scroll-mt-28 border-t border-white/8 bg-[#07080C]/80 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
          <p className="eyebrow text-primary">Honest claims</p>
          <h2 className="mt-5 font-display text-5xl leading-[1] sm:text-6xl">What we won&apos;t claim.</h2>
          <div className="mt-14 grid gap-12 lg:grid-cols-3">
            <div>
              <p className="eyebrow text-[10px] text-destructive">Never, until lab-proven</p>
              <ul className="mt-5 space-y-3">
                {wontClaim.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-foreground/90">
                    <span className="mt-2 h-px w-3 shrink-0 bg-destructive" />
                    <span className="line-through decoration-white/25">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-[10px] text-primary">What we say instead</p>
              <ul className="mt-5 space-y-3">
                {willSay.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-foreground/90">
                    <span className="mt-2 h-px w-3 shrink-0 bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow text-[10px] text-muted-foreground">Deliberately left out</p>
              <ul className="mt-5 space-y-3">
                {leftOut.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 h-px w-3 shrink-0 bg-white/30" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-16 max-w-3xl border-l-2 border-primary/60 pl-5 text-sm leading-relaxed text-muted-foreground">
            Every Robot Swag piece is a demo / appearance accessory for robots.
            Not personal protective equipment. Not OEM-approved. Not certified
            for sensor pass-through, thermal performance, or industrial
            environments. Measure your unit, and remove pieces before navigation
            or safety-critical tests if unsure.{" "}
            <Link href="/fit" className="text-foreground underline underline-offset-4">
              See the Fit Archive
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}
