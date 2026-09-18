"use client"

import Link from "next/link"
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { formatPrice, getProduct } from "@/lib/products"
import { ProductArt } from "@/components/product/product-art"
import { useCart } from "@/components/cart/cart-provider"

export function CartSheet() {
  const { items, count, subtotal, open, setOpen, setQty, remove, clear } = useCart()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className="w-full gap-0 border-l border-white/10 bg-[#0c0e14] p-0 sm:max-w-md"
        showCloseButton
      >
        <SheetHeader className="border-b border-white/10 px-5 py-4">
          <SheetTitle className="font-heading text-lg tracking-tight">
            Cart
          </SheetTitle>
          <SheetDescription>
            {count === 0
              ? "Empty chassis. Add something that beeps."
              : `${count} unit${count === 1 ? "" : "s"} · client-side only`}
          </SheetDescription>
        </SheetHeader>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center">
              <ShoppingBag className="size-8 text-primary" />
              <p className="font-heading text-lg">No swag yet</p>
              <p className="max-w-xs text-sm text-muted-foreground">
                Collars, panels, harnesses — pick a layer and we will pretend to ship it.
              </p>
              <Button render={<Link href="/shop" />} className="mt-2 h-11 px-4" onClick={() => setOpen(false)}>
                Shop the drop              </Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {items.map((item) => {
                const product = getProduct(item.slug)
                return (
                  <li
                    key={item.id}
                    className="grid grid-cols-[72px_1fr_auto] gap-3 rounded-2xl border border-white/8 bg-white/3 p-2"
                  >
                    <div className="overflow-hidden rounded-xl">
                      {product ? (
                        <ProductArt
                          kind={product.kind}
                          palette={product.palette}
                          className="aspect-square"
                        />
                      ) : (
                        <div className="flex aspect-square items-center justify-center bg-primary/15 font-mono text-[10px] text-primary">
                          AI
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-sm">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.color}
                        {item.size ? ` · ${item.size}` : ""}
                        {item.concept ? " · concept" : ""}
                      </p>
                      <p className="mt-1 font-mono text-sm text-primary">
                        {formatPrice(item.price)}
                      </p>
                      <div className="mt-2 inline-flex items-center rounded-full border border-white/10">
                        <button
                          type="button"
                          className="grid size-8 place-items-center"
                          onClick={() => setQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono text-sm">{item.qty}</span>
                        <button
                          type="button"
                          className="grid size-8 place-items-center"
                          onClick={() => setQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="self-start p-2 text-muted-foreground hover:text-foreground"
                      onClick={() => remove(item.id)}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <SheetFooter className="border-t border-white/10 bg-[#0c0e14] p-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Subtotal
              </p>
              <p className="font-heading text-2xl">{formatPrice(subtotal)}</p>
            </div>
            {items.length > 0 ? (
              <button
                type="button"
                className="text-xs text-muted-foreground underline-offset-4 hover:underline"
                onClick={clear}
              >
                Clear
              </button>
            ) : null}
          </div>
          <Button
            className="h-12 w-full text-base"
            disabled={items.length === 0}
            onClick={() => {
              toast("Checkout is still a prototype", {
                description:
                  "No cards, no wallets, no charges. Stripe + Printful are next.",
              })
            }}
          >
            Checkout — coming soon
          </Button>
          <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
            Local cart only. We never ask for payment on this MVP.
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}