# Rosie app design tokens

Source audit: 24 September 2026. This is a reference for the landing page, drawn from the mobile app at `/Users/adefila/Documents/rosie`. It records the existing identity and recurring UI choices. The landing page's composition, imagery, and final web scale can be decided after the site brief and inspiration prompts arrive.

## Visual identity

- **Brand:** Rosie. The mark is a two-tone tulip/rose form, often paired with the custom Rosie wordmark.
- **Character:** Warm, intimate, calm, and editorial. White space and EB Garamond carry most screens; red identifies the brand and important actions. Organic blobs and droplets are decorative accents.
- **Main app view:** White background, navy headings, gray supporting text, restrained blush surfaces, a red cycle-progress ring, and a prominent orange-to-red logging action.
- **Source of truth:** The app has no single global color-token file. Most values are repeated directly in components. `global.css` defines the font families; `src/components/calendar/calendarTheme.ts` centralizes the calendar-specific palette and metrics.

## Color

### Core palette

| Role | Value | Existing use |
| --- | --- | --- |
| Brand red / primary action | `#AC1E2C` | Splash background, primary buttons, links, active tab, cycle ring, period indicator |
| Heading ink | `#1A2138` | Most headings, prominent data, dialog titles |
| Body text | `#5C5C5C` | Explanations, labels, supporting copy |
| Warm body ink | `#40342F` | Copy on blush cards |
| Muted text | `#9A9A9A` | Dates and low-emphasis metadata |
| Base surface / inverse text | `#FFFFFF` | Main app canvas, panels, text on red |
| Blush field | `#EBC7C7` | Filled form and select fields |
| Blush card | `#F5DFDD` | Mood card and selected states |
| Soft red surface | `#F8E8E7` | Destructive/confirmation icon wells and secondary action fills |
| Empty-state pink | `#EFC9C8` | No-cycle card |
| Warm selector surface | `#F8EEED` | Journey selector track |
| Divider | `#EFEFEF` | Diary and calendar dividers |
| Light border | `#F0E3E3` | Cycle-stat card outline |

### Brand illustration and accents

| Role | Value | Existing use |
| --- | --- | --- |
| Deep burgundy | `#86080C` | Dark half of rose mark |
| Rose orange | `#C44727` | Warm half of rose mark |
| Wordmark navy | `#19204D` | Rosie wordmark SVG lettering |
| CTA orange | `#EE9451` | Top of the dimensional Log period gradient |
| CTA rust | `#C8603A` | Middle of the Log period gradient |
| CTA deep shadow | `#7A1520` | Shadow beneath prominent red surfaces |
| Onboarding orange | `#D55223` | Top-right organic blob |
| Splash orange | `#FE8C3A` | Mid-right organic blob |
| Fertile-window coral | `#D97E77` | Calendar phase indicator |
| Ovulation peach | `#F0C9AC` | Calendar heart indicator |
| Mucus-log blue | `#4FA3BC` | App-only health-log accent; not a general brand color |

The period/cycle color is red. Coral and peach have specific meanings in the app's calendar; preserve those meanings if the landing page shows cycle data. The blue appears in a specific logging control, not in the main identity.

### Existing gradients

- **Log period action:** vertical `#EE9451` at 0%, `#C8603A` at 55%, `#AC1E2C` at 100%, with a faint white gloss near the top and darker red shading near the bottom. Source: `src/components/home/logPeriodButton.tsx`.
- **Diary banner:** diagonal `#F6B394` → `#E4665F` → `#8C2F4E`. The code says this is a temporary stand-in for intended artwork; treat it as a screen-specific fallback, not a core brand gradient. Source: `src/components/diary/diaryHero.tsx`.

## Typography

| Role | Family / weight | App examples |
| --- | --- | --- |
| Main interface and editorial voice | **EB Garamond** Regular, Medium, SemiBold, Bold | Headings, body, buttons, tab labels, onboarding |
| Calendar and occasional utility detail | **Inter** Regular, Medium, SemiBold, Bold | Month title, weekday, day numbers, a small information-page label |

Bundled font files are in `/Users/adefila/Documents/rosie/assets/fonts/`: `EBGaramond-{Regular,Medium,SemiBold,Bold}.ttf` and `Inter-{Regular,Medium,SemiBold,Bold}.ttf`. The mobile app registers these in `app.json` and names them in `global.css`. Use the actual bundled files when building the site so the web rendering matches the app.

### Observed type hierarchy

These sizes are mobile app reference values in React Native density-independent units, not a prescribed desktop web scale.

