---
name: crew-t-design
description: Use this skill to design or build anything for Crew-T, such as interfaces, slides, posts, posters, motion or copy. It holds the colors, type, components, patterns, motion, voice and assets.
user-invocable: true
---

Read `README.md` first, then the file for the job: `Voice.md` for words, `Motion.md` for anything that moves, `Platforms.md` before building for iOS or Android, and `components/<Name>/README.md` before using a component.

For mockups and one-off pages, write static HTML that links `tokens.css` and `components/bundle.css`, and copy the assets you need. For production code, take values from `tokens.json` or `tokens.css`. If the request is vague, ask what it's for before you design.

## Hard rules

- The name is always `Crew-T`: capital C, hyphen, capital T.
- Three grounds, set with `data-theme`: `black` (default), `orange`, `blue`. One ground per view.
- Reading text sits on black. Orange is for covers, openers and posters.
- One acid thing per view: the thing to press, or the thing to see. A picked item is filled with ink, never acid.
- NK57 Monospace speaks: name, titles, numbers, labels. IBM Plex Sans explains. IBM Plex Mono is for code. Anuphan is for Thai.
- 8px between blocks, 24px inside them. A panel stops where its content stops.
- Icons are Lucide, 24px, line set to 1.5px, never filled.
- One pattern on one ground, never behind words, never in an app screen.
- Motion clicks at twelve ticks a second, one move at a time. The mark never moves. Apps only use `fill`.
- Stamps carry the word: OK, CHECK, DANGER, OFFLINE. Red and yellow mean nothing else.
- No shadows, blur, gradients, emoji or exclamation marks. On iOS and Android, the system's own bars keep their material.
- Lowercase by default, numbers over adjectives, no marketing slop.
- Build from the real components, unchanged. If something is missing, say so before inventing it.
- Never ship the first output. Mark made-up data as made up.
