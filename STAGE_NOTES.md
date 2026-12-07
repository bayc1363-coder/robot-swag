# Robot Swag — stage handoff

Destination requested by owner: `C:\Users\bocst\projects\robot-swag`

## Current stage

2026-12-07: Dec 2026 refresh per REFRESH-BRIEF — "Dress kits, not costumes". Catalog regrouped into 4 collections (Fleet Identity, Front of House, Event & Street, Care & Fit) via a `collection` field + shop filter; 5 new prototype SKUs (Starter Dress Kit G1, Role Epaulette Pair, Joint Cuff Set, Drizzle Cape, Event Vest) on top of the existing 9; new `/fit`, `/materials`, `/fleets` routes; editorial redesign keeping the urban night parallax and lifestyle stills; sitewide "Mock storefront — not for sale. Prototype concepts." footer; drop API made offline-only.

2026-09-17: Unitree G1/R1 catalog alignment — hero filters/home grid are Unitree G1 + Unitree R1 + Universal; fleet badge SKU added; Optimus/Figure/Atlas demoted from storefront heroes.

Robot-worn fashion + mobile storefront MVP shipped on `main`.

- Dev URL: `http://127.0.0.1:43180`
- LAN phone URL: `http://<lan-ip>:43180`
- Framework: Next.js App Router + TypeScript + Tailwind + shadcn/ui

## Included

- Robot Swag placeholder brand, three machine-fashion tagline options, color/type direction, and original visor logo.
- Mobile-first home, shop grid, product detail routes, About, cart page, and cart sheet.
- Nine mock robot-worn SKUs (incl. Fleet Badge) with original inline SVG product art: collar, chest panel, gloves, harness, headband, foot covers, corporate jacket, and hospitality apron.
- Filters by platform (Unitree G1 / Unitree R1 / Universal) and category (Essentials / Corporate / Hospitality / Accessories).
- Demo AUD pricing and clear prototype/no-checkout language.
- Homepage now leads with a humanoid lookbook fit visual and explicit dual-buyer framing: “Shop for your bot” plus “Connect bot”.
- “Connect bot” opens an account/agent-checkout stub with Bot ID input; it is not a wallet and does not request payment.
- Product cards, PDPs, About, and the hero lookbook call out sensor windows, heat/vent routing, joint clearance, durability targets, and quick-dress concepts with explicit prototype disclaimers.
- Client-side cart persisted to `localStorage`; checkout is a no-charge toast.
- Mock AI Drop generator at `/drop` — deterministic, keyless, offline by default; invents robot-worn concepts only.
- Optional later: a provider-neutral OpenAI-compatible drop path via `.env.local` (`EXPLABS_BASE_URL`, `EXPLABS_API_KEY`) if both are set. No Cursor coding-model slug is wired in. Default remains mock/keyless.
- `EXPLABS_API_KEY` is intentionally empty in `.env.example`; no key is needed for offline mock drops.
- README with local run, LAN phone, and fake-vs-next notes.

## Verification

- Typecheck / lint / build passed in the Origin cloud agent run.
- Smoke routes `/`, `/shop`, `/product/signal-collar`, `/product/protocol-jacket`, `/drop`, `/about`, `/cart` returned HTTP 200.
- `POST /api/drop` returned a mock concept without credentials.

## Next stage

Stripe Checkout, Printful, real platform fit scans, sensor/performance certification, inventory, and email/account flows are intentionally not implemented in this MVP.
