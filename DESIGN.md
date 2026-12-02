---
name: Ersona Swim School
description: Single-light-theme Ersona editorial structure paired with deep pool-teal accents, Bricolage Grotesque display headings, Onest UI copy, and JetBrains Mono tabular metrics.
colors:
  white-canvas: "#FFFFFF"
  zinc-soft-band: "#F4F4F5"
  hairline-zinc: "#E4E4E7"
  obsidian-primary: "#121512"
  obsidian-card: "#181C18"
  heading-ink: "#09090B"
  body-zinc: "#52525B"
  pool-teal: "#0F766E"
  pool-teal-hover: "#115E59"
  pool-tint: "#F0FDFA"
  pool-aqua-dark: "#2DD4BF"
  status-success: "#047857"
  status-warning: "#B45309"
  status-danger: "#B91C1C"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', 'Onest', system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "'Bricolage Grotesque', 'Onest', system-ui, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Bricolage Grotesque', 'Onest', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "0em"
  body:
    fontFamily: "'Onest', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "0em"
  label:
    fontFamily: "'Onest', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.333
    letterSpacing: "0em"
  mono:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0em"
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.pool-teal}"
    textColor: "{colors.white-canvas}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "12px 24px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.pool-teal-hover}"
  button-contrast:
    backgroundColor: "{colors.obsidian-primary}"
    textColor: "{colors.white-canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "10px 16px"
    height: "44px"
  button-secondary:
    backgroundColor: "{colors.white-canvas}"
    textColor: "{colors.heading-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "10px 20px"
    height: "44px"
  card-package:
    backgroundColor: "{colors.white-canvas}"
    textColor: "{colors.heading-ink}"
    rounded: "{rounded.xl}"
    padding: "24px"
---

# Design System: Ersona Swim School

## Overview

**Creative North Star: "Architectural Poolside Ledger"**

Ersona Swim School pairs Ersona's single-light editorial studio canvas with a focused pool-teal operational palette, serving both public swim class discovery and dense four-role daily operations. White surfaces and hairline borders carry schedules, tuition grids, and attendance logs without shadows or decorative glass, while a deep obsidian contrast band and persistent portal sidebar anchor navigation and primary calls to action.

**Key Characteristics:**
- Single unified light surface alternating crisp white cards, `#F4F4F5` soft structural bands, and `#121512` obsidian contrast panels.
- High-contrast pool teal (`#0F766E`, 5.47:1 on white and with white ink) reserved strictly for primary actions, active selections, and key facts.
- Self-hosted variable fonts pairing `Bricolage Grotesque` headings with `Onest` interface prose and `JetBrains Mono` tabular numbers.

## Colors

### Primary
- **Deep Pool Teal** (`#0F766E`): Primary CTA fill, active sidebar tab, key pricing metadata, and focus outline (2px solid with 2px offset).
- **Pool Teal Hover** (`#115E59`): Hover state on primary buttons and high-contrast text on `#F0FDFA` tinted banners.
- **Pool Aqua Dark** (`#2DD4BF`): Active label and SVG wave accent exclusively on `#121512` obsidian surfaces.

### Neutral
- **White Canvas** (`#FFFFFF`): Root background, top navigation bar, and package/portal cards.
- **Soft Zinc Band** (`#F4F4F5`): Alternating public pricing band, portal workspace background, and nested metric panels.
- **Obsidian Primary** (`#121512`): Benefits contrast section, desktop portal sidebar, footer, and secondary contrast buttons.
- **Heading Ink** (`#09090B`): Primary display headings, prices, and table headings.
- **Body Zinc** (`#52525B`): Standard copy and secondary labels on both white and `#F4F4F5` backgrounds to hold >=7:1 contrast.

**The Single Light Ground Rule.** Never introduce a dark mode toggle or low-contrast `#71717A` labels on `#F4F4F5` surfaces; secondary prose on `#F4F4F5` stays `#52525B`.

## Typography

**Display Font:** `Bricolage Grotesque` (with `Onest` and system sans fallback)
**Body Font:** `Onest` (with system sans fallback)
**Label/Mono Font:** `JetBrains Mono` (tabular numerals enforced on prices, codes, session counts, and dates)

### Hierarchy
- **Display** (600, `3rem` / `48px` desktop, `1.12` line height): Public Hero H1 (`-0.025em` tracking).
- **Headline** (600, `2.25rem` / `36px`, `1.18` line height): Section headings on landing and portal titles (`1.5rem` inside Operate shell).
- **Title** (600, `1.25rem` / `20px`, `1.35` line height): Package names, card headings, and swimmer names.
- **Body** (400, `1rem` / `16px`, `1.625` line height): Explanations, training notes, and chat threads capped near `60ch–65ch`.
- **Mono** (600, `0.875rem` / `14px`, `1.4` line height): Tuition figures, `SWM-###` codes, expiration dates, and session slots.

## Layout

Public pages anchor inside a `1360px` centered container with `12px–16px` mobile and `32px` desktop gutters; authenticated portals switch to a `256px` sticky obsidian sidebar (`#121512`) on `lg` screens and a fixed bottom navigation bar on mobile (`< 1024px`) with `pb-24` clearance so fixed bars never overlap content. On Member and Coach views, mobile uses single-pane stacked cards with drill-down detail screens while desktop (`>= 1024px`) expands into distinct two-column master-detail and poolside check-in workspaces.

## Elevation & Depth

Surfaces remain flat at rest, separated by `1px` `#E4E4E7` hairline borders and `#FFFFFF` / `#F4F4F5` tonal contrast rather than drop shadows.

## Shapes

Cards and photo frames use `12px` corners (`rounded-xl`), interactive buttons and inputs use `8px` corners (`rounded-lg`), and compact status badges use `6px` (`rounded-md`).

## Components

### Buttons
- **Shape:** `8px` radius (`rounded-lg`), `cursor: pointer`, minimum `44px` height (`48px` for Hero/Login submit actions).
- **Primary:** Deep Pool Teal (`#0F766E`) fill with white `Onest` label (`12px 24px` padding), darkening to `#115E59` on hover.
- **Secondary:** White surface with `#D4D4D8` border and `#09090B` ink, shifting to `#F4F4F5` on hover.

### Cards / Containers
- **Corner Style:** `12px` (`rounded-xl`) with `1px solid #E4E4E7` border and `20px–24px` padding.

### Inputs / Fields
- **Style:** `44px–48px` height, `8px` radius, `1px solid #D4D4D8` border, paired with visible `<label for>` elements above every control.

### Navigation
- **Style:** Sticky single-row public header (`80px` tall) collapsing to compact language toggle plus `Menu` drawer under `1024px`; portal workspace uses `256px` obsidian left sidebar on desktop and bottom icon+label bar on mobile.

## Do's and Don'ts

### Do:
- **Do** pair every semantic status (`Aktif`, `Hampir Habis`, `Expired`) with both text and an icon rather than color alone.
- **Do** keep `44px` minimum height on every interactive button, tab, select, and footer link.
- **Do** keep tabular figures (`tabular-nums`) on all prices, meeting counters, and dates.

### Don't:
- **Don't** place kickers or eyebrow pills above headings.
- **Don't** use em dashes (`—`) or decorative emojis inside headings, buttons, or prose.
- **Don't** add dark mode toggles or fabricated testimonials/statistics.
