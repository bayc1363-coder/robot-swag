import Link from "next/link"
import { notFound } from "next/navigation"

import { ProductDetail } from "@/components/product/product-detail"
import { ProductCard } from "@/components/product/product-card"
import { collectionLabel, getProduct, products } from "@/lib/products"

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) return { title: "Missing unit" }
  return {
    title: product.name,
    description: product.tagline,
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getProduct(slug)
  if (!product) notFound()

  const others = products.filter((item) => item.slug !== product.slug)
  const related = [
    ...others.filter((item) => item.collection === product.collection),
    ...others.filter((item) => item.collection !== product.collection),
  ].slice(0, 4)

  return (
    <div>
      <ProductDetail product={product} />
      <section className="border-t border-white/8 bg-[#07080C]/55">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-primary">Complete the kit</p>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl">
                More from {collectionLabel(product.collection)}
              </h2>
            </div>
            <Link
              href={`/shop?collection=${product.collection}`}
              className="hidden text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline sm:block"
            >
              View collection
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
