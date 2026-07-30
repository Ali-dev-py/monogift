---
name: Mono Gift Design System
colors:
  surface: '#f8f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f8f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f6'
  surface-container: '#edeef0'
  surface-container-high: '#e7e8ea'
  surface-container-highest: '#e1e2e4'
  on-surface: '#191c1e'
  on-surface-variant: '#434654'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f3'
  outline: '#737686'
  outline-variant: '#c3c5d7'
  surface-tint: '#1353d8'
  primary: '#003fb1'
  on-primary: '#ffffff'
  primary-container: '#1a56db'
  on-primary-container: '#d4dcff'
  inverse-primary: '#b5c4ff'
  secondary: '#9d4300'
  on-secondary: '#ffffff'
  secondary-container: '#fd761a'
  on-secondary-container: '#5c2400'
  tertiary: '#404a5d'
  on-tertiary: '#ffffff'
  tertiary-container: '#586275'
  on-tertiary-container: '#d4def5'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b5c4ff'
  on-primary-fixed: '#00174d'
  on-primary-fixed-variant: '#003dab'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb690'
  on-secondary-fixed: '#341100'
  on-secondary-fixed-variant: '#783200'
  tertiary-fixed: '#d9e3fa'
  tertiary-fixed-dim: '#bdc7dd'
  on-tertiary-fixed: '#121c2c'
  on-tertiary-fixed-variant: '#3d4759'
  background: '#f8f9fb'
  on-background: '#191c1e'
  surface-variant: '#e1e2e4'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  title-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  section-gap-desktop: 80px
  section-gap-mobile: 40px
  grid-margin-desktop: 64px
  grid-gutter: 24px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 24px
---

## Brand & Style
The design system is anchored in a **Corporate-Minimalist** aesthetic with a touch of **Luxury**. It targets a B2B and high-end B2C audience, emphasizing reliability, prestige, and seamless gifting experiences. The emotional response should be one of confidence and ease; the user should feel they are interacting with a premium concierge service rather than a generic retail platform.

The style utilizes generous whitespace to let high-quality product photography breathe, employing a "less is more" philosophy. Depth is created through subtle layering rather than heavy ornamentation, ensuring that the promotional products remain the focal point.

## Colors
The palette is designed to balance corporate authority with the excitement of gifting.
- **Primary Blue (#1A56DB):** Used for trust-building elements, secondary actions, and corporate identification.
- **Accent Orange (#F97316):** Reserved for high-conversion areas, primary calls-to-action, and "gift" highlights to evoke warmth and energy.
- **Dark Gray (#1F293A):** Applied to typography and iconography to ensure high legibility and a sophisticated "almost-black" finish.
- **Light Gray (#F3F4F6):** Used for subtle background layering to define sections without introducing heavy visual noise.

## Typography
The system uses **Inter** for English text to maintain a modern, systematic feel. For the Persian locale, **Vazirmatn** (Vazir) is the mandatory companion font, matched in optical weight and scale to Inter.

- **Headlines:** Use Bold and Semi-Bold weights to create a strong hierarchy.
- **Body Text:** Primarily uses Regular weight at 16px to ensure comfortable reading of product specifications.
- **Letter Spacing:** Headlines utilize a slight negative tracking (-0.02em) to appear tighter and more professional.
- **Alignment:** Given the bilingual nature, the layout must support seamless RTL (Right-to-Left) transitions for Persian.

## Layout & Spacing
This design system utilizes a **12-column Fixed Grid** for desktop (max-width 1280px) and a **4-column Fluid Grid** for mobile devices.

- **Section Spacing:** A generous 80px vertical rhythm is maintained between major content blocks to create a luxury, unhurried atmosphere.
- **Margins:** Desktop margins are set at 64px, while mobile margins scale down to 20px.
- **Grid Gutters:** A consistent 24px gutter ensures that product cards do not feel crowded.
- **Safe Areas:** Interactive elements should maintain a minimum 16px internal padding (stack-md) to ensure touch targets are accessible.

## Elevation & Depth
Depth is signaled through **Soft Ambient Shadows** and **Tonal Layering**.
- **Level 0 (Base):** White (#FFFFFF) or Light Gray (#F3F4F6) surfaces.
- **Level 1 (Cards):** White surface with a very soft, diffused shadow (0px 4px 20px rgba(31, 41, 58, 0.05)).
- **Level 2 (Dropdowns/Modals):** White surface with a more pronounced shadow (0px 10px 30px rgba(31, 41, 58, 0.1)).
- **Transitions:** Hover states on interactive cards should see a subtle "lift" effect, where the shadow deepens slightly and the element moves 2px upward.

## Shapes
The shape language is consistently **Rounded**, striking a balance between the precision of the corporate world and the friendliness of a gift provider.
- **Standard Radius:** 8px (0.5rem) for input fields, small buttons, and tags.
- **Container Radius:** 16px (1rem) for product cards and featured sections.
- **Pill Shapes:** Used exclusively for status chips (e.g., "In Stock") to contrast against the more rectangular product grid.

## Components
### Buttons
- **Primary:** Accent Orange (#F97316) background, White text. Bold weight. Hover state: darken to #EA580C.
- **Secondary:** Primary Blue (#1A56DB) background or outline. Used for "Add to Quote" or "View Catalog."
- **Tertiary/Ghost:** Dark Gray text with no background. Used for navigation and less critical actions.

### Cards
Product cards are the core component. They feature a 1:1 aspect ratio for images, an 8px radius, and a subtle Level 1 shadow. Typography within cards should be centered or start-aligned depending on the language.

### Input Fields
Inputs use the Light Gray (#F3F4F6) background with a 1px border that turns Primary Blue on focus. Labels are positioned above the field in Label-sm typography.

### Chips & Tags
Used for categories (e.g., "Tech Gifting," "Eco-Friendly"). These use a light tint of the Primary Blue with slightly darker text for high contrast and readability.

### Imagery & Icons
- **Icons:** Thin-stroke (2px) linear icons in Dark Gray. 
- **Photography:** High-resolution, lifestyle-oriented shots with soft lighting and neutral backgrounds to maintain the luxury aesthetic.