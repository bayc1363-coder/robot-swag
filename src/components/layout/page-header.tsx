import type { ReactNode } from "react"

export function PageHeader({
  eyebrow,
  title,
  lede,
  aside,
}: {
  eyebrow: string
  title: ReactNode
  lede?: ReactNode
  aside?: ReactNode
}) {
  return (
    <header className="mx-auto max-w-7xl px-5 pt-16 pb-12 sm:px-8 sm:pt-24 sm:pb-16">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="eyebrow text-primary">{eyebrow}</p>
          <h1 className="mt-6 font-display text-[clamp(3rem,7vw,6.25rem)] leading-[0.95] text-balance">
            {title}
          </h1>
        </div>
        {lede || aside ? (
          <div className="space-y-6 lg:pb-3">
            {lede ? (
              <p className="max-w-md text-[15px] leading-relaxed text-muted-foreground">{lede}</p>
            ) : null}
            {aside}
          </div>
        ) : null}
      </div>
    </header>
  )
}
