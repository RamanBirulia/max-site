'use client'

import { useEffect, useState } from 'react'
import { useThemeTransition } from '@/hooks/useThemeTransition'

interface RippleProps {
  x: number
  y: number
  size: number
}

function Ripple({ x, y, size }: RippleProps) {
  return (
    <span
      className="absolute animate-ping rounded-full bg-white/30 dark:bg-zinc-400/30"
      style={{
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        animationDuration: '0.6s',
        pointerEvents: 'none',
      }}
    />
  )
}

function SunIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M8 12.25A4.25 4.25 0 0 1 12.25 8v0a4.25 4.25 0 0 1 4.25 4.25v0a4.25 4.25 0 0 1-4.25 4.25v0A4.25 4.25 0 0 1 8 12.25v0Z" />
      <path d="M12.25 3v1.5M21.5 12.25H20M18.791 18.791l-1.06-1.06M18.791 5.709l-1.06 1.06M12.25 20.5V22M7.5 17.5l-1.06 1.06M6.5 12.25H5M7.5 6.5 6.44 5.44" />
    </svg>
  )
}

function MoonIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M17.25 16.22a6.937 6.937 0 0 1-9.47-9.47 7.451 7.451 0 1 0 9.47 9.47ZM12.75 7C17 7 17 2.75 17 2.75S17 7 21.25 7C17 7 17 11.25 17 11.25S17 7 12.75 7Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function AnimatedThemeToggle() {
  const { isTransitioning, toggleTheme, currentTheme, otherTheme } =
    useThemeTransition()
  const [mounted, setMounted] = useState(false)
  const [ripples, setRipples] = useState<RippleProps[]>([])

  useEffect(() => {
    setMounted(true)
  }, [])

  const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
    const button = event.currentTarget
    const rect = button.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    const size = Math.min(rect.width, rect.height) * 2

    const newRipple: RippleProps = { x, y, size }
    setRipples((prev) => [...prev, newRipple])

    // Remove ripple after animation
    setTimeout(() => {
      setRipples((prev) => prev.slice(1))
    }, 600)
  }

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    createRipple(event)
    toggleTheme()
  }

  if (!mounted) {
    return (
      <div className="h-10 w-14 animate-pulse rounded-full bg-white/90 dark:bg-zinc-800/90" />
    )
  }

  return (
    <button
      type="button"
      aria-label={`Switch to ${otherTheme} theme`}
      className="theme-toggle group relative overflow-hidden rounded-full bg-white/90 px-3 py-2 shadow-lg ring-1 shadow-zinc-800/5 ring-zinc-900/5 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95 dark:bg-zinc-800/90 dark:ring-white/10 dark:hover:ring-white/20"
      onClick={handleClick}
      disabled={isTransitioning}
    >
      {/* Ripple effects */}
      {ripples.map((ripple, index) => (
        <Ripple key={index} {...ripple} />
      ))}

      {/* Icon container with rotation animation */}
      <div className={`relative z-10 transition-all duration-500 ease-out`}>
        {/* Sun icon - visible in light mode */}
        <SunIcon
          className={`h-6 w-6 fill-zinc-100 stroke-zinc-500 transition-all duration-400 group-hover:fill-zinc-200 group-hover:stroke-zinc-700 ${
            currentTheme === 'dark'
              ? 'absolute scale-50 opacity-0'
              : 'relative scale-100 opacity-100'
          } [@media(prefers-color-scheme:dark)]:fill-teal-50 [@media(prefers-color-scheme:dark)]:stroke-teal-500 [@media(prefers-color-scheme:dark)]:group-hover:fill-teal-50 [@media(prefers-color-scheme:dark)]:group-hover:stroke-teal-600`}
        />

        {/* Moon icon - visible in dark mode */}
        <MoonIcon
          className={`h-6 w-6 fill-zinc-700 stroke-zinc-500 transition-all duration-400 ${
            currentTheme === 'light'
              ? 'absolute scale-50 opacity-0'
              : 'relative scale-100 opacity-100'
          } [@media_not_(prefers-color-scheme:dark)]:fill-teal-400/10 [@media_not_(prefers-color-scheme:dark)]:stroke-teal-500 [@media(prefers-color-scheme:dark)]:group-hover:stroke-zinc-400`}
        />
      </div>

      {/* Subtle glow effect during transition */}
      {isTransitioning && (
        <div className="absolute inset-0 animate-pulse rounded-full bg-gradient-to-r from-teal-400/20 to-blue-400/20" />
      )}
    </button>
  )
}
