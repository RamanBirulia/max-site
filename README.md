# Max-Site: Professional & Personal Portfolio Website

A personal website with theme-based content switching - displaying professional content in light mode and personal/leisure content in dark mode.

## Project Overview

Max-Site is built with:
- [Next.js](https://nextjs.org/) - React framework for server-rendered applications
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [next-themes](https://github.com/pacocoursey/next-themes) - Theme management for Next.js

The project demonstrates an advanced theming architecture that conditionally renders different content based on the currently selected theme while maintaining the same layout structure.

## Getting Started

### Prerequisites

Make sure you have one of the following installed:
- [Bun](https://bun.sh) (recommended for faster installation and better performance)
- [Node.js](https://nodejs.org/) (v16 or newer)
- [npm](https://www.npmjs.com/) (v7 or newer)

### Installation

1. Clone the repository
```bash
git clone https://github.com/yourusername/max-site.git
cd max-site
```

2. Install dependencies
```bash
# With Bun (recommended)
bun install

# With npm
npm install
```

3. Create a `.env.local` file in the root of your project and set the `NEXT_PUBLIC_SITE_URL` variable:
```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Development

Run the development server:
```bash
# With Bun
bun dev

# With npm
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the website.

### Building for Production

```bash
# With Bun
bun run build

# With npm
npm run build
```

### Running Production Build Locally

```bash
# With Bun
bun start

# With npm
npm start
```

## Project Structure

This project follows a structured approach to theme-based content:

```
max-site/
├── src/
│   ├── app/              # Next.js App Router 
│   │   ├── [page-name]/  # Page routes
│   │   │   ├── components/
│   │   │   │   ├── light/ # Light theme components
│   │   │   │   └── dark/  # Dark theme components
│   ├── components/       # Shared components
│   │   └── theme/        # Theme-related components
│   ├── hooks/            # Custom React hooks
│   │   └── useThemeVariant.ts # Theme access hook
│   └── ui/               # UI primitives
├── docs/                 # Documentation
│   └── PROJECT_STRUCTURE.md # Detailed architecture docs
```

For a detailed explanation of the project structure and architecture, see the [PROJECT_STRUCTURE.md](./docs/PROJECT_STRUCTURE.md) document.

## Theming System

The project implements a dual-theme content system:

- **Light Theme**: Professional content (like a LinkedIn profile)
- **Dark Theme**: Personal/leisure content (hobbies, interests)

Each page can have two different content versions while maintaining the same structural layout.

## Key Packages

- `next` (v14.0.4): React framework for server-rendered applications
- `react` (v18.2.0): JavaScript library for building user interfaces
- `tailwindcss` (v4.1.4): Utility-first CSS framework
- `next-themes` (v0.2.1): Theme management for Next.js
- `typescript` (v5.3.3): Typed JavaScript
- `@headlessui/react` (v2.1.0): Unstyled UI components
- `clsx` (v2.1.0): Utility for constructing className strings
- `@mdx-js/react` (v3.0.0): JSX in Markdown for ambitious projects

## License

This project is licensed under the MIT License - see the LICENSE.md file for details.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial
- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - explore Tailwind's features
- [TypeScript Documentation](https://www.typescriptlang.org/docs/) - learn TypeScript

## Acknowledgements

This project was built upon the Spotlight template from Tailwind UI.