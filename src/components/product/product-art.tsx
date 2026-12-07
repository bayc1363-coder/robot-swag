import type { JSX } from "react"

import { LifestyleImage } from "@/components/brand/lifestyle-image"
import type { LifestyleShot } from "@/lib/lifestyle"
import type { ProductKind } from "@/lib/products"

type Palette = { bg: string; cloth: string; accent: string; ink: string }
type ArtProps = {
  kind: ProductKind
  palette: Palette
  className?: string
  /** When set, prefer a lifestyle still over SVG product art. */
  shot?: LifestyleShot | null
  lifestyleAlt?: string
  sizes?: string
  priority?: boolean
}

export function ProductArt({
  kind,
  palette,
  className,
  shot,
  lifestyleAlt = "Robot-worn lifestyle still",
  sizes = "(max-width: 768px) 100vw, 480px",
  priority,
}: ArtProps) {
  if (shot) {
    return (
      <LifestyleImage
        shot={shot}
        alt={lifestyleAlt}
        sizes={sizes}
        priority={priority}
        className={className}
      />
    )
  }
  const Art = artByKind[kind]
  return (
    <div className={className} style={{ background: palette.bg }}>
      <Art palette={palette} />
    </div>
  )
}

function Frame({ palette, children }: { palette: Palette; children: JSX.Element }) {
  return (
    <svg viewBox="0 0 320 320" className="size-full" aria-hidden>
      <circle cx="160" cy="160" r="120" fill={palette.accent} opacity="0.07" />
      <path d="M42 274h236" stroke={palette.accent} strokeOpacity="0.15" strokeWidth="2" strokeDasharray="5 8" />
      {children}
    </svg>
  )
}

