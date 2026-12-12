# The Tech Tune — studio design system

Source of truth: the studio homepage (`app/(studio)/page.tsx`, `components/studio/home.tsx`, `app/(studio)/studio.css`).

When designing or building any new page, section, or component, match this system. Reuse the CSS variables and class patterns in `studio.css`. Do not invent a second palette, a second typeface, or a second button style.

The Tailwind theme in `tailwind.config.ts` (slate ink, sky CTA, IBM Plex Sans) belongs to the legacy site. Do not use it on studio pages.

If a generic landing-page skill conflicts with this file, this file wins.

## Character

Editorial studio poster, not a SaaS template. Warm paper, near-black ink, and three accent fields: coral, lavender, lime. Headlines are enormous and tightly tracked. Corners on chrome are square. Color arrives as full-bleed bands, not as tints, gradients, or shadows. The motif is a signal: the wave mark, a coral dot, and short uppercase labels such as `ON AIR`.

One typeface. One easing curve. One frame width. Sections alternate between white and a single accent field.

## Color

Define these on `:root` and use the variables. Never hard-code a new hex for UI.

| Token | Value | Use |
|---|---|---|
| `--studio-base` | `#ffffff` | Page background, default sections |
| `--studio-cream` | `#f8f4e9` | Text on ink buttons and the footer |
| `--studio-ink` | `#181716` | Text, footer, ink buttons, inverted hover |
| `--studio-coral` | `#ff694b` | Fills only: primary button, contact band, status dot |
| `--studio-coral-type` | `#bc422f` | Coral used as type or icons on light backgrounds |
| `--studio-purple` | `#b6a4ef` | Hero art field, about band, design service hover |
| `--studio-lime` | `#e0f682` | Signal strip, testimonials, grow stage, selection, hover inversion |
| `--studio-paper` | `#efeadf` | Quiet rows: services, closed stages, header button |

Supporting tints already in use. Do not add more.

- Strategy hover `#e6d9fc`
- Design stage `#ded1fa`
- Develop stage `#ebdfcd`

Dark work variant, only inside `.studio-work`:

| Token | Value |
|---|---|
| `--work-ground` | `#171715` |
| `--work-ink` | `#f5f1e8` |
| `--work-lime` | `#ddf36a` |
| `--work-lavender` | `#a995f5` |
| `--work-coral` | `#ff7257` |

Rules:

- `#ff694b` is a fill. Small text and icons on white or cream use `#bc422f`.
- A section gets one background color. Do not mix two accents in the same band.
- Body text is always ink on a light field, or cream (`#f5f1e8` / `#f8f4e9`) on ink or on the dark work ground.
- Lime and coral are loud. Use them for one band or one control, not as a wash behind long reading text.
- Selection is lime with ink text.
- No gradients, glass, or drop shadows on light UI. Shadows exist only on work cards (`0 24px 50px rgb(0 0 0 / .28)` on the panel, a softer one on screenshots).
- Illustration colors (record vinyl, spark, ribbon) stay inside the hero artwork. Do not pull them into layout.

Band order on the homepage, for reference: white hero, lime signal strip, white services, dark work, purple about, white process, lime testimonials, coral contact, ink footer. New pages should keep this rhythm: white for reading and lists, one accent for a statement, ink for the close.

## Typography

Manrope only, loaded as `Manrope:wght@400..800`. Fallback: `system-ui, sans-serif`.

