import Link from "next/link"

import { ProductArt } from "@/components/product/product-art"
import { Badge } from "@/components/ui/badge"
import { lifestyleForProduct } from "@/lib/lifestyle"
import { engineeringNotes, formatPrice, platformLabel, type Product } from "@/lib/products"

const badgeLabel = {
  drop: "Drop 01",
  limited: "Limited",
  restock: "Restock",
}

export function ProductCard({ product }: { product: Product }) {
  const lifestyle = lifestyleForProduct(product)

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/8 bg-[#10131A]/92 backdrop-blur-sm transition-transform active:scale-[0.99]"
    >
      <div className="relative">
        <ProductArt
          kind={product.kind}
          palette={product.palette}
          lifestyleSrc={lifestyle}
          lifestyleAlt={`${product.name} lifestyle`}
          className="aspect-square w-full"
        />
        {product.badge ? (
          <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
            {badgeLabel[product.badge]}
          </Badge>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1 px-3.5 py-3">
        <p className="font-mono text-[10px] tracking-[0.14em] text-primary uppercase">
          {platformLabel(product.platform)} · {product.category}
        </p>
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-heading text-[0.95rem] leading-snug tracking-tight">
            {product.name}
          </h3>
          <span className="shrink-0 font-mono text-sm text-primary">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
          {product.tagline}
        </p>
        <div className="mt-2 space-y-1 border-t border-white/8 pt-2 font-mono text-[9px] leading-relaxed text-muted-foreground">
          {engineeringNotes(product).slice(0, 2).map((note) => (
            <p key={note} className="flex gap-1.5">
              <span className="text-primary">+</span>
              {note}
            </p>
          ))}
        </div>
      </div>
    </Link>
  )
}
