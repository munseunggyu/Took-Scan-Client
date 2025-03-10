'use client'
import { useEffect, useRef } from 'react'
import {
  Anywhere,
  Apply,
  Exclusive,
  HomeHero as Hero,
  Merit,
  PainPoints,
  Service,
  TimeComparison,
} from './'

export const HomeSection = () => {
  // const [selectedIndex, setSelectedIndex] = useState(0)
  const sliderRef = useRef(null)

  useEffect(() => {
    const slider = sliderRef.current as unknown as HTMLElement
    let animationFrame: number
    let lastTimestamp = 0
    const FRAME_RATE = 1000 / 60 // 60fps

    const scroll = () => {
      const now = performance.now()
      if (now - lastTimestamp < FRAME_RATE) {
        animationFrame = requestAnimationFrame(scroll)
        return
      }
      lastTimestamp = now

      if (slider) {
        slider.scrollLeft += 1
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0 // 무한 루프
        }
      }
      animationFrame = requestAnimationFrame(scroll)
    }

    animationFrame = requestAnimationFrame(scroll)

    return () => cancelAnimationFrame(animationFrame)
  }, [])

  return (
    <div>
      <Hero />

      <Service />
      <TimeComparison />
      <Merit />

      <PainPoints />
      <Exclusive />
      <Anywhere />

      <Apply />
    </div>
  )
}
