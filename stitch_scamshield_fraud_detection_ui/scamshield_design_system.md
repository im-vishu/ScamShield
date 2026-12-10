---
name: "ScamShield — Digital Trust & Fraud Prevention"
description: "A clean, high-trust cybersecurity SaaS design system combining Stripe-like clarity, Linear-grade precision, and accessible WCAG 2.2 AA risk communication."
---

## Overview

ScamShield is an AI-powered digital safety assistant designed to help everyday users—from college students and job seekers to senior citizens and small business owners—identify suspicious SMS, WhatsApp messages, emails, and fake job offers before they click.

The design system embodies **quiet authority, immediate clarity, and approachable protection**. It avoids alarmist "hacker" tropes, neon glows, or cluttered dashboards in favor of generous whitespace, crisp 1px borders, legible typography, and unmistakable semantic risk states paired with plain-language guidance.

- **Brand Personality:** Trustworthy, intelligent, calm, accessible, and protective.
- **Design Style:** Modern Minimalist SaaS (light-first with optional dark mode support), built on an 8px grid with subtle elevation and accessible semantic indicators.
- **Primary Audience:** Non-technical internet users, mobile-first Indian users, and global users needing fast, zero-jargon scam verification.

## Colors

ScamShield pairs **Primary Navy (`#0F172A`)** for authoritative structure and primary text with **Primary Teal (`#0D9488`)** and **Secondary Teal (`#14B8A6`)** for protective intelligence and interactive focus. Surfaces use crisp white (`#FFFFFF`) over a cool slate canvas (`#F8FAFC`) separated by subtle `#E2E8F0` borders.

Semantic risk levels—**Low Risk (`#16A34A`)**, **Suspicious Risk (`#D97706`)**, **High Risk (`#DC2626`)**, and **Information (`#2563EB`)**—are never used decoratively and are always paired with accessible container tints, text labels, and icons so risk is never communicated by color alone.

```yaml
colors:
  primary-navy: "#0F172A"
  primary-teal: "#0D9488"
  secondary-teal: "#14B8A6"
  low-risk: "#16A34A"
  suspicious-risk: "#D97706"
  high-risk: "#DC2626"
  information: "#2563EB"
  teal-tint: "#F2FFFC"
  teal-border: "#89F5E7"
  teal-deep: "#006A61"
  on-teal-deep: "#FFFFFF"
  low-risk-bg: "#F6FFF1"
  on-low-risk-bg: "#005320"
  low-risk-border: "#7FFC97"
  suspicious-risk-bg: "#FFEDE3"
  on-suspicious-risk-bg: "#6E3900"
  suspicious-risk-border: "#FFDCC3"
  high-risk-bg: "#FFEDEA"
  on-high-risk-bg: "#93000B"
  high-risk-border: "#FFDAD6"
  info-bg: "#EEF0FF"
  on-info-bg: "#003EA8"
  info-border: "#DBE1FF"
  light:
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#FFFFFF"
    on-surface: "#0F172A"
    surface-subtle: "#F1F5F9"
    on-surface-subtle: "#334155"
    primary: "#006A61"
    on-primary: "#FFFFFF"
    secondary: "#0F172A"
    on-secondary: "#FFFFFF"
    muted: "#64748B"
    border: "#E2E8F0"
    border-strong: "#CBD5E1"
  dark:
    background: "#0B1120"
    on-background: "#F8FAFC"
    surface: "#0F172A"
    on-surface: "#F8FAFC"
    surface-subtle: "#1E293B"
    on-surface-subtle: "#CBD5E1"
    primary: "#14B8A6"
    on-primary: "#00201D"
    secondary: "#E2E8F0"
    on-secondary: "#0F172A"
    muted: "#94A3B8"
    border: "#1E293B"
    border-strong: "#334155"
```

## Typography

ScamShield uses **Plus Jakarta Sans** for headings to convey modern SaaS confidence and geometric clarity, paired with **Inter** for body copy, UI controls, and long-form guidance. **Noto Sans Devanagari** is included in the typography system for Hindi and Hinglish interface/message support.

All display and headline tokens larger than `32px` include a `-mobile` counterpart (`<= 32px`) for 390px viewports. Numeric indicators, timestamps, and character counters use `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.35px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.2px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  body-hindi:
    fontFamily: "Noto Sans Devanagari"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
```

## Layout & Spacing

The layout uses a **12-column responsive grid** on desktop (`max-width: 1280px` centered within `1440px` reference viewports) and collapses cleanly to a **single-column fluid layout** on mobile (`390px`) and **2-column adaptive grid** on tablet (`768px`). All spacing adheres strictly to an **8px grid system** (with a `4px` half-step for tight inline icon-to-label alignment).

- **Desktop (`>= 1024px`):** `24px`–`32px` page gutters, `64px`–`96px` vertical section spacing, `24px` card padding.
- **Mobile (`390px`):** `16px` horizontal page margins, `40px`–`48px` vertical section spacing, `16px`–`20px` card padding, touch targets minimum `44px` height.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin-mobile: 16px
  page-margin-desktop: 32px
```

## Elevation & Depth

ScamShield uses **crisp 1px structural borders (`#E2E8F0`)** as the primary separation mechanism, paired with **soft, diffused ambient shadows** only on elevated interactive cards (such as the primary Message Scanner card, Risk Assessment summary card, and modal dialogs). No heavy drop shadows, no dark neon glows, and no excessive glassmorphism (`backdrop-blur` is avoided on cards).

## Shapes

Corners are approachable and modern, scaling proportionally with container size:
- `sm (4px)` for inline highlighted scam phrases and small tags
- `DEFAULT (8px)` for buttons, inputs, and alert banners
- `md (12px)` for cards, textareas, and navigation dropdowns
- `lg (16px)` for hero product previews and primary scanner panels
- `full (9999px)` for status pills, risk badges, and language toggles

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, purposeful, and respects `prefers-reduced-motion`. Interactive controls respond within `120ms` (`state-change`), while analysis overlays and modals enter smoothly over `220ms` (`surface-enter`). Only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of Voice:** Calm, reassuring, clear, and non-judgmental. Never blame the user or use fear-mongering language. Explain *why* a message is risky in plain English (and Hindi).
- **Capitalisation:** Title Case for primary navigation links and key CTAs (`Scan a Message`, `Report Cybercrime`); Sentence case for body copy, warning explanations, and checklist items.
- **Terminology:** Always use "Risk Level" (`High Risk`, `Suspicious`, `Low Detected Risk`, `Unable to Assess`), never "100% Safe" or "Guaranteed Fraud".
- **Action Labels:** Verb-first, outcome-oriented (`Analyze Message`, `Copy Safety Recommendations`, `Scan Another Message`).
- **Disclaimers & Honesty:** Never fabricate accuracy percentages, user counts, or legal certifications. Clearly state that ScamShield provides AI-assisted risk guidance and users should verify independently.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Alert** → `@components/alert.html` — `alert-info`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
