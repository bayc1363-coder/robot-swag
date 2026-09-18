import Image from "next/image"

import { formatPrice, platformLabel, type Product } from "@/lib/products"
import { lifestyleForProduct } from "@/lib/lifestyle"

export function RobotLookbook({ product }: { product: Product }) {
  const src = lifestyleForProduct(product)

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-[#15181d]/80 shadow-2xl shadow-black/40 backdrop-blur-sm">
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-primary uppercase backdrop-blur">
        <span className="size-2 rounded-full bg-primary shadow-[0_0_12px_#c8f542]" />
        Urban fit / 001
      </div>

      <div className="relative aspect-[4/5] w-full sm:aspect-[460/520]">
        <Image
          src={src}
          alt={`${product.name} — robot-worn lifestyle still`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 420px"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e13] via-transparent to-transparent opacity-80" />
      </div>

      <div className="relative z-[2] border-t border-white/10 bg-[#10131a]/92 px-4 py-3 backdrop-blur">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] tracking-[0.16em] text-primary uppercase">
              Featured fit
            </p>
            <p className="font-heading text-lg">{product.name}</p>
          </div>
          <div className="text-right">
            <p className="font-mono text-sm text-primary">{formatPrice(product.price)}</p>
            <p className="text-[10px] text-muted-foreground">
              {platformLabel(product.platform)} · demo SKU
            </p>
          </div>
        </div>
        <p className="mt-2 font-mono text-[9px] tracking-[0.12em] text-muted-foreground uppercase">
          Sensor windows · vent mesh · magnetic closure concept
        </p>
      </div>
    </div>
  )
}
