---
name: "SuryaCare Editorial Architecture"
description: "Minimalist Scandinavian architectural design system for SuryaCare Solutions, pairing warm stone surfaces, hairline borders, Solar Amber accents, and crisp editorial typography."
---

## Overview

SuryaCare Editorial Architecture is built for **SuryaCare Solutions**, a residential and commercial rooftop solar care and preventive maintenance service in India (Kharar, Punjab & Etawah, UP). The aesthetic draws from **Editorial Scandinavian Minimalism**—prioritizing generous whitespace, crisp `1px` hairline geometry, zero drop shadows, zero gradients, and calm, engineering-grade clarity.

The target audience includes Indian homeowners, housing societies, and commercial facility managers who view their rooftop solar plant as a long-term capital asset. The interface evokes trust, technical rigor, and quiet competence through tabular metrics, unhurried vertical rhythm, and documentary architectural photography.

---

## Colors

The palette is anchored in warm architectural stone (`#FAF9F6`) and pure paper (`#FFFFFF`) separated by `1px` hairline borders (`#E6E4DD`). Deep charcoal (`#14171A`) and warm slate gray (`#575E66`) handle typography, while **Solar Amber** (`#D97706`) drives primary actions and **Forest Green** (`#15803D`) communicates yield recovery and verified health states.

| Token | Hex | Role & Usage |
| :--- | :--- | :--- |
| `light-surface` (`surface`) | `#FAF9F6` | Primary warm-stone page canvas background |
| `light-surface-card` (`surface-card`) | `#FFFFFF` | Pure paper surface for elevated cards, calculator, and controls |
| `light-surface-muted` (`surface-muted`) | `#F3F1EC` | Muted warm gray surface for comparison panels, pills, and icon containers |
| `border-hairline` (`outline`) | `#E6E4DD` | Universal `1px` structural border separating surfaces |
| `light-on-surface` (`on-primary`) | `#14171A` | Primary editorial charcoal ink for headings and high-contrast text |
| `light-on-surface-variant` | `#575E66` | Warm slate gray for body copy, captions, and secondary labels |
| `solar-amber` (`primary`) | `#D97706` | Primary CTAs, active radio borders, eyebrow indicators, SuryaCare Standard top accent border (`4px`) |
| `solar-amber-hover` | `#B56100` | Hover state for primary Solar Amber buttons |
| `solar-amber-tint` | `#FFEDE3` | Active pill fill, Warranty Safe / AMC / Free badges, text selection highlight |
| `forest-green` (`secondary`) | `#15803D` | Verified health indicators, savings highlights, and positive efficiency metrics |
| `forest-green-tint` | `#ECFDF3` | Subtle tint for verified green status states |
| `light-on-secondary` | `#FFFFFF` | Foreground text on solid Forest Green badges |
| `error-red` | `#BA1A1A` | Validation and high-risk error feedback |

```yaml
colors:
  solar-amber: "#D97706"
  solar-amber-hover: "#B56100"
  solar-amber-tint: "#FFEDE3"
  forest-green: "#15803D"
  forest-green-tint: "#ECFDF3"
  border-hairline: "#E6E4DD"
  error-red: "#BA1A1A"
  light:
    primary: "#D97706"
    on-primary: "#14171A"
    secondary: "#15803D"
    on-secondary: "#FFFFFF"
    surface: "#FAF9F6"
    on-surface: "#14171A"
    surface-card: "#FFFFFF"
    surface-muted: "#F3F1EC"
    on-surface-variant: "#575E66"
    outline: "#E6E4DD"
```

---

## Typography

Typography pairs **Gelasio** (`600`) for authoritative editorial headlines with tight negative tracking, **PT Sans** (`400`, `700`) for crisp, legible body copy and UI labels, and **PT Mono** (`400`, `700`) with `tabular-nums` for INR pricing, kW capacities, registration IDs, and efficiency metrics.

### Font Families
- **Display & Headline (`font-display`, `font-headline`):** `"Gelasio", serif`
- **Title, Body & Label (`font-title`, `font-body`, `font-label`):** `"PT Sans", sans-serif`
- **Monospace (`font-mono`):** `"PT Mono", monospace` (always paired with `tabular-nums`)

### Type Scale (Desktop & Mobile Tokens)

| Token | Font Family | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Gelasio | `48px` | `600` | `54px` | `-1.2px` |
| `display-lg-mobile` | Gelasio | `32px` | `600` | `38px` | `-0.6px` |
| `headline-lg` | Gelasio | `36px` | `600` | `42px` | `-0.8px` |
| `headline-lg-mobile` | Gelasio | `28px` | `600` | `34px` | `-0.5px` |
| `headline-sm` | Gelasio | `22px` | `600` | `28px` | `-0.3px` |
| `title-md` | PT Sans | `18px` | `700` | `26px` | `-0.1px` |
| `body-lg` | PT Sans | `18px` | `400` | `28px` | `0px` |
| `body-md` | PT Sans | `15px` | `400` | `24px` | `0px` |
| `body-sm` | PT Sans | `14px` | `400` | `20px` | `0px` |
| `label-lg` | PT Sans | `15px` | `700` | `20px` | `0.1px` |
| `label-sm` | PT Sans | `12px` | `700` | `16px` | `0.8px` |
| `mono-lg` | PT Mono | `36px` | `700` | `42px` | `-0.5px` |
| `mono-lg-mobile` | PT Mono | `28px` | `700` | `34px` | `-0.3px` |
| `mono-sm` | PT Mono | `13px` | `400` | `18px` | `0px` |

