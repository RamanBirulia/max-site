'use client'

import { ReactNode } from 'react'
import { ThemeVariant, useThemeVariant } from '@/hooks/useThemeVariant'

interface ThemeContentProps {
  light: ReactNode
  dark: ReactNode
}

export function ThemeContent({ light, dark }: ThemeContentProps) {
  const themeVariant = useThemeVariant()

  return <>{themeVariant === ThemeVariant.LIGHT ? light : dark}</>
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
