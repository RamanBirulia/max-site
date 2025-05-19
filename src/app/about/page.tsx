import { Metadata } from 'next'
import { AboutContent as LightAboutContent } from './components/light/AboutContent'
import { AboutContent as DarkAboutContent } from './components/dark/AboutContent'
import { withThemeContent } from '@/components/theme/ThemeContent'

export const metadata: Metadata = {
  title: 'About',
  description: `I'm Maxim Birulia, a software designer and leathercrafter.`,
}

const AboutPageContent = withThemeContent(LightAboutContent, DarkAboutContent)

export default function AboutPage() {
  return <AboutPageContent />
}
  return <AboutPageContent />
}
