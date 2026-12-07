"use client"

import Link from "next/link"
import { useState } from "react"
import { toast } from "sonner"

import { ProductArt } from "@/components/product/product-art"
import { useCart } from "@/components/cart/cart-provider"
import { Button } from "@/components/ui/button"
import { lifestyleForProduct } from "@/lib/lifestyle"
import { cn } from "@/lib/utils"
import {
  collectionLabel,
  engineeringNotes,
  formatPrice,
  platformLabel,
  productPlatforms,
  splitNote,
  type Product,
} from "@/lib/products"

type View = "lifestyle" | "sketch"

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [color, setColor] = useState(product.colors[0])
  const [size, setSize] = useState(product.sizes?.[0])
  const [view, setView] = useState<View>("lifestyle")
  const shot = lifestyleForProduct(product)

  return (
    <div className="mx-auto max-w-7xl px-5 pt-8 pb-20 sm:px-8 lg:pt-12">
      <nav className="eyebrow flex flex-wrap gap-2 text-[10px] text-muted-foreground">
        <Link href="/shop" className="hover:text-foreground">
          Shop
        </Link>
        <span>/</span>
        <Link href={`/shop?collection=${product.collection}`} className="hover:text-foreground">
          {collectionLabel(product.collection)}
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="group relative overflow-hidden rounded-sm border border-white/10">
            <ProductArt
              kind={product.kind}
              palette={product.palette}
              shot={view === "lifestyle" ? shot : null}
              lifestyleAlt={`${product.name} — lifestyle crop`}
              sizes="(max-width: 1024px) 100vw, 640px"
              priority
              className="aspect-[4/5] w-full"
            />
            <span className="absolute top-4 left-4 rounded-full border border-white/25 bg-black/45 px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase backdrop-blur">
              Prototype
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-4">
            <div className="flex gap-2">
              {(["lifestyle", "sketch"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setView(option)}
                  aria-pressed={view === option}
                  className={cn(
                    "size-16 overflow-hidden rounded-sm border transition-colors",
                    view === option ? "border-primary" : "border-white/12 opacity-70 hover:opacity-100"
                  )}
                >
                  <ProductArt
                    kind={product.kind}
                    palette={product.palette}
                    shot={option === "lifestyle" ? shot : null}
                    lifestyleAlt=""
                    sizes="64px"
                    className="size-full"
                  />
                </button>
              ))}
            </div>
            <p className="max-w-[16rem] text-right text-[11px] leading-snug text-muted-foreground">
              {view === "lifestyle"
                ? "Lifestyle still — concept styling, not product photography."
                : "Flat sketch — prototype pattern concept."}
            </p>
          </div>
        </div>

        <div className="flex flex-col">
          <p className="eyebrow text-primary">
            {collectionLabel(product.collection)} · {product.sku}
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.75rem,5vw,4.5rem)] leading-[0.98]">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{product.tagline}</p>

          <div className="mt-8 flex items-end justify-between border-y border-white/10 py-5">
            <p className="font-display text-4xl">{formatPrice(product.price)}</p>
            <div className="text-right">
              <p className="eyebrow text-[10px] text-muted-foreground">Dress target</p>
              <p className="mt-1 font-mono text-lg text-primary">{product.dressTime}</p>
            </div>
          </div>

          <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <dl className="mt-6 grid grid-cols-[7rem_1fr] gap-y-2 text-sm">
            <dt className="text-muted-foreground">Patterned for</dt>
            <dd>{productPlatforms(product).map(platformLabel).join(" · ")}</dd>
            <dt className="text-muted-foreground">Status</dt>
            <dd>Prototype — not for sale</dd>
          </dl>

          {product.includes ? (
            <div className="mt-8">
              <p className="eyebrow text-[10px] text-muted-foreground">In the box</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {product.includes.map((item, index) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 border-b border-white/8 pb-2 text-sm"
                  >
                    <span className="font-mono text-[10px] text-primary">0{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {product.sizes ? (
            <fieldset className="mt-8">
              <legend className="eyebrow mb-3 text-[10px] text-muted-foreground">Size</legend>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSize(option)}
                    className={cn(
                      "min-w-16 rounded-full border px-4 py-2 text-sm transition-colors",
                      size === option
                        ? "border-foreground bg-foreground text-background"
                        : "border-white/15 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>
          ) : null}

          <fieldset className="mt-8">
            <legend className="eyebrow mb-3 text-[10px] text-muted-foreground">
              Colourway — <span className="text-foreground">{color}</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setColor(option)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-sm transition-colors",
                    color === option
                      ? "border-foreground bg-foreground text-background"
                      : "border-white/15 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <Button
            className="mt-8 h-13 w-full rounded-full text-[13px] tracking-[0.12em] uppercase"
            onClick={() => {
              addItem({
                slug: product.slug,
                name: product.name,
                price: product.price,
                color,
                size,
                kind: product.kind,
              })
              toast.success(`Added ${product.name}`, {
                description: "Mock storefront — the cart lives in this browser and nothing is charged.",
              })
            }}
          >
            Add to cart — mock
          </Button>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            Prototype concept · not for sale · checkout never charges
          </p>

          <section className="mt-12">
            <p className="eyebrow text-primary">Designed around the machine</p>
            <dl className="mt-4 divide-y divide-white/8 border-y border-white/8">
              {engineeringNotes(product).map((note) => {
                const { label, text } = splitNote(note)
                return (
                  <div key={note} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 text-sm">
                    <dt className="font-mono text-[11px] tracking-[0.1em] text-foreground uppercase">
                      {label}
                    </dt>
                    <dd className="leading-relaxed text-muted-foreground">{text}</dd>
                  </div>
                )
              })}
            </dl>
          </section>

          <section className="mt-10">
            <p className="eyebrow text-[10px] text-muted-foreground">Details</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-2 h-px w-3 shrink-0 bg-primary" />
                  {detail}
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-10 border-l-2 border-primary/60 pl-4 text-xs leading-relaxed text-muted-foreground">
            Demo / appearance accessory for robots. Not personal protective
            equipment. Not OEM-approved. Not certified for sensor pass-through,
            thermal performance, or industrial environments. Measure your unit;
            remove before navigation or safety-critical tests if unsure.{" "}
            <Link href="/materials#claims" className="text-foreground underline underline-offset-4">
              What we won’t claim
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
