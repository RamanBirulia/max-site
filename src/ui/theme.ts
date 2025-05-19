export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system'
}

export type ThemeVariant = Theme.LIGHT | Theme.DARK

export const THEME_ATTRIBUTE = 'class'

export const DEFAULT_THEME = Theme.SYSTEM

export const isTheme = (value: unknown): value is Theme => {
  return typeof value === 'string' && Object.values(Theme).includes(value as Theme)
}