---
name: "StreamTips Design System"
description: "High-contrast black-and-white monochrome SaaS design system for StreamTips, a real-time creator tipping and live stream alert platform."
---

## Overview

StreamTips is built for live creators, gamers, and their communities. The visual language is **monochrome, crisp, and signal-focused**—pairing a deep obsidian black canvas (`#0A0A0A`) and elevated charcoal cards (`#141414`) with pure white (`#FFFFFF`) for primary creator actions, crisp silver (`#D4D4D4`) for live stream telemetry, and high-contrast grayscale pills for verified payouts and successful tips.

The interface avoids neon clutter, color noise, and heavy gradients. Hierarchy comes from deliberate monochrome surface elevation, 1px hairline borders, tabular numerals for INR (`₹`) amounts, and generous breathing room around charts, alert previews, and checkout controls.

## Colors

The palette uses a pure black-and-white achromatic scale with contrast-compliant container and foreground pairs for high-contrast SaaS workflows.

- **Obsidian Black (`#0A0A0A`):** Primary application canvas.
- **Card Surface (`#141414`):** Elevated surface for dashboard cards, tables, modals, and checkout panels.
- **Pure White Accent (`#FFFFFF` / `#E5E5E5`):** Primary brand accent for active navigation, focus rings, key highlights, and primary CTAs with `#0A0A0A` ink.
- **Silver Gray (`#D4D4D4`):** Secondary accent for live stream indicators, charts, and OBS browser-source controls.
- **Crisp White Status (`#F5F5F5`):** Monochrome confirmation for completed tips, live connection status, and settled payouts.

```yaml
colors:
  deep-navy: "#0A0A0A"
  card-surface: "#141414"
  vibrant-purple: "#E5E5E5"
  electric-blue: "#D4D4D4"
  success-green: "#FFFFFF"
  surface: "#0A0A0A"
  on-surface: "#FFFFFF"
  surface-container-low: "#101010"
  surface-container: "#141414"
  surface-container-high: "#1F1F1F"
  surface-container-highest: "#2A2A2A"
  on-surface-variant: "#A3A3A3"
  outline: "#525252"
  outline-variant: "#262626"
  primary: "#FFFFFF"
  on-primary: "#0A0A0A"
  primary-container: "#262626"
  on-primary-container: "#FFFFFF"
  secondary: "#D4D4D4"
  on-secondary: "#0A0A0A"
  secondary-container: "#1F1F1F"
  on-secondary-container: "#F5F5F5"
  success: "#FFFFFF"
  on-success: "#0A0A0A"
  success-container: "#1F1F1F"
  on-success-container: "#FFFFFF"
  warning: "#D4D4D4"
  on-warning: "#0A0A0A"
  warning-container: "#262626"
  on-warning-container: "#F5F5F5"
  error: "#E5E5E5"
  on-error: "#0A0A0A"
  error-container: "#262626"
  on-error-container: "#FFFFFF"
```

## Typography

StreamTips pairs **Space Grotesk** for display and section headings with **Inter** for UI controls, tables, and body copy, and **Geist Mono** for OBS browser-source URLs, transaction IDs, and currency alignment. All monetary values (`₹`) and metrics use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Space Grotesk"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Space Grotesk"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Space Grotesk"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Space Grotesk"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop dashboards use a fixed `260px` left navigation sidebar paired with a fluid main workspace (`max-w-[1440px]`). Public tipping and checkout experiences use a centered, conversion-focused container (`max-w-[1040px]` for tipping, `max-w-[880px]` for checkout). Mobile viewports collapse multi-column grids to single columns and tuck the dashboard sidebar into a responsive drawer trigger.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through stepped monochrome surfaces (`#0A0A0A` -> `#141414` -> `#1F1F1F`) paired with subtle 1px hairline borders (`outline-variant: #262626`) and soft ambient shadows (`0 8px 24px rgba(0, 0, 0, 0.45)`). Avoid harsh drop shadows or glowing effects.

## Shapes

Cards and primary panels use `12px` to `16px` rounded corners (`md` and `lg`) to feel modern and approachable, while inputs and compact buttons use `8px` (`DEFAULT`) and status pills use `full`.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are immediate and tactile. Button hovers and toggle switches complete in `120ms`, while drawers, modals, and live stream alert previews enter with a smooth `240ms` deceleration curve.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  alert-pop:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

Copy is direct, creator-friendly, and free of corporate buzzwords. Use sentence case for headings, buttons, and navigation items. Action labels name the outcome (`Copy Tipping URL`, `Send ₹500 Tip`, `Test Live Alert`). Format all currency in Indian Rupees (`₹`) with Indian comma grouping where applicable (`₹1,24,500`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table` — `table-standard`, `table-interactive`, `table-selectable`
