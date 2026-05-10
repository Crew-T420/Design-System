---
name: crew-t-design
description: Use this skill to generate well-branded interfaces and assets for Crew-T, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation

Crew-T is a three-person crew known for "elegant, impossible" work. The brand is **monotone, restrained, technical**. Two fonts (Google Sans + Google Sans Code), one ink-on-paper ramp, one ember accent used sparingly.

**Always start by:**
1. Linking `colors_and_type.css` for tokens.
2. Reading the relevant README sections (Content Fundamentals, Visual Foundations, Iconography).
3. Reusing components from `ui_kits/crew-t-web/` rather than reinventing.

**Hard rules — never violate without confirming:**
- The brand name is **always `Crew-T`** (hyphen + capital T). Never `Crew T`, `crewt`, `Crew-t`. Full legal name `Crew-T420` exists but is essentially never used in visible copy.
- No emoji. Anywhere.
- No gradients, no noise textures, no decorative illustrations, no "playful" overshoot animations.
- Sentence case for all UI copy. Eyebrow labels are uppercase mono with `+0.06em` tracking.
- One ember accent per view, max. Default "primary" is ink, not ember.
- Hairlines before shadows. Default card has a 1px border, not a shadow.
- Lucide icons only, 1.5px stroke, 24px nominal, `currentColor` fill.
