# ThemeAwareContent Component

A reusable Astro component that allows you to display different content based on the current theme (light/dark mode). This component works seamlessly with Astro's view transitions and provides robust theme switching functionality.

## Features

- **Component-based content**: Pass different components for light and dark themes
- **Slot-based content**: Use slots to define inline content for each theme
- **Reliable theme detection**: Works with Astro view transitions and page navigation
- **Event-driven updates**: Responds to theme changes from anywhere in the application
- **Automatic cleanup**: Properly handles cleanup during page transitions

## Usage

### Method 1: Component-based Content

```astro
---
import ThemeAwareContent from '@/components/ThemeAwareContent.astro';
import LightContent from '@/components/LightContent.astro';
import DarkContent from '@/components/DarkContent.astro';
---

<ThemeAwareContent 
  lightComponent={LightContent} 
  darkComponent={DarkContent} 
/>
```

### Method 2: Slot-based Content

```astro
---
import ThemeAwareContent from '@/components/ThemeAwareContent.astro';
---

<ThemeAwareContent>
  <div slot="light" class="bg-white text-black p-4">
    <h2>Light Theme Content</h2>
    <p>This content is only visible in light mode.</p>
  </div>

  <div slot="dark" class="bg-gray-800 text-white p-4">
    <h2>Dark Theme Content</h2>
    <p>This content is only visible in dark mode.</p>
  </div>
</ThemeAwareContent>
```

### Method 3: Mixed Usage

```astro
---
import ThemeAwareContent from '@/components/ThemeAwareContent.astro';
import LightHeader from '@/components/LightHeader.astro';
import DarkHeader from '@/components/DarkHeader.astro';
---

<ThemeAwareContent 
  lightComponent={LightHeader} 
  darkComponent={DarkHeader}
  class="mb-8"
>
  <div slot="light" class="light-footer">
    <p>Light theme footer content</p>
  </div>

  <div slot="dark" class="dark-footer">
    <p>Dark theme footer content</p>
  </div>
</ThemeAwareContent>
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `lightComponent` | Astro Component | No | Component to render in light theme |
| `darkComponent` | Astro Component | No | Component to render in dark theme |
| `class` | string | No | CSS classes to apply to the wrapper div |

## Slots

| Slot | Description |
|------|-------------|
| `light` | Content to display only in light theme |
| `dark` | Content to display only in dark theme |

## How It Works

1. **Theme Detection**: The component monitors the `dark` class on the document element
2. **Content Switching**: Shows/hides content based on the current theme
3. **Event Listening**: Responds to:
   - MutationObserver changes on document class
   - Custom `theme-changed` events
   - Astro view transition events
   - Page visibility changes
4. **Cleanup**: Properly removes event listeners during page transitions

## Integration with Theme Toggle

The component automatically works with any theme toggle implementation that:
- Adds/removes the `dark` class on `document.documentElement`
- Dispatches a `theme-changed` custom event (optional, but recommended for better reliability)

Example theme toggle integration:
```javascript
function toggleTheme() {
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  document.documentElement.classList.toggle('dark', newTheme === 'dark');
  
  // Dispatch event for ThemeAwareContent components
  window.dispatchEvent(new CustomEvent('theme-changed', {
    detail: { theme: newTheme }
  }));
}
```

## Best Practices

1. **Use semantic content**: Make sure light and dark content serve the same purpose
2. **Consistent styling**: Maintain visual hierarchy between light and dark variants
3. **Performance**: For complex content, prefer component-based over slot-based approach
4. **Accessibility**: Ensure both theme variants meet accessibility standards
5. **Testing**: Test navigation between pages to ensure content switches work properly

## Troubleshooting

### Content not switching after navigation
- Ensure you're using Astro's view transitions properly
- Check that the theme toggle dispatches `theme-changed` events
- Verify the `dark` class is properly applied to `document.documentElement`

### Performance issues
- For heavy content, use component-based approach instead of slots
- Consider lazy loading for complex theme-specific components

### Styling conflicts
- Use specific class names to avoid CSS conflicts between light/dark content
- Ensure Tailwind's dark mode is configured correctly