| Role | Size | Weight | Line height | Tracking | Notes |
|---|---|---|---|---|---|
| Hero title | `clamp(57px, 6.35vw, 104px)` | 800 | `.94` | `-.067em` | One sentence. Breaks are authored, not wrapped by the browser (`text-wrap: initial`). |
| Hero accent | `clamp(29px, 3.7vw, 62px)` | 800 | `1` | `-.062em` | Coral-type. Sits under the title with `.35em` of space. |
| Section title | `clamp(45px, 7.7vw, 114px)` | 800 | `.96` | `-.069em` | Usually two short lines with a `<br>`. |
| Service title | `clamp(26px, 4vw, 56px)` | 800 | `1.06` | `-.073em` | |
| Stage title | `clamp(16px, 2.05vw, 31px)` | 800 | `1` | `-.064em` | |
| Brand | `clamp(20px, 2vw, 28px)` | 800 | `1` | `-.085em` | Wordmark plus a coral period. |
| Signal line | `clamp(21px, 2.9vw, 45px)` | 800 | `1` | `-.075em` | |
| Eyebrow | `13px` | 800 | `1` | `.1em` | Uppercase. A `9px` coral disc sits `9px` to its left. |
| Intro / aside | `clamp(16px, 1.45vw, 22px)` | 400 | `1.55` | `0` | Cap the measure. See layout. |
| Body | `16px` | 400 | `1.55` | `0` | |
| Nav | `15px` | 700 | — | `0` | |
| Button and text link | `15px` | 800 | `1.2` | `0` | |
| Meta / footer small | `14px` | 700 | — | `0` | |
| Art label | `clamp(9px, 1vw, 14px)` | 800 | `1.35` | `.12em` | Uppercase, pinned to artwork corners. |

Mobile hero title drops to `clamp(37px, 10.28vw, 75px)` under `760px`, and to `clamp(43px, 6.6vw, 74px)` under `1050px`. Follow the same clamp pattern rather than picking a single desktop size.

Composition:

- Headlines are sentence case. Uppercase is reserved for eyebrows, art labels, and the footer column labels.
- `h1` and `h2` use `text-wrap: balance` except the hero title. Paragraphs use `text-wrap: pretty`.
- Put a line break in display type where the poster needs one (`Big ideas.<br>Good people.`). Do not let a headline run as one long gray paragraph.
- Supporting copy is short and narrow: hero `40ch`, section intro `32ch`, about `39ch`, contact aside `24ch`. If a paragraph needs more than ~40 characters of width, it is too long or it belongs in a list.
- The coral period in the wordmark (`.studio-brand-dot`) is part of the logo. Keep it.

## Layout

| Token | Value |
|---|---|
| Frame | `width: min(100% - var(--studio-gutter) * 2, 1460px); margin-inline: auto` |
| `--studio-gutter` | `clamp(20px, 4.65vw, 78px)` |
| `--studio-space` | `clamp(72px, 9.5vw, 152px)` section padding |
| Intro gap under the title | `clamp(36px, 5vw, 78px)` |

Section intro is a two-column grid: title in the first column, a narrow paragraph in the second (`minmax(250px, 30%)`), aligned to the end. It collapses to one column under `760px`.

Other splits, always collapsing at `760px`:

- Hero: `1.05fr / 1fr`, gap `clamp(20px, 3.2vw, 54px)`
- About: `1.55fr / 1fr`
- Testimonials: `1.35fr / 1fr`, aligned end
- Contact: `1.7fr / 1fr`, aligned end
- Footer: `1.15fr .65fr 1.05fr 1fr`

Align text to the start. Do not center headlines or body copy in a wide column. The only centered objects are icons inside a square and the skip link.

Breakpoints already in the system: `1050px`, `900px`, `760px`, `490px`. Add rules at those widths before inventing new ones.

## Shape, icons, motion

Square by default. Radius is a privilege of the work gallery only.

- Buttons, header, service rows, stages, about mark, menu: `border-radius: 0`.
- Work panel: `28px`. Screenshot: `14px`. Phone frame: `22px` (desktop `26px`).
- The only circles are status dots (hero label, edition mark) and the focus outline is a `2px` solid `currentColor` ring, offset `4px`.
- About mark: `76px` ink square, lime wave, rotated `-9deg`.

Icons are Lucide, `stroke`, sized `14`–`22`. Meaning is fixed:

- `ArrowUpRight` — forward action, external, share
- `ArrowDownRight` — secondary, “look further down”
- `ArrowDown` / `ArrowUp` — in-page jump
- `Plus` — disclosure; it rotates `45deg` when open

Hover on a button or text link moves its icon `translate(2px, -2px)` over `.35s`. Active buttons step down `2px`. Links underline with `text-underline-offset: .25em` to `.35em`. Do not fade links to gray.

