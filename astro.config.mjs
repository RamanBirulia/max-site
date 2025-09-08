import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import tailwind from '@astrojs/tailwind'
import sitemap from '@astrojs/sitemap'
import rehypePrism from '@mapbox/rehype-prism'
import remarkGfm from 'remark-gfm'

// https://astro.build/config
export default defineConfig({
  site: 'https://example.com', // Replace with your actual site URL
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru', 'ru-genz'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  integrations: [
    mdx({
      remarkPlugins: [remarkGfm],
      rehypePlugins: [rehypePrism],
      shikiConfig: {
        theme: 'github-dark',
        wrap: true,
      },
    }),
    react(),
    tailwind(),
    sitemap(),
  ],
  markdown: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypePrism],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
  vite: {
    optimizeDeps: {
      exclude: ['@mapbox/rehype-prism'],
    },
  },
})
