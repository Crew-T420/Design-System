The four moves as CSS classes, in `components/bundle.css`: `ct-turn`, `ct-fill`, `ct-flip` and `ct-cut`. Each one runs once and stops on the finished state. Set `--i` on neighbours (0, 1, 2 …) to start them one tick apart. `is-loop` repeats a move every 4 seconds, for demos only.

- **`ct-turn`** goes on a quarter tile. It turns 90° into place in 4 ticks on `--ct-in-out-4`. Never on the mark.
- **`ct-fill`** goes on a `Meter`. Its segments light up on the ease-out curve and stop on the value, within 12 ticks.
- **`ct-flip`** goes on a word, one `<i>` a letter. Each letter shows 3 ticks of noise, then locks. Put the word in `aria-label` and hide the letters from screen readers.
- **`ct-cut`** goes on a block of flat color. It lands from the left in 4 ticks on `--ct-out-4`; add `ct-cut--right`, `ct-cut--top` or `ct-cut--bottom` for the other sides.

With reduced motion switched on, all four show the finished state at once. The rules for when to use them are in `Motion.md`.
