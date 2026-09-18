# Robot Swag

Catalog aligned to Unitree G1 / Unitree R1 / Universal platforms (Optimus/Figure/Atlas demoted from hero filters).

Robot Swag is a playful lab storefront for fashion and accessories designed to be worn or used by humanoid robots. Fun, sharp, slightly futuristic. Not a protocol. Not a wallet.

**Working name:** Robot Swag (two words, title case in prose; `ROBOT SWAG` in display). Treat this as a placeholder while the category is validated.

## Tagline options
1. Soft layers for hard bodies.
2. Platform-aware, public-space ready.
3. Machine presence, with personality.

Primary in the UI: **Soft layers for hard bodies.**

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

- **Display / headings:** Space Grotesk, tight tracking, high contrast.
- **Body:** Geist Sans.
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

Opens at [http://127.0.0.1:43180](http://127.0.0.1:43180).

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

- Product photography (original SVG robot-gear illustrations)
- Inventory, shipping, taxes
- Cart (React state + `localStorage`, no account)
- Checkout button (toast only — never charges)
- Connect bot panel (demo profile note only; no OAuth, API key, custody, or payment)
- Product fit, sensor clearance, and safety certification
- AI drop generator (deterministic robot-worn mock unless you set env)

**Next (not built)**

- Stripe Checkout
- Printful or similar print-on-demand
- Real photography and size charts
- Accounts, email, inventory
- Optional later: OpenAI-compatible model-backed drops if you set `EXPLABS_BASE_URL`, `EXPLABS_API_KEY`, and `EXPLABS_MODEL` in `.env.local`. Default mock path stays keyless/offline. Do not wire Cursor coding models (e.g. Luna) into the drop API.

## Concept and reference

This is a lab storefront inspired by the emerging robot-clothing category and by houses such as [Maison Roboto](https://maisonroboto.com). It is not Maison Roboto, does not claim affiliation, and does not copy its identity or work. The catalog is a demo of the product language: platform-aware fit, sensor-safe zones, articulation clearance, and clothing for machines entering human spaces.

Prices use an accessible demo AUD vibe (roughly A$95–A$320 (Protocol Jacket kept as a corporate outlier inside the demo band)), not couture quotes or production estimates.

## Stack

Next.js (App Router), TypeScript, Tailwind, shadcn/ui. Cart is client-side only.
