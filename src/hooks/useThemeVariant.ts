'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export enum ThemeVariant {
  LIGHT = 'light',
  DARK = 'dark'
}

export function useThemeVariant() {
  const { resolvedTheme } = useTheme()
  const [themeVariant, setThemeVariant] = useState<ThemeVariant>(ThemeVariant.LIGHT)
  
  useEffect(() => {
    // Default to light if theme is not yet determined (during SSR or initial load)
    if (!resolvedTheme) return
    
    setThemeVariant(
      resolvedTheme === 'dark' ? ThemeVariant.DARK : ThemeVariant.LIGHT
    )
  }, [resolvedTheme])

  return themeVariant
}