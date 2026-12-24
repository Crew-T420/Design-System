# Crew-T Design System

stays critical*

Colors, type, components, patterns, motion and voice for Crew-T. Plain HTML and CSS, no build step.

## Start

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">

<body data-theme="black">
  <button class="ct-btn ct-btn--primary">Run</button>
</body>
```

Set `data-theme` to `black`, `orange` or `blue`. Every token and component follows it. To see a component, open its `preview.html` in a browser.

## What's here

| Path | What |
| --- | --- |
| `README.md` | The rules: words, visuals, icons, components |
| `Voice.md` | Tone of voice, and how we use AI |
| `Motion.md` | Four moves, three curves, one clock |
| `Platforms.md` | Building for iOS, Android and everything else |
| `Story.md` | Where the name comes from |
| `tokens.css`, `tokens.json` | Every color, size and font, for browsers and for tools |
| `components/` | One folder each, with a README and a preview. Styles are in `bundle.css` |
| `assets/` | Logo, 43 icons, 12 pattern files, reference sheets |
| `fonts/` | All four typefaces |
| `SKILL.md` | The same rules, short, for AI tools |
| `LICENSES.md` | Fonts and icons |

## The system

Crew-T is International Typographic Style pushed into Digital Brutalism, then kept quiet: hard structure, flat color and monospace numerals, with the calm, minimal feel of the Field Management and wellness dashboards it grew from. Three grounds share one set of token names, so any screen is built once and takes `data-theme="black"` (default), `data-theme="orange"` or `data-theme="blue"` on its root.

### Content fundamentals

- Write short, flat and a little dangerous. Lowercase is the default voice: "stays critical*". Use Title Case only for product nouns and panel titles ("Design System").
- Five rules for tone: quiet confidence (never boast), technical and exact (numbers, names and verbs over adjectives), direct address ("you" for the reader, "we" for the crew), drop articles when it tightens the line, and no marketing slop (never "unleash", "empower", "revolutionary", "game-changing", "seamlessly", "reimagined"). Examples are in `Voice.md`.
- AI is allowed, AI slop is not. A person decides and signs, AI drafts from Crew-T's own parts, everything is checked, and the first output never ships. No generated people or photos. The full rule is in `Voice.md`.
- Say the thing, then stop. No exclamation marks, no emoji, no hype words. A footnote asterisk is allowed when the line needs a wink.
- Name states in capitals inside a stamp: OK, CHECK, DANGER, OFFLINE. The word always carries the state; color supports it.
- The name is written Crew-T, capital C, capital T, hyphen. Never Crew T or CrewT. Always the short name: never Crew-T420.
- Thai copy is set in `thai` and follows the same flat tone.

### Visual foundations

- **Grounds.** `ground` is black (default), safety orange or cobalt, the colors of the fig. On Black the text is a soft grey (`ink`, not white) with `ink-muted` darker still; on Orange and Blue it is black and paper. Inside any ground, a data well is `well` (heat grids, meters).
- **Minimal.** Few colors, lots of room: one ground, one `accent` per view (always `acid`), glass panels with a hairline, big numerals and small quiet labels. No drop shadows, no blur in anything Crew-T draws (a platform's own bars keep theirs, see `Platforms.md`). Signal fills `hazard` and `alarm` carry `black` text and appear only for CHECK and DANGER. `accent` leads: the primary button, the OK stamp, the meter value, once per view.
- **One job a screen.** Start with one big thing: a number, a name or a chart, set straight on the ground without a box around it. Then at most three small things beside or below it. Say each fact once: an alert that has a badge doesn't also need a card and a list. If a screen needs more, it is two screens.
- **Tools people use all day.** An admin page or dashboard may hold more, as long as it stays quiet and is built from the real components, unchanged. Three columns with 8px between them: `SideRail` open at left, the page in the middle, and a few facts at right as `MetricCard` and `ListRow`. The page has a title, one acid button, a `SearchField` with a `TabBar` as its filter, and one `Table` in a `Panel`. Sort what needs attention to the top and stamp only the exceptions. Learn structure from other products, never their look.
- **Soft shapes, from the dashboard references.** Panels use `radius-card`, wells and inner tiles `radius-chip`, buttons, tabs and stamps `radius-pill`. Square corners remain only on the hazard bar, the ruler and full-bleed blocks. A panel hugs its content: the same 24px on every side. Never stretch a panel to fill a grid and leave a chin under the last line; give the spare room to the exhibit or the gaps instead. If a row forces a panel taller than its content, center the content so the gap above and below is the same (`.ct-panel` does this).
- **Lining.** Every control and panel has a `border-1` hairline at about 22% ink over the ground, on a faint 7% ink glass fill; no heavy 2px ink edges. `border-2` is for emphasis only. Pages have no frame: an empty margin (50px on a 1430×1000 page) does that job, with no lines along the edges.
- **One grid.** A 1430×1000 page has 50px margins, 12 columns of 103.5px and 8 rows of 99.25px, with 8px gutters, starting 100px from the top. Titles and notes live in columns 1–3 (title 38px, at the top; note ending on the bottom margin). The exhibit fills columns 5–12 from the first row to the last. If an exhibit needs all 12 columns, the title takes the first row alone. A title wraps inside its own columns and never runs over a neighbour. On other sizes, keep 12 columns and 8px gutters and scale the rest.
- **Read on black, cut the color.** Full orange is for covers, chapter openers and posters: a few big words. On pages people read, the title and text sit on black, and color is one flat block behind the exhibit, full bleed to the right edge, cut in column 4 (50px before the exhibit). One color per page, orange or cobalt. If the exhibit is itself small text or a table, leave the whole page black. With a full-width exhibit, cut the block horizontally under the title row instead.
- **The ruler is a gimmick.** Two `border-1` ink lines crossing near the top-right corner of a page, marked 1.4 and 1 in `caption`, joke about the page's proportions. Use it once in a while, on a cover or a single opener, and never as the standard page frame, on a run of pages, or in an interface. When in doubt, leave it out.
- **Spacing.** Blocks sit close together, as in the dashboard references, and the room is inside them. On the `space-*` scale (4, 8, 12, 16, 24, 32, 48, 64): `space-2` (8) between neighbouring blocks, side by side and stacked; `space-6` (24) padding inside a panel or card; `space-4` (16) between a block's title, content and footer, and between a small eyebrow line and the title under it; `space-3` (12) between pills and buttons; `space-6` (24) of clear space under a page header before the first row of blocks; `space-6` around a page. Wells and inner tiles take `space-4` padding. Flush left, ragged right. Blocks never touch each other.
- **On someone else's platform.** Respect it and blend in. The platform owns the furniture (bars, sheets, menus, pickers, motion) in its own material: Liquid Glass on iOS, Material 3 on Android. Crew-T owns the voice: color, type, numbers, charts, stamps and words. The full rule is in `Platforms.md`: read it before building for iOS, Android or any other system.
- **Hazard stripes.** The `HazardBar` is a 45° stripe of `hazard` and `black` at a `space-4` pitch, taken from ISO 7010 safety signs. Use it for danger, never as decoration.
- **Imagery.** Photography is halftone or dithered, black and white, cut square and set on a ground color. Safety-sign imagery (biohazard, danger plates, the biohazard construction diagram) comes from the ISO 7010 vector drawings on Wikimedia Commons. Cite sources for signs (ISO 7010 vector drawings on Wikimedia Commons).
- **Patterns.** Four, from loud to quiet: `dial`, `static`, `halftone` and `meter`, each in the three grounds (see the Patterns assets). One pattern in a piece, on one ground, with at most one highlight, beside the message and never behind text people have to read. Never in an app screen, never tilted, never from hazard stripes. Icons, halftone photos and patterns together are the graphic elements.
- **Slides and stories.** Slides are 1920×1080 and stories 1080×1920 on one flat ground (flat orange, blue or black), 60px margins, one vertical rule, the mark small in the top-right corner. See the Slides section for the grid and the Story section for copy. A slide or story may carry one pattern: along the top, down one half, or as a band at the bottom, never touching the words. A slide with reading text has none. In a story, a pattern can fill the top 264px that the app covers; words can't.
- **Type.** Four voices. `display-xl`, `display-lg`, `headline` and `title` are NK57 Monospace Expanded (Bold, Light for the headline), for the name, big numbers and every title. `label` and `caption` are NK57 Monospace; `note` is NK57 Semi-Condensed. `body-*` is IBM Plex Sans, `thai` is Anuphan. `code` and `code-sm` are IBM Plex Mono (`font-code`), for anything a person would copy or type: code blocks, commands, file names, hex values and token names. NK57 is still the monospace that speaks for the brand (the name, titles, numbers, labels), so never set a headline, a metric or a label in IBM Plex Mono, and never set code in NK57. Code stays in one ink, with comments in `ink-muted`; it sits in a `well` or a panel, with no syntax colors. Labels, buttons, tabs and stamps are set in sentence case in IBM Plex Sans; uppercase is kept for the HazardBar and signage. The whole NK57 family is available in five widths (Condensed, Semi-Condensed, Normal, Semi-Expanded, Expanded), six weights and italics; use width for voice (Expanded for the name, Semi-Condensed for fine print), not for decoration.
- **Focus.** Every control shows `focus-ring`: a solid black 2px ring then a solid paper 2px ring.
- **Motion.** Loud things move, tools don't. There are four moves, one from each pattern: `turn` (dial), `fill` (meter), `flip` (static) and `cut` (the grid). They run on one clock, twelve ticks a second, so everything clicks and nothing glides. Ease out coming in (`--ct-ease-out`), ease in leaving (`--ct-ease-in`), ease in-out moving across (`--ct-ease-in-out`). One move at a time, then a hold that is longer than the move. No fades, blur, zoom or bounce, and the mark itself never moves. In an app only `fill` is allowed, for loading and values; every other state change is instant. With reduced motion on, show the finished frame. The full rule is in `Motion.md`, and the classes are in the `Motion` component.

### Iconography

The mark is a stopwatch-like disc with a vertical stroke and a quarter cut, built in nine steps from a circle (see `logo-construction.svg`). On brand tiles it is white on orange, 500px in a 1000px square. It is a single-ink SVG: use `mark-black.svg` on paper, acid, hazard, orange and alarm, and `mark-paper.svg` on black and cobalt; inline it with `currentColor` where you can. Interface icons are Lucide (lucide.dev, ISC): 24px line icons with a 1.5px round stroke on `currentColor`, 20px beside a label, never filled and never colored on their own; see the Icons group and the `Icon` component. Warning imagery is ISO 7010 safety signs, used whole, never redrawn. No emoji and no other icon sets.

### Components

All 31 components live in `components/` as static markup styled by `components/bundle.css`; each preview shows the Black, Orange and Blue grounds side by side, and each README gives the sizes, the states and what you provide.

- **Surfaces, status and data:** `Panel`, `MetricCard`, `Meter`, `HeatGrid`, `Table`, `Stamp`, `HazardBar`.
- **Getting around:** `AppTabBar` on a phone, `SideRail` from 900px wide, `TopBar`, `ListRow`, and `TabBar` for views inside one page.
- **Typing and choosing:** `TextField`, `SearchField`, `Select`, `DatePicker`, `Checkbox`, `Radio`, `Switch`, `Slider`, `Button`.
- **Charts:** `BarChart`, `LineChart`, `DonutChart`, `Sparkline`, `Timeline`.
- **Talking back:** `Dialog`, `Toast`, `EmptyState`, `Skeleton`.

`Motion` sits beside them: four classes that move the parts above.

Three rules hold them together:

- **Picked is ink, pressed is acid.** A current tab, a ticked box or a chosen day is filled with `inverse`. Acid is only for the one thing to press or the one thing to see.
- **Edges you can find.** Glass panels keep the 22% hairline. Anything you type in or tick uses `--edge`, which is 3:1 or better on every ground. Everything you tap is at least 44px tall, and everything shows `focus-ring`.
- **A chart makes one point.** Charts are grey (`--chart`) with one highlight (`--chart-hi`): acid on Black and Blue, black on Orange, where acid is too faint. Red and yellow stay reserved for DANGER and CHECK. Bars start at zero. At most two lines, four donut parts and seven upright bars. If the view already has an acid button, set `--chart-hi: var(--ink)` on the chart.

`--edge`, `--chart`, `--chart-2` and `--chart-hi` are set per ground in `bundle.css`. Build new pieces from the same parts: a glass `border-1` card, a `label` caption, a `display-lg` number.
