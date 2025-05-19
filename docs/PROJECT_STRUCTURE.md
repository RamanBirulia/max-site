# Project Structure Documentation

## Overview

This document outlines the architecture and structure of the Max-Site project, a personal website with theme-based content switching. The site has the unique feature of showing different content based on the active theme - professional/work-related content in light mode and personal/leisure content in dark mode, while maintaining the same layout and UI components.

## Next.js Fundamentals

### What is Next.js?

Next.js is a React framework for building full-stack web applications. It provides structure, features, and optimizations for your application while maintaining developer experience.

[Next.js Documentation](https://nextjs.org/docs)

### Basic Next.js App Structure

```
nextjs-app/
├── app/                 # App Router - newer routing system
│   ├── layout.tsx       # Root layout that applies to all pages
│   ├── page.tsx         # Home page route
│   ├── [route]/         # Route folder
│   │   └── page.tsx     # Page component for this route
├── public/              # Static files (images, fonts, etc.)
├── components/          # Shared React components
├── styles/              # CSS and styling files
├── lib/                 # Utility functions and shared code
├── next.config.js       # Next.js configuration file
├── package.json         # Project dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

### Key Next.js Concepts

1. **File-system Based Routing**: Next.js creates routes based on files and folders in the `app` directory.
2. **Server Components**: The default in App Router, allowing rendering on the server.
3. **Client Components**: Marked with `'use client'` for interactive components.
4. **Layouts**: Shared UI that wraps multiple pages.
5. **Data Fetching**: Multiple methods to fetch data in components.

## Max-Site Architecture

### Directory Structure

```
max-site/
├── app/                       # Page routes
│   ├── [page-name]/           # Specific page (e.g., about, projects)
│   │   ├── components/        # Components specific to this page
│   │   │   ├── light/         # Light theme components
│   │   │   ├── dark/          # Dark theme components
│   │   │   └── common/        # Shared components between themes
│   │   └── page.tsx           # Main page component
│   ├── layout.tsx             # Root layout
│   └── providers.tsx          # Context providers (including theme)
├── components/                # Shared components used across pages
│   ├── theme/                 # Theme-related components
│   │   └── ThemeContent.tsx   # HOC for theme-based content switching
│   └── [common components]    # Button, Card, Container, etc.
├── hooks/                     # Custom React hooks
│   └── useThemeVariant.ts     # Hook for accessing current theme
├── ui/                        # UI primitives and configurations
│   ├── components/            # Base UI components
│   └── theme.ts               # Theme constants and configuration
├── styles/                    # Global styles
├── lib/                       # Utility functions
└── docs/                      # Documentation
    └── PROJECT_STRUCTURE.md   # This file
```

## Theme Switching Architecture

### Core Components

#### 1. Theme System

The theme system consists of:

- **Theme Provider** (`app/providers.tsx`): Sets up the theme context using `next-themes`.
- **Theme Constants** (`ui/theme.ts`): Central location for theme-related constants.
- **Theme Hook** (`hooks/useThemeVariant.ts`): Custom hook that provides the current theme variant.

#### 2. Content Switching Mechanism

- **ThemeContent HOC** (`components/theme/ThemeContent.tsx`): Higher-Order Component that conditionally renders content based on the active theme.

### Explained Folder Structure

#### `/app`

The core of our Next.js application using the App Router. Each subfolder represents a route in the application.

**Why this structure?**: Next.js App Router uses file-system based routing, making it intuitive to understand the URL structure by looking at the folder structure.

#### `/app/[page-name]/components`

Page-specific components organized by theme variant.

**Why this structure?**: This separation allows us to:
1. Keep theme variants of the same page logically grouped together
2. Avoid overly long file names (e.g., `AboutDark.tsx` vs `dark/AboutContent.tsx`)
3. Isolate components that are only used on specific pages

#### `/components`

Shared components used across multiple pages.

**Why this structure?**: Promotes reusability and prevents duplication. Components here should be theme-aware or theme-agnostic.

#### `/components/theme`

Contains components specifically related to theme implementation.

**Why this structure?**: Isolates theme logic to make it easier to maintain and update.

#### `/hooks`

Custom React hooks, including our theme-related hooks.

**Why this structure?**: Separates reusable logic from components, following React best practices for custom hooks.

#### `/ui`

UI primitives and basic building blocks.

**Why this structure?**: Creating a dedicated UI folder helps separate:
1. Pure UI components (visual, presentational)
2. Business/feature components (functional, connected to data)

This improves maintainability and encourages better component composition.

## Implementation Details

### Theme Hook

```typescript
// hooks/useThemeVariant.ts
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
    if (!resolvedTheme) return
    
    setThemeVariant(
      resolvedTheme === 'dark' ? ThemeVariant.DARK : ThemeVariant.LIGHT
    )
  }, [resolvedTheme])

  return themeVariant
}
```

### Theme Content HOC

```typescript
// components/theme/ThemeContent.tsx
'use client'

