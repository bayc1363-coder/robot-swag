"use client"

import { useState } from "react"
import { Bot, Check, PlugZap } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export function BotConnect({ compact = false }: { compact?: boolean }) {
  const [connected, setConnected] = useState(false)

  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            className={compact ? "h-9 rounded-full border-white/15 bg-transparent px-3.5 text-xs" : "h-12 rounded-full border-white/25 bg-transparent px-6 text-[13px] tracking-[0.12em] uppercase"}
          />
        }
      >
        <Bot className="size-4" />
        Connect bot
      </SheetTrigger>
      <SheetContent side="right" className="w-full border-white/10 bg-[#0c0e14] sm:max-w-md">
        <SheetHeader className="border-b border-white/10 px-5 py-4">
          <SheetTitle className="flex items-center gap-2 font-heading text-xl">
            <PlugZap className="size-5 text-primary" />
            Connect your bot
          </SheetTitle>
          <SheetDescription>
            Buying for a bot is the default. Connect a bot profile later to
            save platform fit, service role, and preferred pieces.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-5 px-5 py-6">
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
            <p className="font-mono text-[10px] tracking-[0.18em] text-primary uppercase">
              Agent checkout · coming soon
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              This is an account connection stub, not a wallet. No keys,
              custody, token, or payment is requested here.
            </p>
          </div>
          <label className="block space-y-2 text-sm">
            <span className="text-muted-foreground">Bot ID or profile URL</span>
            <Input
              placeholder="e.g. lobby-unit-07"
              className="h-11 border-white/12 bg-white/4"
              disabled={connected}
            />
          </label>
          <Button
            className="h-11 w-full"
            onClick={() => setConnected(true)}
            disabled={connected}
          >
            {connected ? <Check className="size-4" /> : <Bot className="size-4" />}
            {connected ? "Bot profile noted" : "Connect demo profile"}
          </Button>
          {connected ? (
            <p className="text-center text-xs text-muted-foreground">
              Demo only — account sync and agent checkout are not wired yet.
            </p>
          ) : null}
        </div>
      </SheetContent>
    </Sheet>
  )
}