function Collar({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(52 80)">
    <path d="M40 76c24-40 132-40 156 0l-20 68H60z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M62 94c30-26 82-26 112 0" fill="none" stroke={palette.ink} strokeWidth="7" opacity="0.7" />
    <path d="M73 116h90" stroke={palette.accent} strokeWidth="5" strokeDasharray="8 7" />
    <path d="M116 67v-22" stroke={palette.ink} strokeWidth="4" />
    <circle cx="116" cy="39" r="6" fill={palette.accent} />
    <text x="116" y="184" textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace,monospace" fontSize="11" letterSpacing="2">SIGNAL / 01</text>
  </g></Frame>
}

function ChestPanel({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(70 55)">
    <path d="M62 22h56l34 48-14 132H42L28 70z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M90 24v176M35 75h110" stroke={palette.ink} strokeOpacity="0.45" strokeWidth="3" />
    <rect x="68" y="99" width="44" height="28" rx="7" fill="#0A0E13" stroke={palette.accent} strokeWidth="3" />
    <circle cx="80" cy="113" r="5" fill={palette.accent} /><circle cx="100" cy="113" r="5" fill={palette.accent} />
    <text x="90" y="229" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">TORSO MAP</text>
  </g></Frame>
}

function Gloves({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(66 58)">
    <path d="M50 144c-17-12-22-32-11-46l26-34 7-45c2-11 18-10 18 1v28l7-52c2-11 18-9 18 2l-2 54 10-51c2-10 17-8 17 3l-5 55 11-37c3-10 17-6 15 4l-11 56 23-14c10-6 18 7 10 14l-38 37c-11 11-31 24-43 37z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M30 156l-14 25 75 38 14-26z" fill={palette.ink} opacity="0.9" />
    <path d="M72 119h60" stroke={palette.accent} strokeWidth="4" strokeDasharray="7 5" />
    <text x="92" y="242" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">L / R PAIR</text>
  </g></Frame>
}

function Harness({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(55 48)">
    <path d="M60 26 154 190M154 26 60 190" stroke={palette.cloth} strokeWidth="26" strokeLinecap="round" />
    <path d="M60 26 154 190M154 26 60 190" stroke={palette.accent} strokeWidth="5" strokeDasharray="10 9" />
    <rect x="101" y="91" width="28" height="34" rx="6" fill={palette.ink} stroke={palette.accent} strokeWidth="3" />
    <path d="M28 190h158" stroke={palette.cloth} strokeWidth="20" strokeLinecap="round" />
    <text x="107" y="240" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">FIELD / ID</text>
  </g></Frame>
}

function Headband({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(49 75)">
    <path d="M20 102c14-68 168-68 182 0" fill="none" stroke={palette.cloth} strokeWidth="28" strokeLinecap="round" />
    <path d="M20 102c14-68 168-68 182 0" fill="none" stroke={palette.accent} strokeWidth="4" strokeDasharray="8 6" />
    <path d="M30 106h162" stroke={palette.ink} strokeWidth="3" opacity="0.6" />
    <path d="M77 69 94 44M148 69l-17-25" stroke={palette.accent} strokeWidth="5" />
    <circle cx="94" cy="42" r="5" fill={palette.accent} /><circle cx="131" cy="42" r="5" fill={palette.accent} />
    <text x="110" y="165" textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace,monospace" fontSize="11" letterSpacing="2">KEEP-OUT</text>
  </g></Frame>
}

function FootCovers({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(58 86)">
    <path d="M35 48h61v88c0 28-24 44-61 38-19-3-25-19-12-29l12-9z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M123 48h61v88c0 28-24 44-61 38-19-3-25-19-12-29l12-9z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M33 156h62M121 156h62" stroke={palette.ink} strokeWidth="7" strokeDasharray="9 6" />
    <path d="M33 73h63M121 73h63" stroke={palette.accent} strokeWidth="5" />
    <text x="106" y="205" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">QUIET STEP</text>
  </g></Frame>
}

function Jacket({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(53 44)">
    <path d="M57 29h103l32 54-22 30-11 106H44L33 113 11 83z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M108 31v188M44 114h126" stroke={palette.ink} strokeWidth="3" opacity="0.55" />
    <path d="M40 80 13 120M169 80l27 40" stroke={palette.accent} strokeWidth="10" />
    <rect x="78" y="112" width="60" height="27" rx="5" fill={palette.ink} />
    <text x="108" y="130" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10">TEAM</text>
    <text x="108" y="248" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">PROTOCOL</text>
  </g></Frame>
}

function Apron({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(67 45)">
    <path d="M49 26h91l31 61-20 27v102H38V114L18 87z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M49 26c0 35 91 35 91 0" fill="none" stroke={palette.ink} strokeWidth="7" />
    <rect x="65" y="126" width="60" height="42" rx="5" fill={palette.ink} opacity="0.8" />
    <path d="M76 143h38M76 153h25" stroke={palette.accent} strokeWidth="3" />
    <text x="94" y="249" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">FRONT OF HOUSE</text>
  </g></Frame>
}


function BadgeArt({ palette }: { palette: Palette }) {
  return (
    <Frame palette={palette}>
      <g transform="translate(70 70)">
        <rect x="20" y="30" width="140" height="110" rx="14" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
        <rect x="40" y="48" width="100" height="48" rx="8" fill="#0A0E13" stroke={palette.accent} strokeWidth="3" />
        <circle cx="60" cy="72" r="6" fill={palette.accent} />
        <path d="M78 66h48M78 78h36" stroke={palette.ink} strokeWidth="4" />
        <text x="90" y="118" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="11" letterSpacing="2">
          FLEET / ID
        </text>
        <circle cx="30" cy="40" r="8" fill={palette.accent} opacity="0.85" />
        <circle cx="150" cy="40" r="8" fill={palette.accent} opacity="0.85" />
      </g>
    </Frame>
  )
}

function Kit({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(50 62)">
    <rect x="10" y="40" width="200" height="140" rx="10" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M10 76h200" stroke={palette.ink} strokeOpacity="0.35" strokeWidth="2" />
    <rect x="30" y="94" width="52" height="40" rx="6" fill="#0A0E13" stroke={palette.accent} strokeWidth="3" />
    <text x="56" y="119" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="11">07</text>
    <path d="M100 100h36l10 12h-56zM152 100h36l10 12h-56z" fill={palette.accent} />
    <path d="M98 140c8-10 20-10 28 0M150 140c8-10 20-10 28 0" fill="none" stroke={palette.ink} strokeWidth="5" />
    <path d="M98 150c8-10 20-10 28 0M150 150c8-10 20-10 28 0" fill="none" stroke={palette.ink} strokeWidth="5" opacity="0.6" />
    <text x="110" y="62" textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">STARTER KIT · &lt;60 S</text>
    <text x="110" y="214" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">BADGE / EPAULETTES / CUFFS</text>
  </g></Frame>
}

function Epaulette({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(40 96)">
    <path d="M14 60c0-22 18-34 46-34h52l8 20-8 34H60c-28 0-46-6-46-20z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M226 60c0-22-18-34-46-34h-52l-8 20 8 34h52c28 0 46-6 46-20z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M36 50h64M36 64h64M140 50h64M140 64h64" stroke={palette.accent} strokeWidth="4" />
    <circle cx="108" cy="54" r="5" fill={palette.ink} /><circle cx="132" cy="54" r="5" fill={palette.ink} />
    <text x="120" y="140" textAnchor="middle" fill={palette.ink} fontFamily="ui-monospace,monospace" fontSize="11" letterSpacing="2">ROLE / PAIR</text>
  </g></Frame>
}

function Cuff({ palette }: { palette: Palette }) {
  const cuff = (x: number) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <rect x="0" y="30" width="56" height="130" rx="10" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
      {[62, 78, 94, 110, 126].map((y) => (
        <path key={y} d={`M4 ${y}l24 8 24-8`} fill="none" stroke={palette.ink} strokeWidth="3" opacity="0.7" />
      ))}
    </g>
  )
  return <Frame palette={palette}><g transform="translate(36 62)">
    {[0, 64, 128, 192].map(cuff)}
    <text x="124" y="200" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">ACCORDION · G1 / R1</text>
  </g></Frame>
}

function Cape({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(50 48)">
    <path d="M80 30h60l20 14 50 156c-60 22-140 22-200 0L60 44z" fill={palette.cloth} stroke={palette.accent} strokeWidth="4" />
    <path d="M80 30c10 22 50 22 60 0" fill="none" stroke={palette.ink} strokeWidth="5" />
    <path d="M90 120h40M86 136h48M82 152h56" stroke={palette.accent} strokeWidth="3" strokeDasharray="6 6" />
    <circle cx="66" cy="50" r="5" fill={palette.accent} /><circle cx="154" cy="50" r="5" fill={palette.accent} />
    <text x="110" y="248" textAnchor="middle" fill={palette.accent} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">SPLASH COVER</text>
  </g></Frame>
}

function Vest({ palette }: { palette: Palette }) {
  return <Frame palette={palette}><g transform="translate(62 46)">
    <path d="M50 24h26c4 20 40 20 44 0h26l26 46-10 30v110H34V100L24 70z" fill={palette.cloth} stroke={palette.ink} strokeWidth="4" />
    <path d="M98 44v166" stroke={palette.ink} strokeWidth="3" opacity="0.6" />
    <path d="M34 186h128" stroke={palette.accent} strokeWidth="8" />
    <path d="M34 168h128" stroke={palette.ink} strokeWidth="3" strokeDasharray="4 5" opacity="0.6" />
    <text x="98" y="250" textAnchor="middle" fill={palette.cloth} fontFamily="ui-monospace,monospace" fontSize="10" letterSpacing="2">STYLE ONLY · NOT PPE</text>
  </g></Frame>
}

const artByKind: Record<ProductKind, (props: { palette: Palette }) => JSX.Element> = {
  collar: Collar,
  "chest-panel": ChestPanel,
  gloves: Gloves,
  harness: Harness,
  headband: Headband,
  "foot-covers": FootCovers,
  jacket: Jacket,
  apron: Apron,
  badge: BadgeArt,
  kit: Kit,
  epaulette: Epaulette,
  cuff: Cuff,
  cape: Cape,
  vest: Vest,
}