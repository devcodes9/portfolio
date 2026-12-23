---
name: dev-dalia.com
description: Dev Dalia's portfolio. A black-and-white ruled ledger with keyboard-key details.
colors:
  background-light: "oklch(0.97 0.002 260)"
  foreground-light: "oklch(0.12 0 0)"
  muted-light: "oklch(0.45 0 0)"
  border-light: "oklch(0 0 0 / 10%)"
  background-dark: "oklch(0.13 0 0)"
  foreground-dark: "oklch(0.93 0 0)"
  muted-dark: "oklch(0.65 0 0)"
  border-dark: "oklch(1 0 0 / 8%)"
  available-light: "#16a34a"
  available-dark: "#22c55e"
typography:
  display:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(56px, 8.4vw, 96px)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  display-2:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(40px, 5.4vw, 64px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(24px, 2.6vw, 30px)"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  subhead:
    fontFamily: "Inter, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  heading:
    fontFamily: "Inter, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.4
  lead:
    fontFamily: "Inter, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  section:
    fontFamily: "Inter, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.06em"
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.06em"
  mono:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "4px"
spacing:
  gutter-mobile: "24px"
  gutter-desktop: "40px"
  section-gap: "72px"
components:
  button-solid:
    backgroundColor: "{colors.foreground-light}"
    textColor: "{colors.background-light}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  button-line:
    textColor: "{colors.foreground-light}"
    rounded: "{rounded.sm}"
    padding: "0 18px"
    height: "44px"
  key-chip:
    textColor: "{colors.foreground-light}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    size: "22px"
---

# Design System: dev-dalia.com

## Overview

**Creative North Star: "The ruled ledger"**

One column of facts on ruled lines. Big plain Inter says the important thing. Small IBM Plex Mono capitals mark the data around it: dates, status, tech. Black, white and grey only, with one green dot.

The nav letter keys (W, P, O, A), the DD chip, and the slash before section headings are the site's personality. Keep them.

## Colors

- **Background and foreground** swap between light and dark. Tokens live in `src/app/globals.css`.
- **Text has three levels:** `text-foreground` for titles and links, `text-foreground/85` for paragraphs, `text-muted-foreground` for supporting text.
- **Green** is used once: the "Open to work" dot.

## Typography

Every role is a class in `globals.css`. Use the class. Never write a raw `text-[15px]`, `tracking-[...]` or `leading-[...]` in a component.

| Class | Size | Use for |
|---|---|---|
| `t-display` | 56 to 96 | The page's one huge line: the name, the 404 |
| `t-display-2` | 40 to 64 | "Let's talk." |
| `t-title` | 24 to 30 | Project names, post titles |
| `t-subhead` | 20 | Headings inside an article |
| `t-heading` | 17 | Job titles, repo names, small article headings |
| `t-lead` | 18 | Intro and closing paragraphs |
| `t-body` | 15 | All other sentences |
| `t-small` | 14 | Table of contents, tables, captions |
| `t-section` | 14 caps | Section headings, with the slash |
| `t-label` | 12 mono caps | Nav, dates, status, short links |
| `t-mono` | 12 mono | Tech lists, article dates |

**The Data Rule.** Plex Mono is for data and labels, never for sentences or buttons.
**The Weight Rule.** Plex Mono is loaded at 400 and 500 only. Heavier weights get faked by the browser.

## Layout

- One container: `max-w-[1100px] px-6 sm:px-10`.
- Every row uses the `ledger-row` class: a 200px column for data, a flexible column for content, 24px above and below. It stacks on phones.
- Paragraphs stay under about 68 characters a line.
- The nav pins to the top. Each section heading pins under it until its section ends.

## Elevation & Depth

Flat. No shadows. Depth comes from ruled lines, and from the lightly frosted bars that pin while the page scrolls under them.

## Shapes

One radius, 4px, for chips, buttons and the video. The headshot is the only circle. A full-strength line sits under each section heading; faint lines separate rows.

## Components

- **Buttons** (`.btn .btn-solid`, `.btn .btn-line`): Inter 15px medium, 44px tall. One solid button per group. Hover inverts the outline button.
- **Text links** (`link-line`): thin underline that darkens on hover. Titles inside a clickable row use `link-quiet`, which shows the underline only on hover.
- **Arrows:** `ArrowUpRightIcon` leaves the site, `ArrowRightIcon` stays on it. Both take the `arrow` class. Never type an arrow character in a link.
- **Section heading:** always the `SectionHeader` component.
- **Status chips:** solid for live, outline for open source, dashed for public beta, faint for past work.
- **Results:** measured numbers sit in bold under the project or job they belong to, written as a normal sentence. Two or more numbers become a short list: old number faint, arrow, new number bold, then the label, under a small "What I improved" heading. No separate stats section.
- **Icons:** from `src/components/icons.tsx`, 14 to 20px. Contact links on the home page are icon only.

## Do's and Don'ts

### Do:
- **Do** pick a type class first. If none fits, change the system, not the one component.
- **Do** check light, dark and a 390px phone.
- **Do** keep links and buttons at least 44px tall to tap.

### Don't:
- **Don't** add a second accent colour, gradients, glows or shadows.
- **Don't** put content in rounded cards. Use ruled rows.
- **Don't** use em dashes in copy.
