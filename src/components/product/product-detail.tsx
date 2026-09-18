"use client"

import { useState } from "react"
import { toast } from "sonner"

import { ProductArt } from "@/components/product/product-art"
import { lifestyleForProduct } from "@/lib/lifestyle"
import { useCart } from "@/components/cart/cart-provider"
import { Button } from "@/components/ui/button"
import { engineeringNotes, formatPrice, platformLabel, type Product } from "@/lib/products"

export function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [color, setColor] = useState(product.colors[0])

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-6 sm:px-6 lg:grid-cols-2 lg:py-12">
      <div className="group overflow-hidden rounded-[1.75rem] border border-white/8">
        <ProductArt
          kind={product.kind}
          palette={product.palette}
          lifestyleSrc={lifestyleForProduct(product)}
          lifestyleAlt={`${product.name} lifestyle`}
          className="aspect-square w-full lg:aspect-[4/5]"
        />
      </div>

      <div className="flex flex-col gap-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            {product.sku} · {platformLabel(product.platform)} · {product.category}
          </p>
          <h1 className="mt-2 font-heading text-4xl leading-[0.95] tracking-tight sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{product.tagline}</p>
        </div>

        <p className="font-heading text-3xl text-primary">{formatPrice(product.price)}</p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        <fieldset>
          <legend className="mb-2 text-sm font-medium">Colorway</legend>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setColor(option)}
                className={`rounded-full border px-3 py-1.5 text-sm ${
                  color === option
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-white/12 text-muted-foreground"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>

        <Button
          className="h-12 w-full text-base sm:w-auto sm:px-8"
          onClick={() => {
            addItem({
              slug: product.slug,
              name: product.name,
              price: product.price,
              color,
              kind: product.kind,
            })
            toast.success(`Added ${product.name}`, {              description: "Cart is local to this browser. No charge.",
            })
          }}
        >
          Add to cart
        </Button>

        <section className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-heading text-lg">Engineered for the demo</h2>
            <span className="font-mono text-[9px] tracking-[0.15em] text-primary uppercase">
              prototype
            </span>
          </div>
          <ul className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
            {engineeringNotes(product).map((note) => (
              <li key={note} className="flex gap-2">
                <span className="mt-1 size-1.5 shrink-0 rounded-full bg-primary" />
                {note}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground/80">
            Demo / lab appearance accessory for robots. Not PPE, not OEM-approved,
            not certified for sensor pass-through, thermal performance, or industrial
            use. Measure your unit; remove before navigation or safety-critical tests
            if unsure.
          </p>
        </section>

        <ul className="space-y-2 border-t border-white/8 pt-5 text-sm text-muted-foreground">
          {product.details.map((detail) => (
            <li key={detail} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
              {detail}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}