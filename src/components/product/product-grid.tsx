"use client"

import { useState } from "react"

import { ProductCard } from "@/components/product/product-card"
import {
  categories,
  platforms,
  products,
  type ProductCategory,
  type ProductPlatform,
} from "@/lib/products"

export function ProductGrid({
  heading = "The chassis",
  intro,
  initialPlatform = "all",
}: {
  heading?: string
  intro?: string
  initialPlatform?: ProductPlatform | "all"
}) {
  const [category, setCategory] = useState<ProductCategory | "all">("all")
  const [platform, setPlatform] = useState<ProductPlatform | "all">(initialPlatform)
  const visible = products.filter(
    (product) =>
      (category === "all" || product.category === category) &&
      (platform === "all" || product.platform === platform)
  )

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-heading text-3xl tracking-tight">{heading}</h2>
          {intro ? (
            <p className="mt-2 max-w-lg text-sm text-muted-foreground">{intro}</p>
          ) : null}
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          {visible.length} SKU{visible.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="mt-5">
        <p className="mb-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
          Line
        </p>
        <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategory(item.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-sm ${
              category === item.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-white/12 text-muted-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
        </div>
      </div>
      <div className="mt-3">
        <p className="mb-2 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
          Platform
        </p>
        <div className="flex gap-2 overflow-x-auto pb-2">
        {platforms.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPlatform(item.id)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-sm ${
              platform === item.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-white/12 text-muted-foreground"
            }`}
          >
            {item.label}
          </button>
        ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-sm text-muted-foreground">          Nothing in this bay. Try another filter.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
