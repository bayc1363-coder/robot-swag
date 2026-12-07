"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, ShoppingBag } from "lucide-react"

import { Logo } from "@/components/brand/logo"
import { BotConnect } from "@/components/buyer/bot-connect"
import { useCart } from "@/components/cart/cart-provider"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/fit", label: "Fit Archive" },
  { href: "/materials", label: "Materials" },
  { href: "/fleets", label: "For Fleets" },
  { href: "/about", label: "About" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { count, setOpen } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07080C]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:h-[4.5rem]">
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-[min(100%,20rem)] border-white/10 bg-[#0c0e14]"
            >
              <SheetHeader>
                <SheetTitle>
                  <Logo size="sm" />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col px-4 pb-6">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="border-b border-white/8 px-1 py-4 font-display text-2xl"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center" aria-label="Robot Swag home">
            <Logo size="sm" className="max-[360px]:[&>span:last-child]:hidden" />
          </Link>
        </div>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-[13px] tracking-[0.06em] text-muted-foreground transition-colors hover:text-foreground",
                  active &&
                    "text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-primary"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <BotConnect compact />
          </div>
          <Button
            variant="outline"
            className="relative h-9 gap-2 rounded-full border-white/15 bg-transparent px-3.5"
            onClick={() => setOpen(true)}
            aria-label={`Cart, ${count} items`}
          >
            <ShoppingBag className="size-4" />
            <span className="font-mono text-xs">{count}</span>
            {count > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-primary" />
            ) : null}
          </Button>
        </div>
      </div>
    </header>
  )
}
