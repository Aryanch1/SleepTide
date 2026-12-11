# SleepTide — Design

## Identity: "midnight calm"

The quiet hour before sleep: deep indigo rooms, lavender lamplight, and moon cream type on dark navy, with a moon that fills with light as the evening gets done.

- **Layout structure:** a vertical "night timeline" home — Tonight's wind down checklist flows downward step by step on a lavender line, under a typographic moon-phase header. Not a dashboard grid, not a feed of cards.
- **Navigation pattern:** a simple FLAT DARK BOTTOM TAB BAR (Tonight | Log | Coach | Settings) with moon-phase glyphs — a plain bar fixed to the bottom edge, no floating pill, no glass chrome, no top segmented control.
- **Hero treatment:** a typographic moon-phase header — a big Playfair Display serif "Good night" greeting, the moon phase for tonight's progress, and tonight's readiness score as a big serif number beside a moon that fills with light. No photo hero, no wave circle, no progress ring.
- **Card shapes:** deep indigo cards at 28px radius with soft black shadows on the navy ground; checklist rows hang on a vertical timeline line with round moon-dot toggles; log nights are quiet stacked cards with crescent quality marks.
- **Detail treatment:** Add a night and Edit checklist are full screens with chip pickers and in-place confirmations. No overlapping sheet.
- **Display font:** Playfair Display 700/800 via @expo-google-fonts/playfair-display — a serif, chosen for the night-time editorial calm (WaterWise used Outfit, a sans).
- **Palette:** deep indigo #1B2140 (primary surfaces), lavender #A78BFA (accent, light, selected states), moon cream #F6F1E7 (display type), dark navy ground #12162E, soft periwinkle body text #C9C4DC, warm moon gold #F2C879 for quality marks.
- **Refresh motif:** a moon filling with light — the header moon button brightens and grows as a refresh runs; native pull-to-refresh uses the lavender tint.

## Tokens

- Spacing: 8pt grid (4/8/16/24/32/48). Radii: cards 28, sheets 36, inputs 22, pills fully round, timeline dots fully round at 30px.
- Type: Playfair Display 800 display (36 compact / 50 wide), Playfair Display 700 titles, system body with 700 strong weight, 11px tracked labels.
- Buttons: primary = lavender gradient pill with a soft lavender glow shadow and a spring press to 0.95 plus a light haptic; secondary = flat dark surface pill; chips pop (scale bounce) on selection; loading = three bouncing lavender dots.
- Glass: two-layer frosted glass (outer view carries background and shadow, inner overflow-hidden view clips the expo-blur layer) for the coach tip and settings cards, in a dark tint that fits the night theme.
- Motion: Reanimated springs for presses and entrances, staggered rises on the log list, the moon fill easing with readiness, the refresh moon filling with light in a loop.

## Full screen inventory

1. **Splash** — navy ground, cream moon mark (app.json splash).
2. **Welcome** — moon mark, big Playfair headline, intro, the four standard options (Continue with Google / Create account with name + email + password + confirm / Log in with Forgot password / Continue without an account, per-visit guest), disclaimer at the foot.
3. **Tonight (home)** — moon refresh button, serif greeting + moon phase line, readiness score as a big number with the filling moon, streak line, DEMO badge when demo data is present, the night timeline checklist with moon-dot toggles and in-place done notes, Log last night CTA, coach preview card (two-pane at 840px and up), empty state, disclaimer.
4. **Log** — streak headline, average quality, Add a night CTA, logged night cards (times, duration, quality crescents, note, in-place remove), empty state, route to History.
5. **Add a night** — bedtime chips, wake time chips, quality chips 1 to 5 with labels, optional note field, live duration line, in-place confirmation with See the log / Add another. Selections start fresh every visit.
6. **Checklist detail/edit** — every step with tick state, remove per step, add-a-step form (label + time) with in-place confirmation, start-tonight-fresh (untick all).
7. **Coach** — tonight context numbers, Ask the coach with bouncing dots while working, tip card in two-layer dark glass with LIVE AI / DEMO badge, empty state before the first ask, disclaimer.
8. **History** — streak headline, logged nights with quality bars and DEMO labels, saved night history with one-tap reuse and an in-place reuse note, route to Settings for clearing.
9. **Settings** — profile card (avatar, email, sign-in method, display name, picture change, password reset, sign out) or guest card routing to Welcome; tonight checklist card (edit / start fresh); demo data clear; history with one-tap reuse and clear history; help and about with disclaimer.
10. **Help** — disclaimer first, then plain Q&A cards (how it works, readiness score, DEMO vs LIVE AI, streak, privacy, fresh-start rule), back to Settings.

## Transition plan

- Tab switches use the stack slide_from_right animation; the active tab lifts its surface fill and lavender glyph.
- Ticking a timeline step springs the moon dot to its filled lavender state and the readiness moon fills further; the step line shows the done note in place.
- Adding a night prepends it to the Log with a staggered rise; removing a night swaps the card in place to a "Removed" line while the streak updates.
- The coach tip fades and rises as one dark glass card; the Ask button swaps to bouncing dots while it works (no frozen screen, skeleton-style loading).
- The moon refresh fills with light in a loop while a refresh runs, then settles with a spring.

## Responsive plan

Breakpoints via useWindowDimensions and theme tokens: under 600 (phones 5 to 7 inch) single column, pad 18; 600 to 840 wider content cap 620, pad 24; 840 to 1280 two-pane (timeline left, coach right), content cap 980, pad 30; 1280 and up centred shell, cap 1080, pad 36. Tap targets stay at least 44px, no horizontal scrolling, layouts reflow on resize, rotation and unfold. Widths to verify on the live build: 360, 390, 430, 600, 840, 1024, 1440 CSS px (local export verified in this build; live check is a publish step).

## Per-screen quality + distinctness (honest self-scores, vs the previous app)

Previous app (WaterWise): teal/aqua on pale mist (light theme), Outfit sans, TOP SEGMENTED control, animated wave circle hero, round droplet quick-add buttons, droplet refresh motif.

| Screen | Quality /10 | Distinctness /10 | Why |
|---|---|---|---|
| Welcome | 8 | 9 | Dark navy ground, serif headline and moon mark replace the mist ground, sans headline and droplet. Same proven account flow. |
| Tonight home | 9 | 10 | Night timeline checklist, typographic moon-phase header, big serif readiness number and a flat bottom bar — no segmented control, no wave circle, no droplets. |
| Log | 9 | 9 | Night cards with crescent quality marks and durations; WaterWise had no log tab at all. |
| Add a night | 9 | 9 | Bedtime/wake/quality chip flow has no analogue in the drink stepper flow. |
| Checklist edit | 8 | 9 | A dedicated edit screen for the timeline; new pattern in the series. |
| Coach | 8 | 9 | Dark glass single-tip card on navy; WaterWise used light glass on mist. |
| History | 8 | 9 | Quality bars per night plus reuse list, re-skinned to indigo/lavender/Playfair. |
| Settings | 8 | 8 | Same account machinery (by design), re-skinned dark with a checklist card instead of a goal editor. |
| Help | 8 | 8 | Same Q&A card pattern, new content and dark skin. |

No screen could be mistaken for WaterWise: different theme polarity (dark vs light), font family and class (serif vs sans), palette, navigation chrome (flat bottom bar vs top segmented control), hero (typographic moon phase vs wave circle), card language and refresh motif (filling moon vs stretching droplet).