---

## Layout & Spacing

The system uses a mobile-first responsive architecture bridging the `390px` mobile design and the `1280px` desktop design (`max-w-[1200px]` centered container).

### Spacing Tokens

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  card-pad: 32px
  section-gap: 120px
  page-margin: 40px
```

### Responsive Layout Rules (`<768px` Mobile vs. `lg:` Desktop)

| Region | Mobile (`<768px`) | Desktop (`lg:`) |
| :--- | :--- | :--- |
| **Container Margins** | `px-gutter-md` (`16px`) | `px-page-margin` (`40px`), `max-w-[1200px]` |
| **Vertical Rhythm** | `pt-gutter-xl` (`32px`), `pb-16` (`64px`), `gap-16` (`64px`) | `pt-section-gap` (`120px`), `pb-section-gap` (`120px`), `gap-section-gap` (`120px`) |
| **Top Nav** | Brand + `Calculate Quote` pill (`px-4 py-1.5`), `UDYAM REGISTERED` moved to hero eyebrow row | Brand + `UDYAM REGISTERED` pill on left; anchor links (`Why Clean?`, `Our Process`, `Pricing`) + `Calculate Quote` pill (`px-5 py-2`) on right |
| **Hero Section** | Single-column stack; full-width primary CTA + centered tertiary link; `display-lg-mobile` (`32px`) + `body-md` (`15px`) | 12-column asymmetric split (`lg:col-span-7` copy / `lg:col-span-5` photo); inline CTAs; `display-lg` (`48px`) + `body-lg` (`18px`) |
| **Section 2 (Why Clean)** | 1-column stack (`gap-gutter-md`), card padding `p-gutter-lg` (`24px`) | 3-column grid (`lg:grid-cols-3`, `gap-gutter-lg`), card padding `p-card-pad` (`32px`) |
| **Section 3 (Comparison)** | 1-column stack (`gap-gutter-lg`), card padding `p-gutter-lg` (`24px`) | 2-column side-by-side (`lg:grid-cols-2`, `gap-gutter-xl`), card padding `p-card-pad` (`32px`) |
| **Section 4 (Services)** | 1-column stack (`gap-gutter-lg`), card padding `p-gutter-lg` (`24px`) | 2x2 grid (`md:grid-cols-2`, `gap-gutter-xl`), card padding `p-card-pad` (`32px`) |
| **Section 5 (Calculator)** | Single-column card (`p-gutter-lg`), stacked summary price/savings, stacked form inputs | 12-column split (`lg:p-10`, `lg:col-span-6` controls with right hairline divider / `lg:col-span-6` summary & 2-column name/WhatsApp inputs) |
| **Footer** | Stacked 2-line company + location text with links below | Horizontal single-line flex bar (`justify-between`) |

---

## Elevation & Depth

Zero drop shadows, zero gradients, zero blur, and zero neon glows. Hierarchy is established strictly through surface contrast (`#FAF9F6` canvas vs `#FFFFFF` cards vs `#F3F1EC` muted comparison panels) and crisp `1px solid #E6E4DD` hairline borders.

---

## Shapes & Border Radius

```yaml
rounded:
  sm: 4px      # Checkboxes
  DEFAULT: 8px # Form inputs, size pills, primary CTA buttons
  md: 12px     # Nested photography, icon boxes, status overlays
  lg: 16px     # Primary editorial cards, hero container, calculator container
  full: 9999px # Pill badges and header secondary CTA
```

---

## Motion & Micro-interaction

Transitions are understated and immediate, affecting only `color`, `background-color`, and `border-color` within `150ms` (`ease-out`). Nothing bounces, floats, or loops.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
```

---

## Voice & Content Strategy

- **Tone of voice:** Direct, technical, and transparent. Avoids marketing hype in favor of verifiable physics and engineering facts (e.g., TDS levels, thermal shock, micro-cracks, kW yield recovery).
- **Capitalization:** Sentence case for all headings and descriptions; uppercase tracking (`tracking-wider` / `0.8px`) for technical eyebrow tags and registration pills (`UDYAM REGISTERED`).
- **Numbers & units:** Always use `tabular-nums` monospace (`PT Mono`) for INR pricing (`₹1,799 / yr`), percentages (`+22.4%`), and system capacities (`1–3 kW`).
