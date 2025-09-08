# Internationalization (i18n) System

This project now includes a complete internationalization system with support for 3 languages:
- **English** (`en`) - Default language
- **Russian** (`ru`) - Standard Russian
- **Russian GenZ** (`ru-genz`) - Modern Russian with slang and GenZ terminology

## 🌐 Supported Languages

The i18n system supports the following locales:
- `en` - English (default)
- `ru` - Русский (Russian)
- `ru-genz` - Русский GenZ (Russian GenZ slang)

## 🚀 Features

### Language Switcher
- Styled language toggle button similar to the theme switcher
- Dropdown menu with all available languages
- Persistent language preference stored in localStorage
- Smooth transitions and hover effects

### URL-based Routing
- Default language (`en`): `/about`
- Russian: `/ru/about`
- Russian GenZ: `/ru-genz/about`

### Theme-aware Content
- Separate translations for light and dark modes
- Different styling and content for each theme
- Maintains the existing AboutLight and AboutDark structure

## 📁 File Structure

```
src/
├── i18n/
│   ├── index.ts              # Main i18n utilities and types
│   └── locales/
│       ├── en.ts             # English translations
│       ├── ru.ts             # Russian translations
│       └── ru-genz.ts        # Russian GenZ translations
├── components/
│   ├── LanguageToggle.tsx    # Language switcher component
│   ├── WithTranslations.astro # Translation wrapper component
│   ├── AboutLight.astro      # Updated with translations
│   └── AboutDark.astro       # Updated with translations
├── pages/
│   ├── about.astro           # Default English about page
│   ├── ru/
│   │   └── about.astro       # Russian about page
│   └── ru-genz/
│       └── about.astro       # Russian GenZ about page
└── lib/
    └── i18n-client.ts        # Client-side i18n utilities
```

## 🔧 How It Works

### 1. Translation Files
Each language has its own translation file with nested objects:

```typescript
// en.ts
export const en = {
  nav: {
    about: 'About',
    projects: 'Projects',
    uses: 'Uses'
  },
  about: {
    title: "I'm Maxim Birulia.",
    subtitle: "I live in Minsk, where I craft the future.",
    // ... more translations
  }
}
```

### 2. Using Translations in Components
Components receive a translation function `t` as a prop:

```astro
---
interface Props {
  t: (key: string) => string;
  lang: string;
}

const { t } = Astro.props;
---

<h1>{t('about.title')}</h1>
<p>{t('about.paragraph1')}</p>
```

### 3. Language Detection
The system automatically detects the current language from:
1. URL path (e.g., `/ru/about` → `ru`)
2. Stored preference in localStorage
3. Falls back to English as default

### 4. Language Switching
The `LanguageToggle` component handles language switching:
- Updates localStorage preference
- Navigates to the correct localized URL
- Maintains current page context

## 🎨 Styling

The language toggle uses the same styling system as the theme toggle:
- Rounded background with backdrop blur
- Responsive design (mobile/desktop)
- Dark mode support
- Smooth transitions and hover effects
- Dropdown menu with checkmark for current language

## 🔄 Adding New Languages

To add a new language:

1. **Create translation file**:
   ```typescript
   // src/i18n/locales/fr.ts
   export const fr = {
     nav: { /* translations */ },
     about: { /* translations */ },
     // ...
   }
   ```

2. **Update i18n configuration**:
   ```typescript
   // src/i18n/index.ts
   export const languages = {
     en: 'English',
     ru: 'Русский',
     'ru-genz': 'Русский GenZ',
     fr: 'Français', // Add new language
   }

   export const translations = {
     en,
     ru,
     'ru-genz': ruGenz,
     fr, // Add new translation
   }
   ```

3. **Update Astro config**:
   ```javascript
   // astro.config.mjs
   i18n: {
     locales: ['en', 'ru', 'ru-genz', 'fr'],
     // ...
   }
   ```

4. **Create localized pages**:
   ```
   src/pages/fr/about.astro
   ```

## 🌟 Russian GenZ Features

The Russian GenZ translation includes:
- Modern slang and internet terminology
- Anglicisms common in GenZ speech
- Casual, friendly tone
- Tech-savvy vocabulary mixing Russian and English

Examples:
- "создаю будущее" → "крафчу будущее" (craft the future)
- "инструменты" → "тулзы" (tools)
- "живу" → "чилю" (chill/live)
- "разрабатывая" → "девелопя" (developing)

## 📱 Responsive Design

The language switcher is fully responsive:
- **Desktop**: Icon button with dropdown
- **Mobile**: Same responsive behavior as theme toggle
- **Accessibility**: Screen reader support with proper ARIA labels

## 🚀 Performance

- Translations are statically imported (no runtime loading)
- Client-side language detection is cached
- Minimal JavaScript footprint
- SSG-friendly with pre-built localized routes

## 🔍 Testing

To test the i18n system:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Preview the site**:
   ```bash
   npm run preview
   ```

3. **Test URLs**:
   - English: `http://localhost:4321/about`
   - Russian: `http://localhost:4321/ru/about`
   - Russian GenZ: `http://localhost:4321/ru-genz/about`

4. **Test language switcher**:
   - Click the language icon in the header
   - Select different languages
   - Verify content changes and URLs update correctly

## 🎯 Future Enhancements

Possible improvements to consider:
- Add more pages (projects, uses, etc.)
- Implement RTL language support
- Add language-specific date/time formatting
- Include currency and number formatting
- Add automatic language detection based on browser locale
- Implement lazy loading for translation files