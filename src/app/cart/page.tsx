"use client"

import Link from "next/link"
import { toast } from "sonner"

import { useCart } from "@/components/cart/cart-provider"
import { ProductArt } from "@/components/product/product-art"
import { Button } from "@/components/ui/button"
import { formatPrice, getProduct } from "@/lib/products"

export default function CartPage() {
  const { items, subtotal, setQty, remove, clear } = useCart()

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      <h1 className="font-heading text-4xl tracking-tight">Cart</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Stored in this browser. Checkout is a button that refuses to charge you.
      </p>

      {items.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-white/15 px-6 py-16 text-center">
          <p className="font-heading text-xl">Cart is a clean room</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Add a collar, a harness, or an invented concept.
          </p>
          <Button nativeButton={false} className="mt-6 h-11" render={<Link href="/shop" />}>
            Browse SKUs          </Button>
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {items.map((item) => {
            const product = getProduct(item.slug)
            return (
              <li
                key={item.id}
                className="flex gap-3 rounded-2xl border border-white/8 bg-[#10131A] p-3"
              >
                <div className="size-20 overflow-hidden rounded-xl">
                  {product ? (
                    <ProductArt
                      kind={product.kind}
                      palette={product.palette}
                      className="size-full"
                    />
                  ) : (
                    <div className="grid size-full place-items-center bg-primary/15 font-mono text-xs text-primary">
                      AI
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-heading">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.color}
                    {item.size ? ` · ${item.size}` : ""}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="inline-flex rounded-full border border-white/10">
                      <button
                        className="px-3 py-1"
                        type="button"
                        onClick={() => setQty(item.id, item.qty - 1)}
                      >
                        −
                      </button>
                      <span className="px-1 font-mono text-sm">{item.qty}</span>
                      <button
                        className="px-3 py-1"
                        type="button"
                        onClick={() => setQty(item.id, item.qty + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="text-xs text-muted-foreground"
                      onClick={() => remove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <p className="font-mono text-sm text-primary">
                  {formatPrice(item.price * item.qty)}
                </p>
              </li>
            )
          })}
        </ul>
      )}

      <div className="mt-8 flex items-end justify-between border-t border-white/8 pt-5">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
            Subtotal
          </p>
          <p className="font-heading text-3xl">{formatPrice(subtotal)}</p>
        </div>
        {items.length > 0 ? (
          <button type="button" className="text-xs text-muted-foreground" onClick={clear}>
            Clear
          </button>
        ) : null}
      </div>
      <Button
        className="mt-4 h-12 w-full text-base"
        disabled={items.length === 0}
        onClick={() =>
          toast("Mock storefront — not for sale", {
            description: "Prototype concepts only. No cards, no wallets, no charges.",
          })
        }
      >
        Checkout (mock)
      </Button>
    </div>
  )
}