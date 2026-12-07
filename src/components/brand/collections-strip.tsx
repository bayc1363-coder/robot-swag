import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { LifestyleImage } from "@/components/brand/lifestyle-image"
import { COLLECTION_SHOTS } from "@/lib/lifestyle"
import { collections, products } from "@/lib/products"

export function CollectionsStrip() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-primary">The collections</p>
          <h2 className="mt-5 font-display text-5xl leading-[1] sm:text-6xl">
            Four ways to dress a fleet.
          </h2>
        </div>
        <Link
          href="/shop"
          className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Shop all {products.length} prototypes
        </Link>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {collections.map((collection) => {
          const count = products.filter((product) => product.collection === collection.id).length
          return (
            <Link
              key={collection.id}
              href={`/shop?collection=${collection.id}`}
              className="group flex flex-col"
            >
              <div className="relative overflow-hidden rounded-sm border border-white/10">
                <LifestyleImage
                  shot={COLLECTION_SHOTS[collection.id]}
                  alt={`${collection.label} collection`}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="aspect-[3/4] w-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />
                <span className="absolute top-4 left-4 font-mono text-[11px] tracking-[0.2em] text-white/80">
                  {collection.index}
                </span>
                <ArrowUpRight className="absolute top-4 right-4 size-4 text-white/60 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-[1.75rem] leading-[1.05] sm:text-3xl">
                    {collection.label}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-white/65 uppercase">
                    {count} piece{count === 1 ? "" : "s"}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
                {collection.short}
              </p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
