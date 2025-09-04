'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState, useCallback, useRef } from 'react'

interface UseThemeTransitionReturn {
  isTransitioning: boolean
  toggleTheme: () => void
  currentTheme: string | undefined
  otherTheme: string
  transitionProgress: number
}

export function useThemeTransition(): UseThemeTransitionReturn {
  const { resolvedTheme, setTheme } = useTheme()
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [transitionProgress, setTransitionProgress] = useState(0)
  const [mounted, setMounted] = useState(false)
  const animationRef = useRef<number>()

  const otherTheme = resolvedTheme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    setMounted(true)
  }, [])

  const animateProgress = useCallback((startTime: number, duration: number) => {
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Smooth easing function
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setTransitionProgress(easedProgress)

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate)
      } else {
        setTransitionProgress(0)
      }
    }

    animationRef.current = requestAnimationFrame(animate)
  }, [])

  const toggleTheme = useCallback(() => {
    if (!mounted || isTransitioning) return

    setIsTransitioning(true)

    // Start progress animation
    const startTime = performance.now()
    animateProgress(startTime, 600)

    // Apply subtle page transition effect
    document.documentElement.style.setProperty('--theme-transition-active', '1')

    // Change theme with optimal timing
    setTimeout(() => {
      setTheme(otherTheme)
    }, 150)

    // Reset transition state
    setTimeout(() => {
      setIsTransitioning(false)
      document.documentElement.style.removeProperty('--theme-transition-active')

      // Cancel any ongoing animation
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }, 600)
  }, [mounted, otherTheme, setTheme, isTransitioning, animateProgress])

  // Cleanup animation on unmount
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return {
    isTransitioning,
    toggleTheme,
    currentTheme: resolvedTheme,
    otherTheme,
    transitionProgress,
  }
}
