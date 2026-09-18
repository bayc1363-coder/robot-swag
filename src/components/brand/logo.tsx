import { cn } from "cn"

type LogoProps = {
  className?: string
  markClassName?: string
  showWordmark?: boolean
  size?: "sm" | "md" | "lg"
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("text-primary", className)}
    >
      <rect
        x="10"
        y="18"
        width="44"
        height="36"
        rx="11"
        fill="currentColor"
        opacity="0.12"
      />
      <rect
        x="10"
        y="18"
        width="44"
        height="36"
        rx="11"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
      <rect x="20" y="30" width="8" height="8" rx="1.5" fill="currentColor" />
      <rect x="36" y="30" width="8" height="8" rx="1.5" fill="currentColor" />
      <rect x="24" y="44" width="16" height="3" rx="1.5" fill="currentColor" />
      <path
        d="M32 18 V8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="32" cy="6" r="3.2" fill="currentColor" />
    </svg>
  )
}

export function Logo({
  className,
  markClassName,
  showWordmark = true,
  size = "md",
}: LogoProps) {
  const markSize = {
    sm: "size-7",
    md: "size-8",
    lg: "size-12",
  }[size]
  const typeSize = {
    sm: "text-sm tracking-[0.18em]",
    md: "text-[0.95rem] tracking-[0.22em]",
    lg: "text-xl tracking-[0.24em]",
  }[size]

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cn(markSize, markClassName)} />
      {showWordmark ? (
        <span
          className={cn(
            "font-heading font-bold uppercase text-foreground",
            typeSize
          )}
        >
          Robot&nbsp;Swag
        </span>
      ) : null}
    </span>
  )
}