Easing is `--studio-ease: cubic-bezier(.22, 1, .36, 1)`.

- Reveal: opacity `.92 → 1`, `y: 14 → 0`, `.65s`, once, in-view amount `.14`. Stagger siblings by about `.045s`–`.12s`.
- Hero art floats `y: [0, -8, 0]` over `4.4s`, hover scale `1.025`.
- Open panels: opacity `.8` and `translateY(4px)` over `.42s`.
- Work images scale to `1.03` over `.7s` on hover.
- Honor `prefers-reduced-motion`: no float, no transform, near-zero durations.

## Components

**Header.** Three columns: brand, centered nav, paper button at the end. Nav is `15px` / `700`. The header button is paper, borderless; hover turns it ink with cream text. Below `760px` the nav and button hide and a details menu opens on an ink panel with `22px` / `800` links.

**Primary button** (`.studio-button.studio-button-coral`). Coral fill, no border, ink label, arrow. Min height `48px`, padding `10px 17px`, gap `16px`, size `15px` / `800`. Hover swaps the fill to lime. One primary button per view.

**Ink button** (`.studio-button-ink`). Ink fill, cream label. Hover swaps to lime with ink text. Use on coral or lime bands, where a coral button would disappear.

**Text link** (`.studio-text-link`). No fill. `15px` / `800`, gap `7px`, min height `44px`, trailing arrow. This is the secondary action beside a button, never a second filled button.

**Service row.** Paper block, `5px` gap between rows. Summary is a four-column grid: color tile, title, one-line description, plus. Hover and open state fill the row with that service’s color (purple, lime, coral, `#e6d9fc`). Icon tile is a square, `clamp(46px, 5.1vw, 75px)`, glyph at `67%`.

**Process stages.** A flex row of paper and tinted panels, `4px` gap. Closed flex is `1`, open flex is `4`. First stage starts open. Summary is a single line plus a plus icon.

**Statement bands** (about, testimonials, contact). Display title on the left, a short stack on the right: one paragraph, then a button or a list. Lists are plain discs, tight (`li + li` margin `.42em`).

**Footer.** Ink background, cream text. Column labels are lime and `800`. The wordmark’s mark and period switch from coral-type to coral. Bottom bar is `14px`.

## Voice

Short, warm, specific. Contractions are normal. Say what we do in plain words: design, develop, grow. The line “We make digital click.” is the studio line; do not paraphrase it into a tagline stack.

Headlines are claims a person could say out loud (“Good ideas deserve a great digital life.”). They are not feature lists and not “Unlock your potential.” Supporting sentences stay under two lines. Name the output of a step (“A brief we can build from”) instead of describing the process in the abstract.

Button labels are invitations: “Let’s talk business”, “Start a project”, “Explore our work”. Do not use “Submit”, “Learn more”, or “Get started”.

## Building a new page

1. Load Manrope and `studio.css`. Set the page background to `--studio-base` and the text color to `--studio-ink`.
2. Wrap content in `.studio-frame`. Section padding is `.studio-section`.
3. Open with an eyebrow (optional), a display title with an authored line break, and one narrow paragraph.
4. Use white for anything the reader studies. Spend coral, purple, or lime on a single statement band.
5. Close with one ink or coral action and a text link if there is a second path.
6. Keep every new color, size, and radius inside the tokens above. If a layout needs a number that is not listed, derive it with `clamp()` in the same spirit as the homepage.
7. Check `760px` and `490px`. The grid becomes one column; display type gets smaller; the header becomes the menu.
8. Interactive targets stay at least `44px`. Focus rings stay visible. Motion respects reduced motion.

Do not:

- Introduce Inter, a serif, or a second weight system.
- Use blue, slate, or the legacy Tailwind palette.
- Put coral `#ff694b` on small text.
- Round buttons, inputs, or section cards.
- Center a hero, add a gradient mesh, or float cards on soft shadows.
- Place two filled buttons side by side.
- Write a headline without deciding where the line breaks.
