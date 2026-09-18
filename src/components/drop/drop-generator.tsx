"use client"

import { useState } from "react"
import { Sparkles } from "lucide-react"
import { toast } from "sonner"

import { useCart } from "@/components/cart/cart-provider"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { formatPrice } from "@/lib/products"
import type { DropConcept } from "@/lib/drop"

const prompts = [
  "hotel concierge robot, quiet navy collar",
  "corporate demo unit, high-vis sash for Unitree G1",
  "showroom robot, soft headpiece that clears cameras",
  "service robot apron for a very busy lobby",
]

export function DropGenerator() {
  const { addItem } = useCart()
  const [prompt, setPrompt] = useState(prompts[0])
  const [loading, setLoading] = useState(false)
  const [source, setSource] = useState<"mock" | "model" | null>(null)
  const [concept, setConcept] = useState<DropConcept | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function generate() {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch("/api/drop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      })
      if (!response.ok) throw new Error("Drop compiler stalled")
      const data = (await response.json()) as {
        source: "mock" | "model"
        concept: DropConcept
      }
      setConcept(data.concept)
      setSource(data.source)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not invent a drop")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
        Drop compiler · mock by default
      </p>
      <h1 className="mt-3 font-heading text-4xl leading-[0.95] tracking-tight sm:text-5xl">
        Invent a robot-worn concept
      </h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        No API key needed. This page fabricates a limited piece from your
        deployment brief. It is about gear for robots, not robot graphics for
        humans. Mock mode is the default (keyless, offline). An optional OpenAI-compatible live path activates only when configured in env.
      </p>

      <div className="mt-8 space-y-3">
        <Textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          className="min-h-28 rounded-2xl border-white/12 bg-white/4 px-4 py-3 text-base"
          placeholder="A hospitality robot that needs a clear role..."
        />
        <div className="flex flex-wrap gap-2">
          {prompts.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setPrompt(item)}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted-foreground hover:border-primary/50 hover:text-foreground"
            >
              {item}
            </button>
          ))}
        </div>
        <Button className="h-12 w-full text-base sm:w-auto sm:px-6" onClick={generate} disabled={loading}>
          <Sparkles className="size-4" />
          {loading ? "Compiling drop…" : "Invent a drop"}
        </Button>
      </div>

      {error ? (
        <p className="mt-6 rounded-2xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm">
          {error}
        </p>
      ) : null}

      {concept ? (
        <article className="mt-8 overflow-hidden rounded-3xl border border-primary/25 bg-[#10131A]">
          <div className="flex items-center justify-between border-b border-white/8 px-5 py-3">
            <span className="font-mono text-[11px] tracking-[0.18em] text-primary uppercase">
              {source === "model" ? "Model drop" : "Mock drop"}
            </span>
            <span className="font-mono text-xs text-muted-foreground">{concept.sku}</span>
          </div>
          <div className="space-y-4 px-5 py-6">
            <div className="flex items-end justify-between gap-3">
              <h2 className="font-heading text-3xl leading-tight">{concept.name}</h2>
              <p className="font-heading text-2xl text-primary">{formatPrice(concept.price)}</p>
            </div>
            <p className="text-lg">{concept.tagline}</p>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Category</dt>
                <dd>{concept.category}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Platform</dt>
                <dd>{concept.platform}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Colorway</dt>
                <dd>{concept.colorway}</dd>
              </div>              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">Print</dt>
                <dd>{concept.print}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">Why it might sell</dt>
                <dd>{concept.why}</dd>
              </div>
            </dl>
            <Button
              variant="outline"
              className="h-11 w-full border-primary/30 sm:w-auto"
              onClick={() => {
                addItem({
                  slug: concept.sku.toLowerCase(),
                  name: `${concept.name} (concept)`,
                  price: concept.price,
                  color: concept.colorway,
                  kind: "concept",
                  concept: true,
                })
                toast("Concept parked in cart", {
                  description: "Not a real SKU. Checkout still does not charge.",
                })
              }}
            >
              Park concept in cart
            </Button>
          </div>
        </article>
      ) : null}
    </div>
  )
}
