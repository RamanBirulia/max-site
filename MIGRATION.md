# Next.js to Astro Migration

This project has been successfully migrated from Next.js 14 (App Router) to Astro 4.0.

## What Changed

### Framework Migration
- **Removed**: Next.js 14, next-themes, @next/mdx
- **Added**: Astro 4.0 with React integration for interactive components
- **Build System**: Switched from Next.js build system to Astro's build system

### File Structure Changes
```
Old Next.js structure:          New Astro structure:
src/app/                   →    src/pages/
├── layout.tsx            →    src/layouts/BaseLayout.astro
├── page.tsx              →    src/pages/index.astro
├── about/page.tsx        →    src/pages/about.astro
├── projects/page.tsx     →    src/pages/projects.astro
├── uses/page.tsx         →    src/pages/uses.astro
├── thank-you/page.tsx    →    src/pages/thank-you.astro
├── not-found.tsx         →    src/pages/404.astro
└── feed.xml/route.ts     →    src/pages/rss.xml.js
```

### Component Architecture
- **Astro Components**: Static components converted to `.astro` files
- **React Islands**: Interactive components (Header, theme toggle) remain as React components with `client:load` directive
- **Hybrid Approach**: Best of both worlds - static generation with selective hydration

### Key Features Preserved
- ✅ Dark/Light theme switching
- ✅ Responsive design
- ✅ MDX support for articles
- ✅ RSS feed generation
- ✅ SEO optimization
- ✅ All existing pages and functionality
- ✅ TailwindCSS styling
- ✅ TypeScript support

### New Astro Features Added
- 🚀 **View Transitions**: Smooth page transitions
- 🚀 **Better Performance**: Static site generation with islands architecture
- 🚀 **Smaller Bundle Size**: Only hydrate interactive components
- 🚀 **Built-in Optimizations**: Image optimization, CSS bundling, etc.

## Getting Started

### Install Dependencies
```bash
npm install
# or
bun install
```

### Development
```bash
npm run dev
# or
bun run dev
```

### Build
```bash
npm run build
# or
bun run build
```

### Preview
```bash
npm run preview
# or
bun run preview
```

## Configuration

### Environment Variables
Update your environment variables:
- `NEXT_PUBLIC_SITE_URL` → Set your site URL in `astro.config.mjs`

### Site Configuration
Edit `astro.config.mjs` to configure:
- Site URL
- Integrations (MDX, React, Tailwind, Sitemap)
- Build settings

## Component Usage

### Astro Components
Most components are now Astro components (`.astro` files) for better performance:
```astro
---
// Component script (runs at build time)
import { Container } from '@/components/Container';
---

<Container>
  <h1>Static content</h1>
</Container>
```

### React Islands
Interactive components use the `client:load` directive:
```astro
---
import HeaderClient from '@/components/HeaderClient';
---

<HeaderClient client:load isHomePage={isHomePage} currentPath={currentPath} />
```

## Migration Benefits

### Performance Improvements
- **Faster Initial Load**: Only JavaScript for interactive components is loaded
- **Better Core Web Vitals**: Static generation with minimal JavaScript
- **Smaller Bundle Size**: Reduced JavaScript payload

### Developer Experience
- **Better Hot Reload**: Faster development builds
- **Clearer Architecture**: Separation of static and interactive concerns
- **Type Safety**: Full TypeScript support maintained

### SEO & Accessibility
- **Better SEO**: Static HTML generation by default
- **Improved Accessibility**: Less JavaScript means better compatibility
- **Faster Crawling**: Search engines can easily index static content

## Troubleshooting

### Common Issues

1. **Import Paths**: Ensure all imports use the `@/` alias correctly
2. **Client Components**: Interactive components need `client:load` directive
3. **Image Optimization**: Use Astro's built-in image optimization instead of Next.js Image

### Migration Checklist
- [x] Convert pages to Astro format
- [x] Update component imports
- [x] Configure Astro integrations
- [x] Set up RSS feed
- [x] Update build scripts
- [x] Configure TypeScript
- [x] Update ESLint/Prettier for Astro
- [x] Test all page routes
- [x] Test theme switching
- [x] Test responsive design

## Next Steps

1. **Add Articles**: Create `.mdx` files in `src/pages/articles/` directory
2. **Update RSS**: Configure RSS feed with actual blog posts
3. **Optimize Images**: Add optimized images for better performance
4. **Add More Interactivity**: Convert more components to React islands as needed
5. **Deploy**: Configure deployment for your hosting platform

## Resources

- [Astro Documentation](https://docs.astro.build/)
- [Astro React Integration](https://docs.astro.build/en/guides/integrations-guide/react/)
- [Astro Migration Guide](https://docs.astro.build/en/guides/migrate-to-astro/)