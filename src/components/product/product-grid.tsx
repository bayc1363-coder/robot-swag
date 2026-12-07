"use client"

import { useState } from "react"

import { ProductCard } from "@/components/product/product-card"
import { cn } from "@/lib/utils"
import {
  collections,
  getCollection,
  matchesPlatform,
  platforms,
  products,
  sortByPlatform,
  type ProductCollection,
  type ProductPlatform,
} from "@/lib/products"

function syncUrl(collection: ProductCollection | "all", platform: ProductPlatform | "all") {
  const params = new URLSearchParams()
  if (collection !== "all") params.set("collection", collection)
  if (platform !== "all") params.set("platform", platform)
  const query = params.toString()
  window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname)
}

export function ProductGrid({
  initialPlatform = "all",
  initialCollection = "all",
}: {
  initialPlatform?: ProductPlatform | "all"
  initialCollection?: ProductCollection | "all"
}) {
  const [collection, setCollection] = useState<ProductCollection | "all">(initialCollection)
  const [platform, setPlatform] = useState<ProductPlatform | "all">(initialPlatform)

  const byPlatform = products.filter((product) => matchesPlatform(product, platform))
  const visible = sortByPlatform(
    byPlatform.filter((product) => collection === "all" || product.collection === collection)
  )
  const active = collection === "all" ? null : getCollection(collection)

  const chooseCollection = (next: ProductCollection | "all") => {
    setCollection(next)
    syncUrl(next, platform)
  }
  const choosePlatform = (next: ProductPlatform | "all") => {
    setPlatform(next)
    syncUrl(collection, next)
  }

  const tabs: { id: ProductCollection | "all"; label: string; index: string }[] = [
    { id: "all", label: "All", index: "00" },
    ...collections.map(({ id, label, index }) => ({ id, label, index })),
  ]

  return (
    <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
      <div className="border-y border-white/10">
        <div className="-mb-px flex gap-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const count =
              tab.id === "all"
                ? byPlatform.length
                : byPlatform.filter((product) => product.collection === tab.id).length
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => chooseCollection(tab.id)}
                className={cn(
                  "flex shrink-0 items-baseline gap-2 border-b py-5 text-sm transition-colors",
                  collection === tab.id
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                )}
              >
                <span className="font-mono text-[10px] text-primary/70">{tab.index}</span>
                {tab.label}
                <span className="font-mono text-[10px] text-muted-foreground">({count})</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col gap-6 py-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-h-[3.5rem] max-w-xl">
          {active ? (
            <>
              <p className="font-display text-3xl leading-tight">{active.short}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{active.blurb}</p>
            </>
          ) : (
            <>
              <p className="font-display text-3xl leading-tight">Every prototype, four collections.</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Unitree G1 and R1 first, Universal second. Every piece dresses with
                magnets, webbing, or hook-and-loop — no tools.
              </p>
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="eyebrow mr-2 text-muted-foreground">Platform</span>
          {platforms.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => choosePlatform(item.id)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-[13px] transition-colors",
                platform === item.id
                  ? "border-foreground bg-foreground text-background"
                  : "border-white/15 text-muted-foreground hover:border-white/35 hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">
          Nothing in this combination yet. Try another platform.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          {visible.map((product, index) => (
            <ProductCard key={product.slug} product={product} priority={index < 4} />
          ))}
        </div>
      )}
    </section>
  )
}