| Use | Observed size / treatment |
| --- | --- |
| Hero data | EB Garamond Bold, `68` for the cycle-day number |
| Journey status | EB Garamond SemiBold, `30–32` |
| Main screen title | EB Garamond Bold, `24–30` |
| Card or dialog heading | EB Garamond Bold, `20–22` |
| Primary action label | EB Garamond SemiBold/Bold, `16–24` |
| Main explanatory copy | EB Garamond Regular, `16–18`, often line height `24` |
| Small labels and metadata | EB Garamond Regular, `11–14` |
| Calendar month | Inter SemiBold, `20 / 32` |
| Calendar weekday | Inter SemiBold, `18 / 24` |
| Calendar day | Inter Regular, `18 / 24` |

The cycle phase uses **EB Garamond SemiBold Italic** in the home view. The font bundle does not include an italic file, so verify web italic rendering before using it as a prominent style.

## Shape, space, and depth

| Pattern | App reference |
| --- | --- |
| Screen horizontal padding | Usually `24`; some sections use `16–20` |
| Common spacing rhythm | `4`, `8`, `12`, `16`, `20`, `24`, `32` |
| Form field | `64` high, `16` radius, blush fill |
| Minimum common button target | `48` high; primary buttons are pill-shaped |
| Card | Usually `16` radius; larger feature panels use `22–24` |
| Floating tab bar | `72` high, `24` radius, white with a soft navy shadow |
| Cycle dial | `216 × 216`; red progress stroke `11`, pale track `#F2E1E1`, outer hairline `#F9EFEC` |
| Log-period feature action | `100` high, `22` radius, orange-to-red gradient, deep red shadow |
| Modal panel | About `18` radius, white, soft navy shadow |

Prominent app shadows use a low-opacity deep color rather than pure black: for example the tab bar uses `#1A2138` at 16% opacity with `10` vertical offset and `20` blur radius; the Log period action uses `#7A1520` at 32% with `12` offset and `20` blur radius. These are visual references for web CSS, not literal cross-platform shadow declarations.

## Motion

- Screen entrance: opacity in, `18` units upward travel, slight scale from `0.985` to `1`, `480ms`, easing approximately `cubic-bezier(0.16, 1, 0.3, 1)`.
- Organic-blob entrance: small directional travel and scale from `0.88`, `620ms`, same easing.
- Journey selector: `280ms` open / `200ms` close, ease-out cubic.
- App navigation constants: push `300ms`, pop `240ms`, tab `160ms`, sheet open `300ms`, sheet close `220ms`.
- The app respects reduced-motion preference by removing or shortening these animations. Apply the same principle to landing-page motion.

Sources: `src/components/shared/screenEntrance.tsx`, `src/components/home/pathSelector.tsx`, `src/utils/motion.tsx`.

## Brand assets available in the app

All paths below are relative to `/Users/adefila/Documents/rosie/assets/appImages/`. Reference the original SVGs when the landing page is built; they have not yet been copied into this site.

| Asset | Role / colors |
| --- | --- |
| `roseSvg.svg` | Standalone two-tone rose mark, `#86080C` and `#C44727` |
| `rosieTextLogo.svg` | Compact Rosie wordmark with navy lettering and two-tone mark |
| `Rosiesplashtext.svg` | Larger splash wordmark |
| `topleftblon.svg`, `toprightblob.svg`, `midrightblob.svg`, `bottomleftblob.svg` | Edge-anchored organic shapes in red, rust, and orange |
| `bottom-left-droplet.svg` | Decorative droplet cluster in red, coral, and peach |
| `welcomeImage.svg`, `getNotificationsImage.svg`, `BrazucaPlanning.svg` | Existing app illustrations; review content and composition before web reuse |
| `cyclenodataemptystate.svg` | Empty-state illustration with red and pale pink |

The site project has six iPhone screenshots in `src/assets/app-screenshots/`, including a splash capture added later. They are useful for matching the app's current visual appearance, but contain sample names and diary text; review before publishing them on the landing page.

## Design and content guardrails for the site

- Preserve `#AC1E2C`, the rose mark, and the EB Garamond voice when adapting the future inspiration site.
- Use the app's actual screens, terminology, and journey modes: **Track my cycle**, **Try to conceive**, and **Pregnancy**. The main app job is a glanceable answer to “where am I today?”
- Cycle and fertility dates are estimates. Avoid copy that implies confirmed ovulation, pregnancy, contraceptive reliability, or clinical accuracy.
- Chat is currently a placeholder in the app, so do not advertise it as a working feature. Avoid unverified privacy, account-deletion, or support claims.
- Treat the inspiration prompt as a composition and art-direction reference. This file holds Rosie's existing product and visual facts; it does not determine the eventual page layout or background image.

Product source: `/Users/adefila/Documents/rosie/docs/PRODUCT.md`. Visual sources: `global.css`, `app.json`, `src/app/(tabs)/home.tsx`, `src/components/home/`, `src/components/shared/`, `src/components/calendar/calendarTheme.ts`, and `assets/appImages/` in the Rosie app.
