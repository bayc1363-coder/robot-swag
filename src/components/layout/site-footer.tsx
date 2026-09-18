import Link from "next/link"

import { Logo } from "@/components/brand/logo"

const taglines = [
  "Soft layers for hard bodies.",
  "Platform-aware, public-space ready.",
  "Machine presence, with personality.",
]

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-white/8 bg-[#05060A]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Robot-worn collars, panels, gloves, harnesses, and role-ready
            layers. Fun, sharp, slightly futuristic. Not a protocol. Not a
            wallet. Just swag for machines.
          </p>
        </div>
        <div>          <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            Taglines
          </p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {taglines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            Map
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/shop" className="hover:text-primary">
                Shop
              </Link>
            </li>
            <li>
              <Link href="/drop" className="hover:text-primary">
                AI Drop
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-primary">
                Cart
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/8 px-4 py-4 text-center font-mono text-[11px] text-muted-foreground">
        Prototype storefront · cart is local · checkout does not charge
      </div>
    </footer>
  )
}