import { ReactNode } from 'react'
import { ThemeVariant, useThemeVariant } from '@/hooks/useThemeVariant'

interface ThemeContentProps {
  light: ReactNode
  dark: ReactNode
}

export function ThemeContent({ light, dark }: ThemeContentProps) {
  const themeVariant = useThemeVariant()
  
  return (
    <>
      {themeVariant === ThemeVariant.LIGHT ? light : dark}
    </>
  )
}

export function withThemeContent<P extends object>(
  LightComponent: React.ComponentType<P>,
  DarkComponent: React.ComponentType<P>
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
```

### Page Implementation

```typescript
// app/about/page.tsx
import { Metadata } from 'next'
import { AboutContent as LightAboutContent } from './components/light/AboutContent'
import { AboutContent as DarkAboutContent } from './components/dark/AboutContent'
import { withThemeContent } from '@/components/theme/ThemeContent'

export const metadata: Metadata = {
  title: 'About',
  description: 'I'm Maxim Birulia, a software designer and leathercrafter.',
}

const AboutPageContent = withThemeContent(LightAboutContent, DarkAboutContent)

export default function AboutPage() {
  return <AboutPageContent />
}
```

## Best Practices

### Component Organization

1. **Theme-Specific Components**:
   - Place page-specific theme components in `/app/[page-name]/components/light` and `/app/[page-name]/components/dark`
   - Components that are used across multiple pages but are theme-specific should go in a designated theme-specific folder in `/components`

2. **Shared Components**:
   - Components used by both themes in a specific page: `/app/[page-name]/components/common`
   - Components used across multiple pages: `/components`
   - Basic UI building blocks: `/ui/components`

### Component Naming Conventions

1. **File Naming**:
   - Use PascalCase for component files: `AboutContent.tsx`
   - Use kebab-case for utility files: `theme-utils.ts`

2. **Component Naming**:
   - For theme-specific components, the context is clear from the folder structure, so no need to prefix with "Light" or "Dark"
   - For shared components that have theme variants, either:
     - Use the HOC pattern: `withThemeContent(LightComponent, DarkComponent)`
     - Use a prop: `<Component variant={ThemeVariant.LIGHT} />`

### When to Split vs. When to Parameterize

1. **Split into separate components when**:
   - Content is significantly different between themes
   - Structure diverges substantially
   - Maintenance is easier with separate files

2. **Use props/parameters when**:
   - Only minor changes (like text or colors) between themes
   - Structure remains consistent
   - Logic is identical

## Performance Considerations

1. **Code Splitting**:
   - Next.js handles route-based code splitting automatically
   - For large theme-specific components, consider using dynamic imports with `next/dynamic`

2. **Avoiding Unnecessary Rerenders**:
   - Use the `React.memo` pattern for components that don't need to rerender when theme changes

3. **Asset Loading**:
   - Consider conditionally loading theme-specific assets to avoid downloading unnecessary resources

## Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Learn Next.js](https://nextjs.org/learn) - An interactive course that teaches you Next.js fundamentals

## Conclusion

This project structure provides a clean, maintainable way to implement theme-based content switching while adhering to Next.js and React best practices. The separation of concerns between themes, pages, and components allows for a scalable architecture that can grow with the project's needs.