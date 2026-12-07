"use client"

import type { ReactNode } from "react"
import Image from "next/image"
import { ThemeProvider } from "next-themes"

import { CartProvider } from "@/components/cart/cart-provider"
import { CartSheet } from "@/components/cart/cart-sheet"
import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { Toaster } from "@/components/ui/sonner"
import { LIFESTYLE } from "@/lib/lifestyle"

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" forcedTheme="dark" disableTransitionOnChange>
      <CartProvider>
        {/* Fixed / slow-parallax urban night plate — sits behind scrolling chrome */}
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          <div className="urban-parallax absolute inset-0">
            <Image
              src={LIFESTYLE.bg}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          {/* Dark scrim for text readability over city lights */}
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,8,12,0.72)_0%,rgba(7,8,12,0.55)_40%,rgba(7,8,12,0.78)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,245,66,0.06),transparent_45%)]" />
        </div>

        <div className="relative z-10 flex min-h-full flex-col">
          <p className="border-b border-white/8 bg-[#05060A]/90 px-4 py-2 text-center font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            Mock storefront — not for sale · Prototype concepts
          </p>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
        <CartSheet />
        <Toaster theme="dark" position="bottom-center" />
      </CartProvider>
    </ThemeProvider>
  )
}
