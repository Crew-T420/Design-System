# Crew-T Design System

> A three-person crew. Impossible problems, elegantly solved.

Crew-T is the brand of a tiny crew (three people) that ships work most teams would call impossible — and makes it look effortless. The brand voice should sound the same way: quietly confident, technical, never loud.

This repository is the source of truth for everything visual: type, color, motion, components, and the few rules that hold them together.

---

## Sources

This system was bootstrapped from the following materials supplied by the team:

| Source | Path | Notes |
|---|---|---|
| Logomark | `uploads/Final.svg` | Single-color geometric "G" mark — circle with an L-cut interior. Provided as a single 1000×1000 path. Re-saved at `assets/crew-t-mark.svg` with `fill="currentColor"` so it can recolor cleanly. |
| Typography | "Google Sans" + "Google Sans Code" (Google Fonts) | Specified directly by the team. Loaded via `fonts.googleapis.com` — no `.ttf`/`.woff2` files were supplied. |

If/when you have additional product surfaces (a website, a docs site, a product UI, brand boards, etc.) — drop them in and we'll fold them into this system.

---

## Index

```
.
├── README.md                  ← you are here
├── SKILL.md                   ← agent skill manifest
├── colors_and_type.css        ← all CSS tokens (colors, type, spacing, radii, motion)
├── assets/                    ← logos and brand artifacts
│   └── crew-t-mark.svg
├── preview/                   ← Design System tab cards
├── ui_kits/
│   └── crew-t-web/            ← reference site / surface in HTML + JSX
└── uploads/                   ← original supplied files (do not edit)
```

---

## Content Fundamentals

Crew-T writes the way it builds: **plain, precise, never decorative**. Copy is the engineering of language — every word has to earn its place.

**The name — non-negotiable**

- **Always spelled `Crew-T`** with the hyphen and capital `T`. Never `Crew T`, never `crewt`, never `Crew-t`, never `CREW-T` outside of an eyebrow label.
- The legal/full name is **`Crew-T420`** — but it is essentially never used in product, marketing, or copy. Reserve for legal documents, footers in fine print, and the occasional easter egg. In all visible UI, headlines, body copy, social, and conversation: **`Crew-T`**.
- When it appears in a sentence, treat it as a singular proper noun: *"Crew-T ships Tuesday"* (not *"Crew-T ship"*).

**Voice attributes**

- **Quiet confidence.** Never boastful. The work speaks. We say *"runs in 40ms"* not *"blazing-fast performance."*
- **Technical and exact.** Numbers, names, and verbs over adjectives. *"Three engineers. Sixteen weeks. One binary."*
- **Direct address.** *"You"* for the reader, *"we"* for the crew. No royal *"we"* speaking on behalf of an industry.
- **Drop articles when it tightens.** *"Built in a weekend"* over *"It was built in a single weekend."*
- **No marketing slop.** No *"unleash,"* *"empower,"* *"revolutionary,"* *"game-changing,"* *"seamlessly,"* or *"reimagined."*

**Casing**

- **Sentence case** for everything: headlines, page titles, buttons, nav. (e.g. *"Read the manifesto"* not *"Read The Manifesto"*.)
- **ALL CAPS** is reserved for tiny eyebrow labels and code annotations — set in mono, with `+0.04em` tracking. Never on body text.
- **Title Case** is essentially never used.

**Punctuation**

- En-dashes for ranges (`2024–present`), em-dashes — like this — for parenthetical thought. No hyphens substituted in.
- Oxford comma. Always.
- One space after a period. Never two.
- Numerals over spelled-out numbers from `2` upward (*"3 people"* not *"three people"*, except in poetic openers).

**Emoji & decoration**

- **No emoji.** Anywhere. Not in copy, not in product, not in tweets.
- No exclamation points except in error toasts that genuinely need one ("File not saved!").
- No "playful" punctuation, no parenthetical winks, no ellipses for drama.

**Examples — the Crew-T way**

