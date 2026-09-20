"use client"

import { useCallback, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

const morphTime = 1.2
const cooldownTime = 4.8 // 6.0 seconds total cycle to match hero slide interval

const useMorphingText = (texts: string[]) => {
  const textIndexRef = useRef(0)
  const morphRef = useRef(0)
  const cooldownRef = useRef(0)
  const timeRef = useRef(new Date())

  const text1Ref = useRef<HTMLSpanElement>(null)
  const text2Ref = useRef<HTMLSpanElement>(null)

  const setStyles = useCallback(
    (fraction: number) => {
      const [current1, current2] = [text1Ref.current, text2Ref.current]
      if (!current1 || !current2) return

      // Smooth, clean transitions without jagged SVG filters
      const blur2 = Math.min(6 * (1 - fraction), 8)
      current2.style.filter = `blur(${blur2}px)`
      current2.style.opacity = `${fraction}`
      current2.style.transform = `translateY(${(1 - fraction) * 10}px)`

      const blur1 = Math.min(6 * fraction, 8)
      current1.style.filter = `blur(${blur1}px)`
      current1.style.opacity = `${1 - fraction}`
      current1.style.transform = `translateY(${-fraction * 10}px)`

      current1.textContent = texts[textIndexRef.current % texts.length]
      current2.textContent = texts[(textIndexRef.current + 1) % texts.length]
    },
    [texts]
  )

  const doMorph = useCallback(() => {
    morphRef.current -= cooldownRef.current
    cooldownRef.current = 0

    let fraction = morphRef.current / morphTime

    if (fraction > 1) {
      cooldownRef.current = cooldownTime
      fraction = 1
    }

    setStyles(fraction)

    if (fraction === 1) {
      textIndexRef.current++
    }
  }, [setStyles])

  const doCooldown = useCallback(() => {
    morphRef.current = 0
    const [current1, current2] = [text1Ref.current, text2Ref.current]
    if (current1 && current2) {
      current2.style.filter = "none"
      current2.style.opacity = "1"
      current2.style.transform = "none"
      current1.style.filter = "none"
      current1.style.opacity = "0"
      current1.style.transform = "translateY(-10px)"
    }
  }, [])

  useEffect(() => {
    let animationFrameId: number

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate)

      const newTime = new Date()
      const dt = (newTime.getTime() - timeRef.current.getTime()) / 1000
      timeRef.current = newTime

      cooldownRef.current -= dt

      if (cooldownRef.current <= 0) doMorph()
      else doCooldown()
    }

    animate()
    return () => {
      cancelAnimationFrame(animationFrameId)
    }
  }, [doMorph, doCooldown])

  return { text1Ref, text2Ref }
}

interface MorphingTextProps {
  className?: string
  texts: string[]
}

const Texts: React.FC<Pick<MorphingTextProps, "texts">> = ({ texts }) => {
  const { text1Ref, text2Ref } = useMorphingText(texts)
  return (
    <>
      <span
        className="absolute left-0 top-0 inline-block w-full text-left transition-transform duration-100 ease-out"
        ref={text1Ref}
      />
      <span
        className="absolute left-0 top-0 inline-block w-full text-left transition-transform duration-100 ease-out"
        ref={text2Ref}
      />
    </>
  )
}

export const MorphingText: React.FC<MorphingTextProps> = ({
  texts,
  className,
}) => (
  <div
    className={cn(
      "relative h-32 w-full text-left font-serif text-[1.8rem] leading-[1.25] font-extrabold sm:h-36 md:h-44 sm:text-[2.5rem] md:text-[3rem] lg:text-[3.8rem] text-white select-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]",
      className
    )}
  >
    <Texts texts={texts} />
  </div>
)
