import { notFound } from "next/navigation"

import { ProductDetail } from "@/components/product/product-detail"
import { ProductCard } from "@/components/product/product-card"
import { getProduct, products } from "@/lib/products"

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

  const related = products.filter((item) => item.slug !== product.slug).slice(0, 4)

  return (
    <div className="pb-16">
      <ProductDetail product={product} />
      <section className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-heading text-2xl tracking-tight">Also in the bay</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  )
}