| ✅ Yes | ❌ No |
|---|---|
| Three people. Built in sixteen weeks. | 🚀 Our amazing team built this in record time! |
| Read the manifesto | Read Our Manifesto Today ✨ |
| `404` — that's not here. | Oops! Looks like this page got lost 🙃 |
| Ships Tuesday. | Coming soon (we promise!) |
| Crew-T is hiring one engineer. | We're hiring rockstar ninjas to join our family! |

---

## Visual Foundations

The system is **monotone by default**. One ink, one paper, a tight neutral ramp between, and a single accent (*ember*) used only when something genuinely needs to be louder than its neighbors. Color is functional, never decorative.

**Color**

- **Ink** (`#0A0A0A`) on **paper** (`#FAFAFA`). The off-black is intentional — `#000` reads industrial, `#0A0A0A` reads considered.
- A 12-step neutral ramp (`ink-50` → `ink-1000`) covers all surfaces, borders, and text. There is no "primary" color in the conventional sense — primary is **ink**.
- **Ember** (`#ED5A35`) is the one accent. Use it for: a single hero CTA per page, a critical destructive action, or one chart series that matters more than the others. If you find yourself reaching for ember twice in the same view, you have a hierarchy problem.
- Semantic colors (`success`, `warning`, `danger`) exist but are deliberately desaturated — they should feel related to ink, not added on top.
- Dark mode is a literal flip: paper becomes ink, ink becomes paper. No mid-tone grey backgrounds.

**Type**

- **Google Sans** for everything legible — display, body, and UI. Optical-size axis enabled (`opsz 17–18`).
- **Google Sans Code** for code, kbd, eyebrows, timestamps, version strings, telemetry numbers — anywhere a monospaced texture adds signal.
- Display sizes lean on `font-weight: 500` (medium), never 700+. Crew-T headlines should feel **set**, not **shouted**.
- Tight tracking on display (`-0.02em`), normal on body, generous on uppercase mono labels (`+0.04em`).
- No serifs. No script. No display-only fonts. The system is two families.

**Spacing & layout**

- 4px base unit. Spacing is `0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`. Don't invent off-grid values.
- Generous whitespace. The smallest comfortable padding inside a card is `24px`; pages breathe at `64–96px` between sections.
- Containers are quiet: `--container: 960px` for prose, `--container-wide: 1200px` for product. Off-center grids are reserved — most layouts are centered with strong horizontal rhythm.
- Fixed elements are rare. The header is sticky and translucent (a `backdrop-filter: blur(20px)` over `rgba(250,250,250,0.72)`). Footers do not stick.

**Backgrounds**

- **Flat. Always flat.** No gradients, no noise textures, no patterns, no hand-drawn illustrations.
- Imagery, when used, is **black-and-white photography with grain** — never tinted, never warm-filtered. If color photography is necessary, it is desaturated to ~30%.
- Full-bleed imagery is rare and reserved for hero moments. Most pages have no imagery at all.
- The one exception to "no patterns": a 1px hairline grid (`var(--ink-200)` at 8% opacity) is acceptable behind code samples.

**Borders, radii, shadows**

- **Hairlines over shadows.** Default elevation is a 1px border in `--border` (`#E1E1E1`); shadows are reserved for things that genuinely float (popovers, modals).
- Corner radii are restrained: `4px` on inputs and small chips, `6–10px` on buttons and cards, `16px` on large surfaces (modals, large cards). Pills (`999px`) only on small status chips, never on buttons.
- Shadows are layered and subtle: `--shadow-2` for raised cards, `--shadow-pop` for menus and modals. No glowy/colored shadows. Ever.

**Motion**

- **Short. Sharp. No bounce.** Default duration is `180ms` with `cubic-bezier(0.22, 1, 0.36, 1)` (ease-out). Emphasis moments use `240–360ms` with the emphasized curve.
- Fades are the default transition. Slides are reserved for navigational moves (drawers, route changes). No spring physics. No "playful" overshoot.
- `prefers-reduced-motion: reduce` is honored everywhere — animations collapse to instant transitions or simple opacity fades.

