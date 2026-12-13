---
name: Rosie landing site
description: A calm, expressive landing page grounded in the Rosie mobile app.
colors:
  brand-red: "#AC1E2C"
  deep-burgundy: "#17090C"
  section-burgundy: "#281016"
  rose-orange: "#C44727"
  heading-ink: "#1A2138"
  body-ink: "#5C5C5C"
  blush-surface: "#F9F2EF"
  blush-card: "#F9F1EF"
  blush-border: "#EAD9D7"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "clamp(43px, 4.3vw, 59px)"
    fontWeight: 500
    lineHeight: 1.07
    letterSpacing: "-0.024em"
  headline:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "clamp(37px, 4.2vw, 55px)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.026em"
  body:
    fontFamily: "EB Garamond, Georgia, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "11px"
    fontWeight: 600
rounded:
  card: "16px"
  pill: "999px"
  phone: "46px"
spacing:
  xs: "9px"
  sm: "18px"
  md: "28px"
  lg: "40px"
components:
  button-primary:
    backgroundColor: "{colors.deep-burgundy}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "11px 21px"
  source-pill:
    backgroundColor: "{colors.white}"
    textColor: "{colors.heading-ink}"
    rounded: "{rounded.pill}"
    padding: "10px 13px"
---

# Design System: Rosie landing site

## Overview

**Creative North Star: "The Rosie orbit"**

The page translates the user's source-orbit hero brief into Rosie's established identity. A dark burgundy opening blooms into brand red, warm peach, and white. The real Cycle screenshot stays central while small labels name the information people can add. The rest of the page gives the app screens room to explain themselves.

**Key Characteristics:**
- The hero is a source diagram with a real app screen, not a stock illustration.
- Deep red occupies whole regions; white and blush give the long page breathing room.
- EB Garamond is the expressive voice. Inter is reserved for compact navigation, controls, and diagram labels.

## Colors

### Primary
- **Rosie red** (`#AC1E2C`): brand, app actions, active accents, and the generated bloom.
- **Deep burgundy** (`#17090C`): the opening dark field and primary hero action.
- **Rose orange** (`#C44727`): mark and warm supporting hue.

### Neutral
- **Heading ink** (`#1A2138`): all light-section headings.
- **Body ink** (`#5C5C5C`): supporting text.
- **White** (`#FFFFFF`): page ground and source pills.
- **Blush** (`#F9F2EF`, `#F9F1EF`): alternating section and journey surfaces.

**The Rosie Red Rule.** Use red as the brand field or a meaningful action/phase accent; preserve the app's coral and peach meanings in cycle diagrams.

## Typography

**Display Font:** EB Garamond, self-hosted from the app.\
**Body Font:** EB Garamond.\
**Compact UI Font:** Inter, self-hosted from the app's calendar font bundle.

Desktop hero display is `clamp(43px, 4.3vw, 59px)` at weight 500 and line height 1.07. Section headlines are `clamp(37px, 4.2vw, 55px)`. Main narrative copy is about 20px with 1.45 line height. Inter labels and controls are usually 11–13px. Mobile display scales to 39–52px. Headlines stay within two or three short lines.

## Layout

The content container is at most 1180px wide with 40px desktop side padding, 22px at narrow mobile widths. The How it works mosaic extends to 1580px so four uneven columns have room; it becomes two columns below 1180px and one column below 601px. The hero has centered copy above a 1200px-wide source diagram with a central 286px phone. Its six labels form three pairs around the phone and move into a two-column grid below it on phones. Major split sections pair one block of copy with one real phone screen. Other breakpoints are 1080px, 800px, and 600px.

## Elevation & Depth

Depth comes from the atmospheric bitmap bloom, faint curved connectors, a soft phone shadow, and restrained shadows under the white source pills. The phone uses a dark frame and `0 27px 65px rgba(34,11,17,.27)` shadow; pills use `0 10px 29px rgba(63,25,41,.13)`. Other content is mostly flat.

## Shapes

Small feature surfaces use 16px corners. Source pills and call-to-action controls are fully rounded. Phone frames are 41–46px rounded with a dark bezel. Curves in the hero are thin strokes, and edge forms are heavily blurred raster shapes.

## Components

### Buttons and links
- The dark hero button is compact, white on burgundy, and fully rounded. It shifts upward 2px on hover.
- The navigation action is white on dark and fully rounded.
- Text links use Inter and a trailing arrow; hover adds an underline.
- All interactive elements get the shared red focus outline from `Layout.astro`.

### Source pills
- White 215px capsules with a small blush rounded-square SVG icon, a bold 13px Inter title, and a muted 11px supporting line. These scale to 11px/9px on smaller screens.
- Desktop pills have faint hairline connections to the phone. Mobile pills become a two-column grid and the lines disappear.

### App screen frames
- Use genuine Rosie screenshots inside a dark rounded phone shell. Give images an honest alt description unless the adjacent copy makes the frame decorative.

## Do's and Don'ts

### Do:
- **Do** keep the real app screen and source labels in the hero.
- **Do** label cycle and fertility dates as estimates.
- **Do** use Rosie red, the rose mark, and the bundled fonts across future sections.

### Don't:
- **Don't** advertise Chat or live store downloads until those destinations exist.
- **Don't** import the violet palette, survey, receipt, demo CTA, or sign-in navigation from the inspiration brief.
- **Don't** suggest moods, symptoms, and diary notes are used to calculate cycle predictions; the logged period history drives those estimates.
