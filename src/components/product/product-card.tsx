import Link from "next/link"

import { ProductArt } from "@/components/product/product-art"
import { lifestyleForProduct } from "@/lib/lifestyle"
import {
  collectionLabel,
  formatPrice,
  platformLabel,
  productPlatforms,
  type Product,
} from "@/lib/products"

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const fits = productPlatforms(product).map(platformLabel).join(" · ")

  return (
    <Link href={`/product/${product.slug}`} className="group flex flex-col">
      <div className="relative overflow-hidden rounded-sm border border-white/8">
        <ProductArt
          kind={product.kind}
          palette={product.palette}
          shot={lifestyleForProduct(product)}
          lifestyleAlt={`${product.name} — lifestyle crop`}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          priority={priority}
          className="aspect-[4/5] w-full"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/25" />
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="rounded-full border border-white/25 bg-black/45 px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-foreground uppercase backdrop-blur">
            Prototype
          </span>
          {product.isNew ? (
            <span className="rounded-full bg-primary px-2.5 py-1 font-mono text-[9px] tracking-[0.18em] text-primary-foreground uppercase">
              New
            </span>
          ) : null}
        </div>
        <span className="absolute right-3 bottom-3 font-mono text-[9px] tracking-[0.16em] text-white/70 uppercase">
          Dress {product.dressTime}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 pt-4">
        <p className="eyebrow text-[10px] text-primary/85">{collectionLabel(product.collection)}</p>
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[1.45rem] leading-[1.1] transition-colors group-hover:text-primary">
            {product.name}
          </h3>
          <span className="shrink-0 font-mono text-sm text-foreground/90">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
          {product.tagline}
        </p>
        <p className="mt-auto pt-1 font-mono text-[10px] tracking-[0.08em] text-muted-foreground/80">
          {fits}
        </p>
      </div>
    </Link>
  )
}
