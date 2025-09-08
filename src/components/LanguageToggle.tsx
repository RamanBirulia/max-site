'use client'

import { useEffect, useState } from 'react'
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react'
import clsx from 'clsx'

import {
  languages,
  getCurrentLanguage,
  setStoredLanguage,
  getLocalizedUrl,
  getPathnameWithoutLang,
  type Language
} from '@/i18n'



function getLanguageCode(lang: string): string {
  const codes: Record<string, string> = {
    'en': 'EN',
    'ru': 'RU',
    'ru-genz': 'GZ'
  }
  return codes[lang] || 'EN'
}

interface LanguageToggleProps {
  currentPath?: string
}

export default function LanguageToggle({ currentPath = '/' }: LanguageToggleProps) {
  const [currentLang, setCurrentLang] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const lang = (window as any).__CURRENT_LANG__ || 'en'
    setCurrentLang(lang)
  }, [])

  const handleLanguageChange = (newLang: Language) => {
    setStoredLanguage(newLang)
    setCurrentLang(newLang)

    const basePath = getPathnameWithoutLang(currentPath)
    const newUrl = getLocalizedUrl(basePath, newLang)

    // Navigate to new language URL
    window.location.href = newUrl
  }

  if (!mounted) return null

  return (
    <Popover className="relative">
      <PopoverButton className="group flex items-center justify-center rounded-full bg-white/90 px-2.5 xs:px-3 py-2 min-h-[2.5rem] shadow-lg ring-1 ring-zinc-900/5 backdrop-blur transition dark:bg-zinc-800/90 dark:ring-white/10 dark:hover:ring-white/20 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:ring-offset-0">
        <span className="text-sm font-medium text-zinc-800 transition group-hover:text-zinc-700 dark:text-zinc-200 dark:group-hover:text-zinc-100">
          {mounted ? getLanguageCode(currentLang) : 'EN'}
        </span>
        <span className="sr-only">Switch language</span>
      </PopoverButton>

      <PopoverBackdrop
        transition
        className="fixed inset-0 z-40 bg-zinc-800/40 backdrop-blur-sm duration-150 data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in dark:bg-black/80"
      />

      <PopoverPanel
        transition
        className="absolute right-0 top-full z-50 mt-3 w-48 origin-top-right rounded-2xl bg-white p-2 shadow-lg ring-1 ring-zinc-900/5 duration-150 data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:ease-out data-[leave]:ease-in dark:bg-zinc-900 dark:ring-zinc-800"
      >
        <div className="space-y-1">
          {Object.entries(languages).map(([langCode, langName]) => (
            <PopoverButton
              key={langCode}
              as="button"
              onClick={() => handleLanguageChange(langCode as Language)}
              className={clsx(
                'flex w-full items-center rounded-lg px-3 py-2 text-left text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:ring-offset-0',
                currentLang === langCode
                  ? 'bg-teal-500/10 text-teal-600 dark:bg-teal-400/10 dark:text-teal-400'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800'
              )}
            >
              <span className="flex-1">{langName}</span>
              {currentLang === langCode && (
                <svg
                  className="h-4 w-4 text-teal-500 dark:text-teal-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </PopoverButton>
          ))}
        </div>
      </PopoverPanel>
    </Popover>
  )
}