**Hover & press states**

- **Hover on light surfaces**: 4–6% darker (`color-mix(in oklab, var(--bg) 96%, var(--ink-1000))`). On the ink button, hover is `--ink-800`.
- **Press**: a 1–2% additional darkening, plus `transform: scale(0.98)` on buttons (no scale on links, cards, or rows).
- **Focus**: a 2px solid ring in `--ink-1000` (or `--ember-500` on inverse surfaces), 2px offset. No glow, no halo.
- Disabled = `opacity: 0.4`, `cursor: not-allowed`. Never grey out individual properties.

**Transparency & blur**

- Blur is used precisely twice: behind the sticky header, and on modal scrims (`backdrop-filter: blur(8px)` over `rgba(10,10,10,0.4)`). Never decoratively.
- Content surfaces are always opaque. We do not stack translucent cards.

**Cards**

- Default card: `--bg-elevated` background, `1px solid var(--border)`, `--r-lg` (10px) corners, no shadow. Padding `24px`.
- Hover state: border deepens to `--border-strong`. No lift, no shadow appearing.
- Featured card: same as default plus `--shadow-2`.

---

## Iconography

Crew-T does not ship a custom icon font. The system uses **[Lucide](https://lucide.dev)** — a stroke-based, 24×24 set with a 1.5px stroke weight that matches the rest of the brand's restraint.

**Rules**

- **One icon set, one weight.** Lucide at `stroke-width="1.5"`. Mixing weights or styles is a hard no.
- **24px nominal**, scaled down to 16/20px on dense UI; never scaled up past 32px (use a graphic instead).
- **Inherit color from `currentColor`.** Icons are never colored; they take their color from text. Ember is reserved.
- **Pair icons with labels** wherever possible. Icon-only controls require a tooltip and an aria-label.
- **No emoji as icons.** No unicode glyphs (★, →, ✓) substituting for icons in product UI — use the proper Lucide glyph. Em-dash and en-dash in copy are fine.
- **No filled / duotone icons** in the same view as outlined ones.

**Loading**

In HTML mocks, link Lucide from CDN:

```html
<script src="https://unpkg.com/lucide@latest"></script>
<i data-lucide="arrow-right" stroke-width="1.5"></i>
<script>lucide.createIcons();</script>
```

If a needed glyph isn't in Lucide, draw it as a 24×24 SVG with `stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"` so it sits next to the rest cleanly.

---

## Caveats — what's substituted or assumed

- **Fonts:** No `.ttf`/`.woff2` files were provided. The system loads "Google Sans" and "Google Sans Code" from Google Fonts — note that **Google Sans is not freely licensed for commercial use outside Google products**. If you need a drop-in alternative, *Product Sans Vista* / *Open Sans* / *Inter* approximate the geometry. Flag back to the team for the licensed font files if shipping externally.
- **Logo:** A single circular mark was provided — no wordmark, no clearspace rules, no minimum size, no monochrome reverse spec. Defaults assumed below; please confirm.
  - Minimum mark size: 24px digital, 8mm print.
  - Clearspace: `0.25 × mark height` on all sides.
  - Reverse: same path, color-flipped.
- **Color accent (ember):** `#ED5A35` was chosen by the system to give "minimal monotone" a single warm note. Replace with the brand's actual accent if/when one exists.
- **Tone & copy examples** above were written by the system based on the "elegant, impossible, three-person crew" prompt. Read them, push back, swap them.

---

## How to use this system

1. **Link the tokens.** `<link rel="stylesheet" href="/colors_and_type.css">` and use the CSS custom properties everywhere. Don't hardcode colors or font sizes.
2. **Use the UI kit components** in `ui_kits/crew-t-web/` as the canonical recreation of buttons, inputs, headers, etc.
3. **Read the SKILL.md** before generating new artifacts — it contains the rules an agent needs to design *as Crew-T*, not *like Crew-T*.
