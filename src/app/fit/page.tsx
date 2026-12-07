import Image from "next/image"
import Link from "next/link"

import { PageHeader } from "@/components/layout/page-header"
import { LIFESTYLE } from "@/lib/lifestyle"
import { ARCHIVE, ZONES } from "@/lib/sizing"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "Fit Archive",
  description: "To-scale humanoid lineup and public-spec sizing for Robot Swag prototypes.",
}

const SCALE_MAX = 200

const method = [
  "Photo and tape the specific unit — neck, chest, shoulder, hand, foot, sensor keep-outs.",
  "Mark the head LiDAR, depth camera, mics, speaker, cooling, and neck-back ports.",
  "Move zone rows from TBD to measured, and only then publish adjustment ranges.",
  "Walk two minutes clothed vs bare; note any scrape, bind, or thermal warning.",
]

export default function FitPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Fit Archive · Care & Fit"
        title={
          <>
            Every platform, <em className="text-primary">to scale</em>.
          </>
        }
        lede="Patterns start from public OEM envelopes, then get refined on units we can tape. Unitree G1 and R1 are our pattern targets; every other platform sits here for reference and universal straps."
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <figure>
          <div className="relative overflow-hidden rounded-sm border border-white/10 bg-black">
            <Image
              src={LIFESTYLE.lineup}
              alt="To-scale lineup of eight humanoid robot silhouettes from 123 cm to 190 cm, each wearing a small Robot Swag badge"
              width={1280}
              height={720}
              priority
              sizes="(max-width: 1280px) 100vw, 1216px"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-4 flex flex-col gap-1 text-xs text-muted-foreground sm:flex-row sm:justify-between">
            <span className="text-foreground/85">Generated illustration, silhouettes approximate.</span>
            <span>Heights from public OEM / presented specs. Own label only — no OEM logos.</span>
          </figcaption>
        </figure>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow text-primary">Standing height</p>
            <h2 className="mt-5 font-display text-5xl leading-[1]">Short to tall.</h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Bars are drawn to the same 0–200 cm scale. Only Unitree publishes
              stand width in this set; everything else is silhouette TBD.
            </p>
          </div>
          <ol className="space-y-3">
            {ARCHIVE.map((platform) => (
              <li key={platform.name} className="grid grid-cols-[10rem_1fr_4.5rem] items-center gap-4 text-sm sm:grid-cols-[14rem_1fr_4.5rem]">
                <span
                  className={cn(
                    "truncate",
                    platform.status === "Archive only" ? "text-muted-foreground" : "text-foreground"
                  )}
                >
                  {platform.name}
                </span>
                <span className="h-2 rounded-full bg-white/6">
                  <span
                    className={cn(
                      "block h-full rounded-full",
                      platform.status === "Archive only" ? "bg-white/30" : "bg-primary"
                    )}
                    style={{ width: `${(platform.heightCm / SCALE_MAX) * 100}%` }}
                  />
                </span>
                <span className="text-right font-mono text-xs">{platform.height}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-white/8 bg-[#07080C]/75 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <p className="eyebrow text-primary">Public specs</p>
          <h2 className="mt-5 font-display text-5xl leading-[1]">The sizing table.</h2>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[56rem] text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
                  <th className="py-3 pr-6 font-normal">Platform</th>
                  <th className="py-3 pr-6 font-normal">Height</th>
                  <th className="py-3 pr-6 font-normal">Weight</th>
                  <th className="py-3 pr-6 font-normal">Envelope (H × W × D)</th>
                  <th className="py-3 pr-6 font-normal">Source</th>
                  <th className="py-3 font-normal">Robot Swag status</th>
                </tr>
              </thead>
              <tbody>
                {ARCHIVE.map((platform) => (
                  <tr key={platform.name} className="border-b border-white/8 align-top">
                    <td className="py-4 pr-6">
                      <span className="text-foreground">{platform.name}</span>
                      {platform.note ? (
                        <span className="mt-1 block text-xs text-muted-foreground">{platform.note}</span>
                      ) : null}
                    </td>
                    <td className="py-4 pr-6 font-mono text-xs whitespace-nowrap">{platform.height}</td>
                    <td className="py-4 pr-6 font-mono text-xs">{platform.mass}</td>
                    <td className="py-4 pr-6 font-mono text-xs">{platform.envelope}</td>
                    <td className="py-4 pr-6 text-xs text-muted-foreground">{platform.source}</td>
                    <td className="py-4">
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase",
                          platform.status === "Archive only"
                            ? "border-white/15 text-muted-foreground"
                            : "border-primary/50 text-primary"
                        )}
                      >
                        {platform.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-muted-foreground">
            Public numbers only, cited from OEM pages or presentation figures
            (fetched 17 Sep 2026). Not OEM-certified fit maps, not an “official
            fit” for any platform. Archive-only platforms get universal straps,
            never a platform-specific claim.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-primary">Garment zones</p>
            <h2 className="mt-5 font-display text-5xl leading-[1]">TBD until measured.</h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
            OEMs don&apos;t publish neck or knee girths. Every zone stays TBD
            until we tape a real unit — we&apos;d rather show a blank than invent
            a number.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {ZONES.map((group) => (
            <div key={group.platform} className="panel rounded-sm border border-white/10 p-6">
              <p className="font-display text-2xl">{group.platform}</p>
              <ul className="mt-5 divide-y divide-white/8">
                {group.zones.map((zone) => (
                  <li key={zone.zone} className="py-3">
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span>{zone.zone}</span>
                      <span className="shrink-0 font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
                        TBD
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{zone.pieces}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="grid gap-10 border-t border-white/10 pt-16 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="eyebrow text-primary">Method</p>
            <h2 className="mt-5 font-display text-4xl leading-[1]">How a TBD becomes a number.</h2>
          </div>
          <div>
            <ol className="grid gap-6 sm:grid-cols-2">
              {method.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="w-10 shrink-0 font-display text-3xl text-primary">0{index + 1}</span>
                  <p className="pt-1.5 text-sm leading-relaxed text-muted-foreground">{step}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 text-sm text-muted-foreground">
              Running a fleet?{" "}
              <Link href="/fleets#fitting" className="text-foreground underline underline-offset-4">
                Request a fitting
              </Link>{" "}
              and we&apos;ll plan the measurement session.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
