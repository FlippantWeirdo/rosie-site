# Rosie below the fold

## Audit

The original 1440px desktop and 390px mobile captures established the hero as the reference. Its burgundy-to-peach bloom, EB Garamond, close-to-the-surface lighting, and curved connections made one composed scene out of the product and its inputs. Below it, How it works repeated four app screens in a mosaic. Cycle and Calendar then used nearly identical phone-and-halo layouts, and Diary relied on two angled phones. On mobile, the mosaic alone occupied 2,106px before visitors reached Cycle. The solid red download section had little of the hero’s depth.

The Astro page already bundled the necessary product assets and fonts. The app’s original Cycle dial, Calendar date bars, Diary row, mood picker, and symptom controls supplied visual material for the redesign. The product brief and source app confirmed which outputs are estimates and that period history supplies the inputs to cycle estimates.

## Section research

Reviewed on 12 December 2026. The observations cover sections below the opening viewport. Reference captures are in the accompanying screenshot archive. Where imagery was late or unavailable in Chrome, the notes are limited to the visible layout and the first-party page content.

| Reference and section | What the section does | Application to Rosie |
| --- | --- | --- |
| [Bear, Seamless Markdown](https://bear.app/) | A small blue serif headline, a short list, and an editor demonstration define a single feature on a white field. The editor asset is described as a live formatting demo. The capture records the layout before the asset finished painting. | Give the Cycle reading one moment of motion that explains what its arc encodes. Keep the language around it concise. |
| [Bear, Organize easily](https://bear.app/) | Overlapping UI excerpts show tags, backlinks, and a contents list at a size readers can inspect. Muted lavender text and a wide white gutter keep the fragments from competing with the copy. | Bring real Diary and daily log fragments forward at a readable scale. Use a shared warm surface to hold the composition together. |
| [Day One, On This Day](https://dayoneapp.com/) | A direct benefit headline runs beside a view dominated by personal photos. A small blue feature name provides the only accent in the copy. The broad white margins let the entries carry the story. | Make a dated entry the visual focus of Diary. Keep the empty space around the actual note. |
| [Day One, Words optional](https://dayoneapp.com/) | A photo-filled calendar makes the kinds of content legible at a glance, with a short headline and plain body copy. The larger weekly rhythm reads before individual dates. | Make the Calendar’s logged and estimated date runs the main image. Keep an accessible legend close to the grid. |
| [Endel, Relax, Focus, Sleep and Activity](https://endel.io/) | Four compact mode choices sit beneath a large dark media surface. Short labels and visible play controls make the modes distinguishable within one visual system. | Put all three Rosie journeys in one selector and let the artwork and explanatory sentence respond together. |
| [Endel, FAQ into newsletter and footer](https://endel.io/) | A dark field continues across the last accordion and into the newsletter and utility links. A light typographic hierarchy and the spacing above the footer carry the transition. | Fade the download bloom directly into the burgundy footer and let the store availability remain the main action area. |
| [Kinfolk, In Conversation](https://www.kinfolk.com/) | Strong serif titles, hairline separators, and a narrow image column give articles a consistent editorial pace. The capture shows the text and reserved image spaces. | Use a simple ruled sequence in How it works. Keep enough space for each heading and sentence to register. |
| [Kinfolk, subscription close](https://www.kinfolk.com/) | A dark subscription feature closes the white editorial page. Centered serif type and a single photograph command attention, then a fine rule sets off the quiet footer links. | Give the closing section a clear statement and one atmospheric image, with the footer aligned beneath it. |
| [Headspace, Explore our library](https://www.headspace.com/) | One selected filter is visually dominant above a horizontal strip with short labels. The pale field and compact controls distinguish the act of choosing from the content that changes. | Make the active journey immediately recognizable and use a single stage so the eye knows where to look after selection. |
| [Headspace, Frequently asked questions](https://www.headspace.com/) | A plain title and evenly ruled question rows keep the section quiet. A plus at the edge of each row makes the interaction easy to identify. | Keep native disclosure rows, generous touch targets, and answers close to each question. |
| [Ritual, Standards and future of health](https://ritual.com/) | Blue text and fine editorial labels lead into a soft yellow light field. Italic emphasis and the shift from open white space change the pace as the page progresses. | Use Rosie’s cream, burgundy, and peach fields to pace the product story. Carry emphasis with Garamond italics. |
| [Ritual, Find Your Ritual](https://ritual.com/) | A low horizontal band of category labels keeps several needs visible before the next section. The browser capture preserved the labels and their spacing while imagery was still loading. | Keep all three journey names in view, including on mobile. Give the selected journey enough space for one clear benefit. |

Gallery discovery included [Land-book’s health and fitness collection](https://land-book.com/design/website/health-and-fitness), [Lapa Ninja’s Aesop listing](https://www.lapa.ninja/post/aesop/), [SiteInspire](https://www.siteinspire.com/), [Codrops](https://tympanus.net/codrops/), and [Footer Design](https://www.footer.design/browse). Aesop, Calm, and Seed returned browser challenges or unavailable pages. Oura, Gentler Streak, Apple Watch, and Natural Cycles produced partial captures and were excluded from the visual reference table.

## Art direction and implementation

- The hero fades into a cream editorial sequence. Connected icons guide the visitor from the date they enter to the reading they can see and the details they can keep.
- The Cycle section treats the day and phase as one reading. The dial restages the app’s SVG geometry, colours, and day-10 example over a burgundy field with fine orbital lines. The progress arc draws once when the reading enters view.
- Calendar uses a lossless crop of the app’s September 2026 date grid. An editorial month heading, accessible legend, and estimate disclaimer sit alongside it.
- Diary brings the written entry, mood picker, and symptom controls into one layered peach composition. Phone-width layouts give each logged detail its own wider strip.
- Journeys uses a native radio group to switch between the three existing modes. The same orbital stage changes its drawing, light, and text in response. Keyboard arrows select a mode.
- The FAQ uses native disclosures and retains the existing answers. The closing field recrops the existing hero bloom and fades into the footer. The iPhone and Android badges continue to show coming-soon status.
- The CSS honors reduced-motion preferences. The Cycle rendering, journeys, and FAQ remain available independently of the animation script.

## Asset provenance

| Element | Source |
| --- | --- |
| Cycle dial and example | The Rosie app’s `src/components/home/cycleDial.tsx` and the site’s existing Cycle screenshot from 24 September 2026 at 00:05:39 |
| `september-calendar.webp` | Lossless crop from the existing Calendar screenshot at 00:06:04 |
| `diary-entry.webp` | Lossless crop from the existing Diary screenshot at 00:05:59 |
| `mood.webp` and `symptoms.webp` | Lossless crops from the existing daily log screenshot at 00:06:27 |
| Closing bloom | Existing `src/assets/hero-bloom.webp` and its supplied prompt sidecar |

## Verification and remaining limits

The review used Chrome at 1440px and 390px, with additional width checks from 320px to 1280px. It covered image loading, in-page anchors, the mobile menu, announcement dismissal, keyboard selection through all journeys, each FAQ disclosure, and both motion preferences. The Astro production build passed. The mobile page measured 6,345px tall compared with 8,291px before the redesign, a reduction of about 23%.

Store listings are still pending. The hero uses the original screenshot containing a sample name, and the below-the-fold examples use existing sample dates and a sample diary entry.

## Second pass — Composition and motion

### Reference review

The first pass took the right idea from Bear and Day One by enlarging recognizable UI details, but raster fragments limited hierarchy and interaction. Endel’s shared presentation stage was also a better model for the journey selector than the original cards. Rosie’s first implementation changed the copy around substantially the same image.

| Reference | Observation and application |
| --- | --- |
| [Notion Calendar](https://www.notion.com/product/calendar) | The live schedule section frames one useful detail within a larger calendar surface. Rosie’s Calendar now isolates two relevant weeks and lets visitors inspect the logged period, fertile-window estimate, and ovulation estimate separately. |
| [AirPods Pro](https://www.apple.com/airpods-pro/) | Scrolling revealed a product viewer with feature selectors and then a quieter type-led section. Some product media did not finish rendering in Chrome. The change in intensity informed the transition from Rosie’s Cycle reading to its smaller Calendar demonstration. |
| [Bear](https://bear.app/) and [Day One](https://dayoneapp.com/) | The earlier captures showed individual UI elements and personal entries as focal points. The follow-up review reinforced the need to give each element its own scale and spacing. Rosie’s Diary is now live HTML using the app’s date column, Garamond entry styling, mood vocabulary, red selection ring, and segmented symptom scale. |
| [Endel](https://endel.io/) | The live page alternates activity with quieter reading and uses compact controls to open up more content. Rosie keeps each journey name visible and changes the composition in one bounded stage. |
| [Codrops’ SVG map study](https://tympanus.net/codrops/2026/05/21/creating-scroll-driven-svg-map-animations-with-gsap/) and [Podium case study](https://tympanus.net/codrops/2026/06/23/podium-building-a-website-where-running-becomes-storytelling/) | The map study ties a traced path to progress. Podium’s write-up uses rhythm and restraint to lead between scenes. Rosie adapts both principles with an unpinned path and a short, coordinated reveal of the Cycle reading. The CodePen demo returned a verification challenge, and the Podium and Palmer live experiences did not provide reliable motion captures in this session. |

### Implementation

- The hero’s headline, device, callouts, and lines arrive in sequence. A narrow thread carries the eye through the shorter handoff into How it works. Scroll progress traces the new path past sample period, phase, and Diary details. The route becomes vertical on mobile.
- Cycle holds the existing day-10 example in a softly lit dial. The progress arc, supporting dates, and glint on the orbit move in sequence. The warm curves at the edges of the section lead into and out of the darker field.
- The Calendar example progressively marks a logged range, the upcoming estimated fertile-window highlights, and the estimated ovulation date. Selecting a legend item emphasizes its dates and explains the mark. The date grid and its disclaimer are text, and the date labels remain legible during the range animation.
- Diary replaces the screenshot fragments with a wholly fictional entry, a working sample mood selector, and illustrative symptom levels. The entry and controls settle from different positions and use a shorter travel on mobile.
- The three journey modes use a cycle reading, a highlighted date band, and a vertical week scale. The stage colour, explanation, and individual graphics each transition. The FAQ retains native disclosures. The closing bloom echoes the hero’s subtle movement.
- Scroll progress is sampled in one animation frame and only for scenes in view. Ambient movements settle in under five seconds and pause when their scene leaves view. Reduced motion gives visitors the finished compositions and instant interaction feedback. Calendar, Diary, Journeys, and FAQ use native controls and remain operable without the motion script or an animation dependency.

The public-facing Diary example is newly authored. The original Diary screenshot and its excerpts are no longer referenced by the page. Store listings remain pending.

The production build was verified in Chrome at 1440px and 390px, with overflow checks from 320px to 1440px. Actual wheel input exercised the scroll thread, Cycle arc, Calendar highlight, Diary assembly, and closing light. The review also checked keyboard and emulated touch selection, the FAQ and mobile menu, a live change to reduced motion, and the initial rendering with JavaScript disabled. The full page measured 6,066px on desktop and 6,023px on mobile.
