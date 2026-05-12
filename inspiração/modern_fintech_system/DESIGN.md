---
name: Modern Fintech System
colors:
  surface: '#12131a'
  surface-dim: '#12131a'
  surface-bright: '#383941'
  surface-container-lowest: '#0d0e15'
  surface-container-low: '#1a1b22'
  surface-container: '#1e1f26'
  surface-container-high: '#292931'
  surface-container-highest: '#33343c'
  on-surface: '#e3e1ec'
  on-surface-variant: '#c6c5d5'
  inverse-surface: '#e3e1ec'
  inverse-on-surface: '#2f3038'
  outline: '#908f9e'
  outline-variant: '#454653'
  surface-tint: '#bdc2ff'
  primary: '#bdc2ff'
  on-primary: '#131e8c'
  primary-container: '#818cf8'
  on-primary-container: '#101b8a'
  inverse-primary: '#4953bc'
  secondary: '#f5ff7d'
  on-secondary: '#2f3300'
  secondary-container: '#d7e404'
  on-secondary-container: '#5d6400'
  tertiary: '#f7bd3e'
  on-tertiary: '#402d00'
  tertiary-container: '#c08d00'
  on-tertiary-container: '#3e2b00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e0e0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000767'
  on-primary-fixed-variant: '#2f3aa3'
  secondary-fixed: '#dfed1a'
  secondary-fixed-dim: '#c3d000'
  on-secondary-fixed: '#1b1d00'
  on-secondary-fixed-variant: '#454a00'
  tertiary-fixed: '#ffdea3'
  tertiary-fixed-dim: '#f7bd3e'
  on-tertiary-fixed: '#261900'
  on-tertiary-fixed-variant: '#5d4200'
  background: '#12131a'
  on-background: '#e3e1ec'
  surface-variant: '#33343c'
typography:
  h1:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  data-table:
    fontFamily: workSans
    fontSize: 14px
    fontWeight: '450'
    lineHeight: '1'
    letterSpacing: -0.01em
  label:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1'
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  nav_width: 240px
---

## Brand & Style

This design system is built for high-performance fintech environments where data density and clarity are paramount. The aesthetic is a fusion of **Minimalism** and **Modern Corporate** styles, heavily influenced by the utilitarian elegance of Linear and the developer-centric precision of Vercel.

The personality is disciplined, technical, and dependable. It avoids unnecessary decoration, instead using subtle borders and intentional whitespace to create hierarchy. The user experience should feel "mechanical"—fast, responsive, and predictable—catering to professional users who navigate complex financial datasets and require immediate visual feedback.

## Colors

The system utilizes a dual-mode palette optimized for long-session readability. 

- **Primary Brand:** An Indigo accent provides a tech-forward signature without overwhelming the data.
- **Data Status:** Semantic colors (Positive, Negative, Warning, Info) are used strictly for status indicators and trend lines to maintain their cognitive signal strength.
- **Neutrals:** A sophisticated range of grays manages the depth of the UI. In dark mode, we use "near-black" (#09090B) rather than pure black to reduce eye strain and allow for subtle border definition.
- **Accents:** Borrowing from the brand profile, an occasional "Acid Yellow" (#E4F222) can be used for high-priority focus states or promotional callouts, used sparingly to maintain the professional tone.

## Typography

The typography system prioritizes legibility in data-dense environments.

- **Sans-Serif (Inter):** Used for all UI chrome, headings, and descriptive text. It is optimized for screen rendering and maintains clarity at small sizes.
- **Monospace (Work Sans / Berkeley Mono):** All numeric values, currency, and timestamps must use a monospaced or tabular-lining font. This ensures that columns of numbers align vertically in tables, allowing users to scan and compare values instantly.
- **Weights:** Use Semi-bold (600) for headings and Medium (500) for labels to create a clear visual hierarchy against the Regular (400) body text.

## Layout & Spacing

This design system employs a **Fluid Grid** with a fixed side navigation model for desktop environments.

- **Rhythm:** A strict 4px base unit governs all dimensions. Use 16px (md) for standard guttering and 24px (lg) for major section margins.
- **Desktop:** A fixed 240px sidebar houses primary navigation. The main content area expands to fill the remaining width, utilizing a max-width container of 1440px for readability on ultra-wide displays.
- **Data Density:** In data tables, vertical padding is reduced to 8px (sm) to maximize information density, while card containers utilize 24px (lg) padding to provide visual breathing room.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Low-contrast Outlines** rather than heavy shadows.

- **The Ground:** The primary background (#FAFAFA / #09090B) acts as the foundation.
- **The Surface:** Cards and content containers use a secondary background color and a 1px border. The border opacity is kept low (12-15%) to define edges without creating visual noise.
- **Elevation:** Modals and dropdowns use a subtle shadow (`0 1px 3px rgba(0,0,0,0.08)`) to lift them slightly above the interface.
- **Interaction:** Hover states are indicated by a shift in background color (e.g., to `Background Subtle`) rather than an increase in shadow depth, keeping the interface feeling flat and modern.

## Shapes

The shape language is precise and geometric. 

- **Standard Elements:** Buttons, input fields, and cards use a **8px (0.5rem)** radius to balance professional rigor with modern softness.
- **Large Components:** Modals and major overlays use a **12px (0.75rem)** radius to distinguish them from the underlying layout.
- **Status Indicators:** Badges, tags, and pills utilize a **999px** full-round radius. This distinct shape makes them immediately identifiable as interactive or status-based metadata.

## Components

### Buttons
- **Primary:** Solid Accent background with White text (Light) or Dark Primary text (Dark). 8px radius.
- **Secondary:** Transparent background with 1px border and Text Primary.
- **Ghost:** No border or background until hover. Used for low-priority actions in toolbars.

### Input Fields
- **Architecture:** 1px border, 8px radius, Background Card. 
- **Focus State:** Border color shifts to Accent with a 2px outer glow (ring) of the Accent color at 20% opacity.
- **Typography:** 14px Inter for labels, 14px Monospace for numeric inputs.

### Data Tables
- **Header:** Background Subtle, 12px uppercase labels, 1px bottom border.
- **Rows:** 1px bottom border, hover state changes background to Background Subtle.
- **Cells:** Use monospaced font for all numerical data. Align currency to the right.

### Cards
- **Construction:** Background Card, 1px border, 8px radius.
- **Spacing:** Always 24px internal padding.

### Navigation
- **Sidebar:** Fixed 240px. Items have an 8px radius and use Text Secondary. Active state uses Background Subtle and Text Primary with a 2px vertical Accent line on the left.