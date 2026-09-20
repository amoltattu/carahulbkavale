"use client"

import * as React from "react"

interface ShineBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Width of the border in pixels
   * @default 3
   */
  borderWidth?: number
  /**
   * Duration of the animation in seconds
   * @default 8
   */
  duration?: number
  /**
   * Color of the border, can be a single color or an array of colors.
   * Defaults to a rotating multicolored palette.
   * @default ["#A07CFE", "#FE8FB5", "#FFBE7B", "#A07CFE"]
   */
  shineColor?: string | string[]
}

/**
 * Shine Border
 *
 * An animated background border effect with rotating color gradients.
 * Drop it inside any `position: relative; overflow: hidden; rounded-*`
 * container and the colors will rotate smoothly along the border.
 */
export function ShineBorder({
  borderWidth = 3,
  duration = 8,
  shineColor = ["#A07CFE", "#FE8FB5", "#FFBE7B", "#A07CFE"],
  className,
  style,
  ...props
}: ShineBorderProps) {
  const colors = Array.isArray(shineColor) ? shineColor : [shineColor, shineColor]

  return (
    <div
      style={
        {
          "--border-width": `${borderWidth}px`,
          mask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
          WebkitMask: `linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)`,
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "var(--border-width)",
          ...style,
        } as React.CSSProperties
      }
      className={`pointer-events-none absolute inset-0 size-full rounded-[inherit] overflow-hidden${className ? ` ${className}` : ""}`}
      {...props}
    >
      <div
        className="absolute w-[250%] h-[250%] top-[-75%] left-[-75%] animate-spin-rotate will-change-transform"
        style={{
          backgroundImage: `conic-gradient(from 0deg, ${colors.join(", ")})`,
          animationDuration: `${duration}s`,
        }}
      />
    </div>
  )
}
