# Motion

Loud things move, tools don't. Every move comes from one of the four patterns. If it doesn't, it isn't ours.

## Four moves

- **Turn** (dial). Quarter tiles click round, 90° at a time, and the mark in the middle never moves. For covers, and the way into the logo.
- **Fill** (meter). Segments light up and stop on the number. For numbers, progress and loading.
- **Flip** (static). Letters are noise until one word locks in. For names and titles.
- **Cut** (the grid). Flat blocks land on the grid until they are the next scene. For getting from one thing to another.

## One clock

- Twelve ticks a second, 83 ms each (`--ct-tick`). In a 24 fps film each drawing stays for two frames.
- 1 tick: a letter flips, a segment lights.
- 4 ticks, 333 ms (`--ct-t-4`): a tile turns, a block lands or leaves.
- 12 ticks, 1 second (`--ct-t-12`): a meter fills.
- Neighbours start one tick apart.
- Move, then hold. The hold is longer than the move before it, and words people read hold for 12 ticks or more.

## Three curves

| Curve | When | cubic-bezier | CSS |
| --- | --- | --- | --- |
| Ease out | Coming in: blocks landing, bars filling | 0, 0.7, 0.4, 1 | `--ct-ease-out` |
| Ease in | Leaving: tiles closing, bars emptying | 0.6, 0, 1, 0.3 | `--ct-ease-in` |
| Ease in-out | Moving across: turns, anything that stays on screen | 0.7, 0, 0.3, 1 | `--ct-ease-in-out` |

- Ease in is ease out played backwards.
- Use the plain curve in Figma or After Effects, then hold every drawing for one tick. In CSS use the ready-made stepped versions: `--ct-out-4`, `--ct-in-4`, `--ct-in-out-4` and `--ct-out-12`.
- A flip has no curve. It counts ticks.
- No bounce, no spring, no overshoot. Linear is only for something that never stops, like a clock.

## Where it moves

- **Film and posts:** all four, one at a time, with a cut between scenes.
- **Slides:** a cut between slides, and one move on a slide, once.
- **Stories:** one move, then hold. The words stay still from the start.
- **App and dashboard:** only Fill, for loading and values. Buttons, tabs, pop-ups and color changes switch at once. `Skeleton` keeps its slow two-step blink.
- **Someone else's platform:** their bars, sheets and gestures move their way. See `Platforms.md`.
- **Reduced motion switched on:** nothing moves. Show the finished frame.

## Never

- Fade, blur, zoom, bounce, or two moves at once.
- Turn, stretch or draw on the mark itself.
- Move words people are reading.
- Loop anything in an app or on a slide.
- Flash a large area three times a second or more.

## The logo intro

3 seconds, 36 ticks, on orange. The mark is there from the first frame and never moves. Tiles open out from it (ticks 0 to 10), turn once (2 to 12) and close back towards it (9 to 18). The name flips in, letter by letter (18 to 26). Hold to 36.
