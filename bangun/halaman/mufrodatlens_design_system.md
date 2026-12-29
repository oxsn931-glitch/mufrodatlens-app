---
name: "MufrodatLens"
description: "A joyful, kid-friendly Arabic vocabulary scanner design system pairing cheerful teal, sunny amber, and playful indigo accents with rounded Nunito and crisp Amiri typography."
---

## Overview

MufrodatLens is a mobile-first Arabic vocabulary (*mufrodat*) camera scanner built for school children, beginners, and adult learners. The interface combines playful, colorful clarity with real-time YOLO object detection so learning Arabic words feels inviting and fun.

The visual language follows a **Playful Scholar** approach: soft sky-tinted off-white surfaces, cheerful teal primary actions, sunny amber highlights, playful indigo badges, and soft rounded corners. Arabic script remains a clear focal point, rendered in classic *Naskh* proportions with full *harakat* legibility.

## Colors

The palette pairs a cheerful Teal primary (`#1B6968` / `#A8EFEC`) with a Sunny Amber secondary (`#865400` / `#FFDDB8`) and Playful Indigo tertiary (`#4A4BD7` / `#7073FF`) on soft sky-white surfaces (`#F8F9FF`).

- **Primary:** Cheerful teal for primary actions, active navigation states, and YOLO detection highlights.
- **Secondary:** Sunny amber for saved vocabulary stars, confidence accents, and learning milestones.
- **Tertiary:** Playful indigo for category chips and interactive highlights.
- **Surfaces:** Soft sky-tinted tonal tiers (`surface`, `surface-container-low`, `surface-container`) for a light, approachable feel.

```yaml
colors:
  accent: "#F59E0B"
  success: "#0F766E"
  warning: "#B45309"
  light:
    primary: "#0F766E"
    on-primary: "#FFFFFF"
    primary-container: "#99F6E4"
    on-primary-container: "#064E3B"
    secondary: "#B45309"
    on-secondary: "#FFFFFF"
    secondary-container: "#FDE68A"
    on-secondary-container: "#78350F"
    tertiary: "#5B21B6"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#E0E7FF"
    on-tertiary-container: "#312E81"
    error: "#B91C1C"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#7F1D1D"
    background: "#E0F4F5"
    on-background: "#0F3554"
    surface: "#E0F4F5"
    surface-dim: "#BFE7EA"
    surface-bright: "#EDF9FA"
    surface-container-lowest: "#FFFDF4"
    surface-container-low: "#FFF6DF"
    surface-container: "#D4F0F2"
    surface-container-high: "#C6E8EC"
    surface-container-highest: "#B8E0E5"
    on-surface: "#0F3554"
    surface-variant: "#FFE8B3"
    on-surface-variant: "#334E68"
    outline: "#4A6B82"
    outline-variant: "#93C5D6"
    inverse-surface: "#0F3554"
    inverse-on-surface: "#E0F4F5"
    inverse-primary: "#5EEAD4"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#9BD0CE"
    on-primary: "#0D4847"
    primary-container: "#255A59"
    on-primary-container: "#B8EDEB"
    secondary: "#FFB95F"
    on-secondary: "#5C3800"
    secondary-container: "#563400"
    on-secondary-container: "#FFAF40"
    tertiary: "#9093FF"
    on-tertiary: "#080079"
    tertiary-container: "#7073FF"
    on-tertiary-container: "#000000"
    error: "#FA746F"
    on-error: "#490006"
    error-container: "#871F21"
    on-error-container: "#FF9993"
    background: "#000F21"
    on-background: "#D7E6FF"
    surface: "#000F21"
    surface-dim: "#000F21"
    surface-bright: "#002D53"
    surface-container-lowest: "#000000"
    surface-container-low: "#00142A"
    surface-container: "#001A34"
    surface-container-high: "#00203E"
    surface-container-highest: "#002749"
    on-surface: "#D7E6FF"
    surface-variant: "#002749"
    on-surface-variant: "#8AADDC"
    outline: "#5477A4"
    outline-variant: "#244A73"
    inverse-surface: "#F8F9FF"
    inverse-on-surface: "#46566C"
    inverse-primary: "#336766"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Typography pairs **Nunito** for friendly, rounded Latin UI labels and Indonesian translations, **Amiri** for authoritative Arabic script with clear *harakat* diacritics, and **JetBrains Mono** for YOLO confidence scores and technical metadata.

```yaml
typography:
  display-lg:
    fontFamily: "Nunito"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Nunito"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  arabic-display:
    fontFamily: "Amiri"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: 0px
  arabic-display-mobile:
    fontFamily: "Amiri"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: 0px
  arabic-lg:
    fontFamily: "Amiri"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Nunito"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Nunito"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

A mobile-first fluid layout (`390px` base) built on a strict `4px` / `8px` spacing rhythm. The camera viewfinder occupies the upper viewport, with an elevated description sheet ("Kolom Keterangan") anchored above the persistent bottom navigation bar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface-container-lowest` cards over `surface-container-low` sheets) paired with friendly `1px` `outline-variant` borders and soft ambient shadows on floating camera overlays and the bottom description sheet.

## Shapes

**Playful Scholar** geometry: soft, kid-friendly `16px` corners for cards and interactive containers, `24px` for the top corners of the bottom description sheet, `14px` for action buttons, and `9999px` for status pills and audio playback controls.

```yaml
rounded:
  sm: 8px
  DEFAULT: 14px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and responsive. Button presses and audio waveform states respond in `100ms`, while the slide-over sidebar drawer and description sheet transitions decelerate smoothly over `240ms`.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, encouraging, and academic yet approachable for both school students and adult learners. Written in natural Indonesian with accurate Arabic *mufrodat* and *harakat*.
- **Capitalisation:** Sentence case for descriptions and hints; Title Case for navigation labels and section headers.
- **Terminology:** Use *Mufrodat* for vocabulary items, *Putar Pelafalan* for audio playback, *Simpan* for bookmarking, and *Akurasi Deteksi* for YOLO confidence metadata.
- **Button labels:** Action-oriented verbs (*Putar Audio*, *Simpan Mufrodat*, *Scan Ulang*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Drawer** → `@components/drawer.html` — `drawer-left`
