import { ProductGrid } from "@/components/product/product-grid"
import { resolvePlatformParam } from "@/lib/products"

export const metadata = {
  title: "Shop",
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ platform?: string }>
}) {
  const params = await searchParams
  const initialPlatform = resolvePlatformParam(params.platform)

  return (
    <ProductGrid
      heading="Shop"
      intro="Demo pieces, real attitude. Choose a Unitree G1, Unitree R1, or Universal line, open a fit, then park it in the local cart."
      initialPlatform={initialPlatform}
    />
  )
}
