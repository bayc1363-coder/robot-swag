import { LogoMark } from "@/components/brand/logo"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
      <LogoMark className="size-16" />
      <p className="mt-6 font-mono text-primary">404</p>
      <h1 className="mt-2 font-heading text-4xl tracking-tight">
        Unit not found
      </h1>
      <p className="mt-3 text-sm text-muted-foreground">
        This SKU wandered off the chassis. Try the shop.
      </p>
      <Button nativeButton={false} className="mt-6 h-11" render={<Link href="/shop" />}>
        Return to shop
      </Button>
    </div>
  )
}