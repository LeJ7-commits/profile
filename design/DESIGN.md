# Design system

Adapted from the **monopo saigon** style reference (refero.design): *a monochrome
editorial gallery floating on molten light.*

Tokens live in two places, kept in sync by hand:

| File | Purpose |
|------|---------|
| `src/styles/tokens.css` | Runtime source. A Tailwind v4 `@theme static` block, so each token is a utility class **and** a CSS variable. |
| `design/tokens.json` | The same tokens in W3C DTCG format, for Figma / Style Dictionary. |

## Principles kept from the reference

- **Near-monochrome interface.** Ink and paper tinted a few degrees toward the green anchor (`#070c0a`, `#f9faf7`), plus a few greys. Tailwind's default palette is wiped
  (`--color-*: initial`), so a stray `bg-blue-500` won't compile.
- **Colour is media, never UI.** Aurora colour shows up only as backdrop light (see below), never
  as text, borders or controls. The diagrams and the results ribbon count as media.
- **Radius is 0 or pill.** Cards, images and links are sharp. Buttons and tags are 75px pills.
  Nothing in between.
- **No shadows.** Surfaces separate through black/white bands and 1px hairlines.
- **Whisper weights.** 78px headlines at weight 300, display at 400. Never 600+ above 45px.
- **Patient motion.** `cubic-bezier(0.19, 1, 0.22, 1)` at 0.8–1.25s. One switch, `<html data-motion>`, stops all of it: set from `prefers-reduced-motion`, flipped by the pause button in the nav.
- **Editorial layout.** 1078px container, left-aligned copy. Round before square: pills, circles and waves, no cards.

## Deliberate departures

| Reference | Here | Why |
|-----------|------|-----|
| Iridescent sage → amber → oxblood | **Aurora:** deep forest ink, jade `#32a886` and deep teal `#0e4c40`, with pale gold `#ecc470` kept to thin highlights | One anchor hue (green) with a warm accent. Violet and blue were dropped: Hallmark's Floor bans the purple-to-blue gradient as the stock generated look. Nordic aurora over a Stockholm night. |
| One chromatic gesture per page (hero only) | **Aurora throughout:** the live shader in the hero, the results ribbon and the close; soft washes behind two roles; jade and gold beads in the diagrams | Jay's call: carry the motion through the page while text and controls stay monochrome. |
| Video / canvas media | A small WebGL shader (`src/scripts/aurora.ts`) that reads the `--aurora-*` tokens | About 3 KB instead of a video. Pauses when off-screen, holds a still frame under reduced motion, and falls back to a CSS gradient without WebGL. |
| Roobert | Inter Variable (self-hosted via Fontsource) | Roobert is a commercial licence and is no longer in the font stack, since nothing loads it. Add it back to `--font-sans` if you license it. |
| Fixed px type scale | Fluid `clamp()` down to phone sizes | The 225px display has to survive at 390px wide. |
| Uppercase tracked nav and labels (11px) | Sentence-case labels in the body face at 14px, untracked | Hallmark's Floor (gate 67) rules out tracked capitals as the stock label. Section labels above headings were removed too (gate 54): each heading names its own section. |

## Page, in order

| Section | The one idea | How it shows |
|---------|--------------|--------------|
| Hero | Who, where, what | Live aurora, the name, two actions |
| Results (`Results.astro`) | What the work cut | One aurora ribbon, 100% high on the left and `left`% high on the right, **to scale**. Six results drive it; it moves on by itself until the visitor picks one |
| Pipeline (`Pipeline.astro`) | Bad data is stopped | Jade rows flow to the reports, gold rows drop out at the checks. "Send a bad row" sends one through |
| Tools (`ToolField.astro`) | The stack | Every tool in one large paragraph; one group at a time in full ink |
| Work (`Experience.astro`) | Where | One line and one small diagram per role; every detailed result sits under "All results" |
| Contact (`Footer.astro`) | Write to me | The aurora again, the email as the one filled button |

## Motion inventory

Plain TypeScript and CSS, no animation library. The content is final and readable without JavaScript.

| Effect | How |
|--------|-----|
| Live aurora | `AuroraCanvas.astro` → WebGL shader in `aurora.ts`; pauses off-screen; `flow` makes it drift sideways |
| Ribbon | The canvas behind a `clip-path` polygon from `ribbon-path.ts`. The point count never changes, so CSS eases between shapes |
| Flow diagrams | SVG circles on CSS `offset-path`; they rest while off-screen |
| Word rise, block reveal | Once each, as they are scrolled to |
| Magnetic pills | Fine pointers only, up to 6px |

## Design passes

- **2026-10-30:** Hallmark polish (12 FAIL and 17 REFLEX to 0 and 0).
- **2026-12-18:** redesign around moving visuals, then three Hallmark and three Impeccable rounds.
  Two Hallmark gates are waived, with reasons, at the top of `src/styles/global.css`. Impeccable's
  `organic-clip-path` is a knowing exception: the ribbon is a to-scale data shape, not a torn edge.
  Text over the aurora is measured at its brightest passing pixels: 4.5:1 or better for copy, about 3:1 for the display heads.
