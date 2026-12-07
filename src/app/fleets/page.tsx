import Link from "next/link"

import { LifestyleImage } from "@/components/brand/lifestyle-image"
import { FittingForm } from "@/components/fleets/fitting-form"
import { PageHeader } from "@/components/layout/page-header"
import { LIFESTYLE } from "@/lib/lifestyle"

export const metadata = {
  title: "For Fleets",
  description: "Colourway programs, numbered sets, and fittings for robot fleets. Mock storefront.",
}

const colourways = [
  { name: "Void / Signal", note: "The house colourway", swatches: ["#07080C", "#1E2A2E", "#C8F542"] },
  { name: "Steel / Arc", note: "Labs and showrooms", swatches: ["#2A313B", "#9AA0B0", "#5CE8FF"] },
  { name: "Canvas / Ember", note: "Hospitality warmth", swatches: ["#BDA47C", "#2A1A12", "#FF6A3D"] },
  { name: "Your brand", note: "Matched to your palette", swatches: ["#F3F0E7", "#181C26", "#F5C518"] },
]

const roles = [
  { role: "Guide", colour: "#C8F542", note: "Wayfinding and greetings" },
  { role: "Tech", colour: "#5CE8FF", note: "Demo and support units" },
  { role: "Host", colour: "#FF6A3D", note: "Front-of-house service" },
  { role: "VIP", colour: "#F3F0E7", note: "Events and escorts" },
]

const steps = [
  { title: "Request a fitting", body: "Tell us the platform, fleet size, and the look." },
  { title: "Tape session", body: "We measure your units and mark every sensor and vent." },
  { title: "Prototype kit", body: "One dressed unit to walk, test, and photograph." },
  { title: "Roll out", body: "Numbered sets in your colourway, with spares." },
]

export default function FleetsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="For fleets"
        title={
          <>
            Twelve bots.
            <br />
            <em className="text-primary">One uniform.</em>
          </>
        }
        lede="Identical units read as hardware. Dressed units read as staff. Fleet programs combine a colourway, numbered pieces, and role colours so visitors know who to ask."
        aside={
          <Link
            href="#fitting"
            className="inline-flex text-sm text-foreground underline underline-offset-4"
          >
            Request a fitting
          </Link>
        }
      />

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <p className="eyebrow text-primary">Colourway programs</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {colourways.map((item) => (
            <div key={item.name} className="group">
              <div className="flex aspect-[4/5] overflow-hidden rounded-sm border border-white/10">
                {item.swatches.map((swatch, index) => (
                  <span
                    key={swatch}
                    className="h-full transition-[flex] duration-500"
                    style={{ background: swatch, flex: index === 0 ? 3 : index === 1 ? 1.5 : 0.6 }}
                  />
                ))}
              </div>
              <p className="mt-4 font-display text-2xl">{item.name}</p>
              <p className="text-[13px] text-muted-foreground">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/8 bg-[#07080C]/75 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="eyebrow text-primary">Numbered sets</p>
            <h2 className="mt-5 font-display text-5xl leading-[1]">01 through 12.</h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted-foreground">
              Fleet Badges and chest panels come in numbered runs so operators
              and visitors can tell units apart — and so a swapped-out bot
              keeps its identity.
            </p>
            <div className="mt-10 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {Array.from({ length: 12 }, (_, index) => (
                <div
                  key={index}
                  className="flex aspect-square items-center justify-center rounded-sm border border-white/12 bg-[#10131A] font-mono text-lg text-primary"
                >
                  {String(index + 1).padStart(2, "0")}
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow text-primary">Role colours</p>
            <h2 className="mt-5 font-display text-5xl leading-[1]">Learned in a glance.</h2>
            <ul className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {roles.map((item) => (
                <li key={item.role} className="flex items-center gap-5 py-5">
                  <span className="h-3 w-12 rounded-full" style={{ background: item.colour }} />
                  <span className="w-16 text-[15px]">{item.role}</span>
                  <span className="text-sm text-muted-foreground">{item.note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs text-muted-foreground">
              Shown on the{" "}
              <Link href="/product/role-epaulette-pair" className="text-foreground underline underline-offset-4">
                Role Epaulette Pair
              </Link>{" "}
              — matte, shoulder-mounted, clear of head sensors.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <p className="eyebrow text-primary">How a program works</p>
        <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-white/15 pt-6">
              <span className="font-display text-4xl text-primary">0{index + 1}</span>
              <p className="mt-4 text-base">{step.title}</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="fitting" className="scroll-mt-28 mx-auto max-w-7xl px-5 pb-28 sm:px-8">
        <div className="grid overflow-hidden rounded-sm border border-white/10 lg:grid-cols-[0.8fr_1.2fr]">
          <LifestyleImage
            shot={{ src: LIFESTYLE.r1, position: "60% 35%", zoom: 1.15 }}
            alt="Robot concierge in a lobby, dressed in a front-of-house look"
            sizes="(max-width: 1024px) 100vw, 500px"
            hoverZoom={false}
            className="min-h-72 lg:min-h-full"
          />
          <div className="panel p-8 sm:p-12">
            <p className="eyebrow text-primary">Request a fitting</p>
            <h2 className="mt-5 font-display text-4xl leading-[1] sm:text-5xl">Plan your fleet&apos;s kit.</h2>
            <p className="mt-4 mb-10 max-w-md text-sm leading-relaxed text-muted-foreground">
              This is a mock storefront: the form shows a confirmation and
              nothing else. No backend, no email, no storage.
            </p>
            <FittingForm />
          </div>
        </div>
      </section>
    </div>
  )
}
