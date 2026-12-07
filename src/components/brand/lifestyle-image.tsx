import Image from "next/image"

import type { LifestyleShot } from "@/lib/lifestyle"
import { cn } from "@/lib/utils"

export function LifestyleImage({
  shot,
  alt,
  sizes,
  priority,
  className,
  hoverZoom = true,
}: {
  shot: LifestyleShot
  alt: string
  sizes: string
  priority?: boolean
  className?: string
  hoverZoom?: boolean
}) {
  return (
    <div className={cn("relative overflow-hidden bg-[#0b0d12]", className)}>
      <div
        className="absolute inset-0"
        style={{
          transform: shot.zoom ? `scale(${shot.zoom})` : undefined,
          transformOrigin: shot.position,
        }}
      >
        <Image
          src={shot.src}
          alt={alt}
          fill
          priority={priority}
          sizes={shot.zoom && shot.zoom > 1.4 ? "(max-width: 768px) 100vw, 1280px" : sizes}
          style={{ objectPosition: shot.position }}
          className={cn(
            "object-cover transition-transform duration-[1200ms] ease-out",
            hoverZoom && "group-hover:scale-[1.04]"
          )}
        />
      </div>
    </div>
  )
}
