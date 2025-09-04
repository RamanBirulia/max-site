'use client'

import { ReactNode, useState, useEffect } from 'react'
import { ThemeVariant, useThemeVariant } from '@/hooks/useThemeVariant'

interface ThemeContentProps {
  light: ReactNode
  dark: ReactNode
}

export function ThemeContent({ light, dark }: ThemeContentProps) {
  const themeVariant = useThemeVariant()
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [previousTheme, setPreviousTheme] = useState(themeVariant)

  useEffect(() => {
    if (previousTheme !== themeVariant) {
      setIsTransitioning(true)

      const timer = setTimeout(() => {
        setIsTransitioning(false)
        setPreviousTheme(themeVariant)
      }, 200)

      return () => clearTimeout(timer)
    }
  }, [themeVariant, previousTheme])

  const currentContent = themeVariant === ThemeVariant.LIGHT ? light : dark

  return (
    <div
      className={`transition-all duration-400 ease-out ${
        isTransitioning ? 'scale-[0.99] opacity-90' : 'scale-100 opacity-100'
      }`}
    >
      {currentContent}
    </div>
  )
}

/**
 * HOC that wraps a page component to show different content based on theme
 */
export function withThemeContent<P extends object>(
  LightComponent: React.ComponentType<P>,
  DarkComponent: React.ComponentType<P>,
) {
  return function ThemeContentWrapper(props: P) {
    return (
      <ThemeContent
        light={<LightComponent {...props} />}
        dark={<DarkComponent {...props} />}
      />
    )
  }
}
