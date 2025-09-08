'use client'

import { useEffect, useState } from 'react'
import { ContainerInner, ContainerOuter } from '@/components/Container'
import { useTranslations, type Language } from '@/i18n'

export default function FooterClient() {
  const [currentLang, setCurrentLang] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const lang = (window as any).__CURRENT_LANG__ || 'en'
    setCurrentLang(lang)
  }, [])

  const { t } = useTranslations(mounted ? currentLang : 'en')

  // Helper function to generate localized URLs
  const getLocalizedHref = (path: string) => {
    if (!mounted || currentLang === 'en') return path
    return `/${currentLang}${path}`
  }

  if (!mounted) return null

  return (
    <footer className="mt-32 flex-none">
      <ContainerOuter>
        <div className="border-t border-zinc-100 pt-10 pb-16 dark:border-zinc-700/40">
          <ContainerInner>
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                <a href={getLocalizedHref("/about")} className="transition hover:text-teal-500 dark:hover:text-purple-400">
                  {t('footer.about')}
                </a>
                <a href={getLocalizedHref("/projects")} className="transition hover:text-teal-500 dark:hover:text-purple-400">
                  {t('footer.projects')}
                </a>
                <a href={getLocalizedHref("/uses")} className="transition hover:text-teal-500 dark:hover:text-purple-400">
                  {t('footer.uses')}
                </a>
              </div>
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                &copy; {new Date().getFullYear()} Maxim Birulia. {t('footer.copyright')}
              </p>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
