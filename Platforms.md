# Other platforms

## The rule

The platform owns the furniture. Crew-T owns the voice.

When this design is built on someone else's system, use that system's own bars, sheets, menus, pickers and gestures, with its own material and motion. On iOS that means Liquid Glass. On Android it means Material 3. Crew-T comes through in the color, the type, the numbers, the charts and the words. Never rebuild a system control just to make it look like ours.

Two questions settle most arguments. Would someone who uses that phone every day know how to use this without thinking? And with the mark covered, would you still know it's Crew-T? Both have to be yes.

## Who owns what

- **Theirs:** tab bar, top bar, sidebar, sheets, alerts, menus, keyboard, date and time pickers, back gesture, haptics, motion, text size settings, light and transparency settings.
- **Ours:** the three grounds, `acid` for the one thing to press, NK57 for titles and numbers, `Stamp`, `Meter`, all charts, `Table`, the content panels, the mark and the wording.
- **Shared:** corner radius, spacing and icons. Take the platform's value inside its controls and ours inside the content.

## iOS, iPadOS and macOS

- Use the system tab bar, toolbar, sidebar, sheet and alert. They get Liquid Glass by themselves, so remove our `ground` fills and hairlines from them. `AppTabBar`, `TopBar`, `SideRail` and `Dialog` are then only a guide for order, labels and wording.
- Glass is for the layer that floats: navigation and controls. Content stays flat. Our panels keep their 7% tint and never become Liquid Glass.
- One glass button may be tinted `acid`, the main action. Everything else stays untinted.
- Let content run under the bars. An orange or cobalt block showing through the glass is exactly the blend we want.
- System icons (SF Symbols) inside system bars, Lucide inside our content. Don't mix both in one row.
- Support Dynamic Type, Reduce Transparency, Increase Contrast and Reduce Motion. Check that text on glass still reads over all three grounds.
- On versions without Liquid Glass, use that version's standard bars.

## Android

- Use the Material 3 navigation bar, rail, top app bar, sheets and dialogs, with their own ripple and motion.
- Theme them instead of redrawing them: `primary` is acid with black on it, `surface` is `ground`, `onSurface` is `ink`, `error` is alarm with black on it. Shapes: 20 for cards, 12 for fields, full for buttons.
- Keep the brand colors fixed. Colors taken from the wallpaper are off by default, because acid, hazard and alarm mean something here.

## Web and anything else

- On the web there is no house style to respect, so use the Crew-T components as they are. On phones, use the browser's own date picker and select.
- Anywhere else (Windows, a watch, a car, a mini program): same rule. Look up that system's current guidelines first, take its navigation and controls, and bring our color, type and words.

## What this bends

"No blur, no shadows, and only our four moves" is a rule for what Crew-T draws. What the platform draws keeps its own blur, shadow and motion. Don't add them to our parts to match.

Sources: Apple Human Interface Guidelines, Materials, and Adopting Liquid Glass; Android Developers, Material Design 3 in Compose. Read in December 2026. These systems change, so check them again before building.
