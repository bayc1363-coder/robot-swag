"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, ShoppingBag, Sparkles } from "lucide-react"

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
  { href: "/drop", label: "AI Drop" },
  { href: "/about", label: "About" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const { count, setOpen } = useCart()

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#07080C]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-[min(100%,18rem)] border-white/10 bg-[#0c0e14]"
            >
              <SheetHeader>
                <SheetTitle>
                  <Logo size="sm" />
                </SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4 pb-6">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-xl px-3 py-3 text-base font-medium hover:bg-white/5"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center">
            <Logo size="sm" className="max-[360px]:[&>span:last-child]:hidden" />
          </Link>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground",
                pathname === item.href && "bg-white/6 text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden sm:block">
            <BotConnect compact />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="hidden sm:inline-flex"
            render={<Link href="/drop" aria-label="AI drop generator" />}
          >
            <Sparkles className="size-4" />
          </Button>
          <Button
            variant="outline"
            className="relative h-10 gap-2 rounded-full border-white/12 px-3"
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
