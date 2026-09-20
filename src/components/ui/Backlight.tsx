"use client"

import { type ReactNode } from "react"

interface BacklightProps {
  children?: ReactNode
  className?: string
  blur?: number
  /**
   * Colors for the multicolored gradient background.
   * Defaults to a vibrant purple-pink-yellow scheme.
   */
  colors?: string[]
}

/**
 * Backlight Glow Effect
 *
 * Adds a colorful, animated, multicolored gradient glow backdrop behind its children.
 */
export function Backlight({
  blur = 30,
  children,
  className,
  colors = ["#A07CFE", "#FE8FB5", "#FFBE7B", "#A07CFE"],
}: BacklightProps) {
  return (
    <div className={`relative ${className ?? ""}`}>
      {/* Multicolored backdrop layer */}
      <div
        className="absolute inset-2 -z-10 rounded-[inherit] opacity-40 blur-[var(--blur-amount)] animate-shine"
        style={
          {
            "--blur-amount": `${blur}px`,
            backgroundImage: `linear-gradient(135deg, ${colors.join(", ")})`,
            backgroundSize: "200% 200%",
            "--duration": "8s",
          } as React.CSSProperties
        }
      />
      
      {/* Content wrapper */}
      <div className="relative z-10 rounded-[inherit]">{children}</div>
    </div>
  )
}
