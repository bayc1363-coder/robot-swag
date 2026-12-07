"use client"

import { useState, type FormEvent } from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const fieldClass = "h-12 rounded-sm border-white/15 bg-white/[0.03] px-4 text-[15px]"

export function FittingForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
    toast.success("Fitting request noted", {
      description: "Mock storefront — nothing was sent or stored. No backend, no email.",
    })
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="space-y-2 text-sm">
        <span className="eyebrow text-[10px] text-muted-foreground">Name</span>
        <Input name="name" required placeholder="Your name" className={fieldClass} />
      </label>
      <label className="space-y-2 text-sm">
        <span className="eyebrow text-[10px] text-muted-foreground">Organisation</span>
        <Input name="org" placeholder="Venue, brand, or lab" className={fieldClass} />
      </label>
      <label className="space-y-2 text-sm">
        <span className="eyebrow text-[10px] text-muted-foreground">Platform</span>
        <select
          name="platform"
          defaultValue="unitree-g1"
          className={`${fieldClass} w-full border bg-[#0c0e14] outline-none focus-visible:border-ring`}
        >
          <option value="unitree-g1">Unitree G1</option>
          <option value="unitree-r1">Unitree R1</option>
          <option value="mixed">Mixed fleet</option>
          <option value="other">Other (universal straps)</option>
        </select>
      </label>
      <label className="space-y-2 text-sm">
        <span className="eyebrow text-[10px] text-muted-foreground">Fleet size</span>
        <Input name="size" type="number" min={1} max={500} placeholder="e.g. 12" className={fieldClass} />
      </label>
      <label className="space-y-2 text-sm sm:col-span-2">
        <span className="eyebrow text-[10px] text-muted-foreground">What should they look like?</span>
        <Textarea
          name="notes"
          rows={4}
          placeholder="Roles, brand colours, venue, launch date…"
          className="rounded-sm border-white/15 bg-white/[0.03] px-4 py-3 text-[15px]"
        />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          {submitted
            ? "Noted locally for this demo. Nothing left your browser."
            : "Demo form — submitting only shows a confirmation. No data is sent."}
        </p>
        <Button
          type="submit"
          className="h-12 rounded-full px-8 text-[13px] tracking-[0.12em] uppercase"
        >
          Request a fitting
        </Button>
      </div>
    </form>
  )
}
