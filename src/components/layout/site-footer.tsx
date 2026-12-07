import Link from "next/link"

import { Logo } from "@/components/brand/logo"
import { collections } from "@/lib/products"

const explore = [
  { href: "/shop", label: "Shop all" },
  { href: "/fit", label: "Fit Archive" },
  { href: "/materials", label: "Materials" },
  { href: "/fleets", label: "For Fleets" },
  { href: "/drop", label: "Drop compiler (mock)" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" },
]

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/8 bg-[#05060A]/95">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-5">
            <Logo />
            <p className="max-w-sm font-display text-3xl leading-tight text-foreground/90">
              Dress kits, not costumes.
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Modular, sensor-aware accessories worn by humanoid robots. Own
              label only — no OEM logos, no OEM approval, nothing here is PPE.
            </p>
          </div>
          <div>
            <p className="eyebrow text-primary">Collections</p>
            <ul className="mt-5 space-y-3 text-sm">
              {collections.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/shop?collection=${item.id}`}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span className="mr-2 font-mono text-[10px] text-primary/70">{item.index}</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-primary">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-sm font-medium text-foreground">
            Mock storefront — not for sale. Prototype concepts.
          </p>
          <p className="font-mono text-[10px] tracking-[0.14em] text-muted-foreground uppercase">
            Cart is local · checkout never charges · no wallet, no payments
          </p>
        </div>
      </div>
    </footer>
  )
}
