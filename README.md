# Robot Swag

**Mock storefront — not for sale. Prototype concepts.**

Robot Swag is apparel and accessories worn **by** humanoid robots — "dress kits, not costumes". Accessories-first, modular, sensor-aware, dressed in under 60 seconds with magnets and webbing, built around the Unitree G1 and R1 first and Universal straps second. Other platforms appear only in the Fit Archive. Own label only: no OEM logos, never "OEM-approved", never "LiDAR-safe", nothing is PPE.

**Working name:** Robot Swag (two words, title case in prose; `ROBOT SWAG` in display). Treat this as a placeholder while the category is validated.

## Tagline options
1. Soft layers for hard bodies.
2. Platform-aware, public-space ready.
3. Machine presence, with personality.

Primary in the UI (Dec 2026 refresh): **Dress kits for humanoids. Made for the bots already in your lobby.**

## Routes

| Route | What it is |
| --- | --- |
| `/` | Hero, collections strip, Starter Dress Kit feature, "Designed around the machine" principles, platforms, fleets teaser |
| `/shop` | Catalog filtered by `?collection=` (fleet-identity, front-of-house, event-street, care-fit) and `?platform=` |
| `/product/[slug]` | PDP with lifestyle/sketch gallery, dress-time target, engineering notes, honest-claims disclaimer |
| `/fit` | Fit Archive: to-scale lineup, height chart, public-spec sizing table, garment zones (TBD until measured) |
| `/materials` | Materials, G1-class sensor keep-outs, heat rule, dress methods, "What we won't claim" |
| `/fleets` | Colourway programs, numbered sets, role colours, request-a-fitting form (toast only) |
| `/about`, `/cart`, `/drop` | About, local cart, offline mock drop compiler |

## Collections

1. **Fleet Identity** — Starter Dress Kit (G1), Fleet Badge, Role Epaulette Pair, Articulation Chest Panel
2. **Front of House** — Protocol Jacket, Signal Collar, Grip Gloves, Front-of-House Apron
3. **Event & Street** — Event Vest (style only, not PPE), Drizzle Cape (splash cover), Field Sash Harness, Visor Headband
4. **Care & Fit** — Joint Cuff Set (G1 / R1 sizes), Quiet-Step Foot Covers, plus the Fit Archive

## Color and type

| Token | Hex | Use |
| --- | --- | --- |
| Void | `#07080C` | Background |
| Chassis | `#10131A` | Cards, panels |
| Signal Lime | `#C8F542` | Primary, logo, prices |
| Arc Cyan | `#5CE8FF` | Secondary accent |
| Ember | `#FF6A3D` | Alerts / panic |
| Paper | `#F3F0E7` | Body text |
| Steel | `#9AA0B0` | Muted text |

- **Display:** Instrument Serif (editorial headlines, italics for emphasis).
- **Body / UI headings:** Geist Sans.
- **SKU / labels:** Geist Mono, wide tracking, lime.
- **Logo mark:** original visor-head SVG in `public/logo.svg` (antenna, two eyes, mouth bar). No licensed or scraped assets.
- **Product direction:** robot-worn collars, chest panels, gloves, harnesses, headpieces, foot covers, jackets, and hospitality layers. No human tees or sticker packs.
- **Buyer model:** humans buy for their bot today; the visible “Connect bot” affordance is a no-wallet account/agent-checkout stub for future robot-led purchasing.
- **Engineering language:** product cards and PDPs surface sensor windows, heat/vent routing, joint clearance, durability targets, and quick-dress closures. These are prototype design targets, not tested or OEM-certified claims.

## Local run

```bash
npm install
npm run dev
```

Opens at [http://127.0.0.1:43180](http://127.0.0.1:43180). `next.config.ts` sets `allowedDevOrigins` for `127.0.0.1` and common LAN ranges so the dev build hydrates when opened by IP.

### Phone on the same LAN

`npm run dev` binds `0.0.0.0:43180`. On your laptop, find the LAN address:

```bash
# macOS / Linux
ipconfig getifaddr en0
# or
hostname -I
```

Then on your phone: `http://<lan-ip>:43180`.

Phone and laptop must be on the same Wi-Fi. If the page hangs, allow Node through the OS firewall. This MVP has no HTTPS — some captive networks block it.

## What’s fake vs next

**Fake / local in this MVP**

- Product photography (crops of the lifestyle stills in `public/lifestyle`, plus original SVG flat sketches)
- Fit Archive lineup (`public/fit/lookbook-lineup-to-scale-v3.png`) — generated illustration, silhouettes approximate
- Inventory, shipping, taxes
- Cart (React state + `localStorage`, no account)
- Checkout button (toast only — never charges)
- Request-a-fitting form on `/fleets` (toast only — nothing is sent or stored)
- Connect bot panel (demo profile note only; no OAuth, API key, custody, or payment)
- Product fit, sensor clearance, and safety certification
- Drop generator (deterministic, offline mock — no model or external API)

**Next (not built)**

- Stripe Checkout
- Printful or similar print-on-demand
- Real photography and size charts
- Accounts, email, inventory

## Concept and reference

This is a lab storefront inspired by the emerging robot-clothing category and by houses such as [Maison Roboto](https://maisonroboto.com). It is not Maison Roboto, does not claim affiliation, and does not copy its identity or work. The catalog is a demo of the product language: platform-aware fit, sensor-safe zones, articulation clearance, and clothing for machines entering human spaces.

Prices use an accessible demo AUD band (A$59–A$320), not couture quotes or production estimates. Every SKU is marked "Prototype".

## Stack

Next.js (App Router), TypeScript, Tailwind, shadcn/ui. Cart is client-side only.
