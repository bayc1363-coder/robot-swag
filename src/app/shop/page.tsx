import { PageHeader } from "@/components/layout/page-header"
import { ProductGrid } from "@/components/product/product-grid"
import { products, resolveCollectionParam, resolvePlatformParam } from "@/lib/products"

export const metadata = {
  title: "Shop",
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ platform?: string; collection?: string }>
}) {
  const params = await searchParams

  return (
    <div>
      <PageHeader
        eyebrow={`Shop · ${products.length} prototypes`}
        title={
          <>
            The <em className="text-primary">dress kit</em> line.
          </>
        }
        lede="Accessories-first and modular, built around the Unitree G1 and R1 people actually own, with universal straps for everything else. Every SKU is a prototype — the cart is local and checkout is a toast."
      />
      <ProductGrid
        key={`${params.collection ?? ""}:${params.platform ?? ""}`}
        initialPlatform={resolvePlatformParam(params.platform)}
        initialCollection={resolveCollectionParam(params.collection)}
      />
    </div>
  )
}
