import Link from "next/link"

export const PRINCIPLES = [
  {
    title: "Sensor keep-outs",
    body: "Designed to keep the head MID-360 LiDAR and depth-camera windows clear. Mics and speakers stay uncovered, and reflective trim never sits near the head.",
  },
  {
    title: "Heat & vents",
    body: "Mesh at hot zones and open panels over local air cooling. If a piece would cover a vent, it gets a hole or mesh — or it doesn't go there.",
  },
  {
    title: "Joint range of motion",
    body: "Accordion and stretch sections at knees, hips, and elbows. Nothing binds, nothing cinches across the waist yaw.",
  },
  {
    title: "Quick-dress magnets & webbing",
    body: "Under 60 seconds, one operator, no tools. Magnets, side-release buckles, and hook-and-loop — nothing pierces or sticks to the shell.",
  },
  {
    title: "Honest claims",
    body: "Demo pieces. Not PPE, not OEM-approved, not sensor-certified. We say what we haven't tested, and we tell you to measure your unit.",
  },
] as const

export function MachinePrinciples() {
  return (
    <section className="border-y border-white/8 bg-[#07080C]/70 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow text-primary">Designed around the machine</p>
            <h2 className="mt-5 font-display text-5xl leading-[1] sm:text-6xl">
              Fashion that respects
              <br />
              <em>the chassis</em>.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">
            Comfort and skin feel don&apos;t matter to a robot. Sensors, heat,
            joint travel, and a fast human-operated dress do. Five rules shape
            every piece.{" "}
            <Link href="/materials" className="text-foreground underline underline-offset-4">
              Read the materials notes
            </Link>
          </p>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-5">
          {PRINCIPLES.map((item, index) => (
            <li key={item.title} className="flex flex-col bg-[#090b10] p-6 sm:p-7">
              <span className="font-display text-5xl text-primary">0{index + 1}</span>
              <h3 className="mt-8 text-base font-medium tracking-tight">{item.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
