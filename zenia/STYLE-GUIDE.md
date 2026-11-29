# Zenia — build and style guide

How this site is put together. Values here are the ones actually in the code,
not aspirations. If you change a token, change it here too.

Everything lives in `zenia/`: `styles.css` is the global sheet, and newer
sections carry their own CSS file next to the component (`WorkPage.css`,
`ServicesPage.css`, …). There is no Tailwind on this site.

---

## Colour

Defined once in `:root` in `zenia/styles.css`.

| Token | Value | Used for |
|---|---|---|
| `--ink` | `#0b001a` | Default text, dark surfaces, solid buttons |
| `--muted` | `#6c6575` | Body copy that sits back from the headline |
| `--gray` | `#f5f5f7` | Light card surfaces, pills, the progress track |
| `--lavender` | `#e4d8ff` | Accent surface (FAQ card, "Log in" button) |
| `--green` | `#b4ffa8` | Accent surface |
| `--blue` | `#adddff6e` | Accent surface (translucent) |

Page background is `#fff`; body text is `--ink` at 400/16px/1.6.

### Greys that are not tokens

These recur but live inline. Prefer one of these over inventing a new value:

| Value | Used for |
|---|---|
| `#96969b` | **Second line of a two-tone heading** (see below) |
| `#84788f` | Small labels above a title (breadcrumb, case meta) |
| `#8f8f98` | Muted copy on the dark portal section |
| `#a6a1ad` | Tertiary detail (card year) |

### Dark surfaces

`#0b001a` (`--ink`) for the footer and portal; `#09080a` for the mobile menu
panel and backdrop. White text on both.

---

## Type

One family: **Manrope** (`--font`), weights 400/500/600 loaded as local woff.
Headings are **500**, never bolder. Body is **400**.

### The scale

| Level | Size | Line height | Letter spacing |
|---|---|---|---|
| Homepage hero `h1` | `clamp(48px, 5.45vw, 81px)` | 1.13 | -0.03em |¹
| **Page title** (`/work`, `/services`) | `clamp(42px, 5.2vw, 76px)` | 1.07 | -0.05em |
| Case study title | `clamp(38px, 4.6vw, 66px)` | 1.07 | -0.05em |
| Section heading `h2` | `clamp(36px, 3.55vw, 52px)` | — | — |
| Card / sub heading | `clamp(27px, 2.6vw, 38px)` | 1.15 | -0.035em |
| Subtitle beside a title | 18px | 1.7 | — |
| Body | 16px | 1.6–1.8 | — |
| Small label, pill, meta | 12–15px | 1.4 | — |

¹ `.hero h1` is declared twice in `styles.css` (lines ~253 and ~1813). The
second wins; the first is dead. Edit the later one.

`/work` and `/services` share one title size. If you change one, change both —
they are meant to read as the same level.

### Two-tone headings

The house pattern: first line in `--ink`, continuation in `#96969b`.

```jsx
<h1 className="page__title">
  Work that we
  <br />
  <span>are proud of</span>
</h1>
```

Used on `/work`, `/services`, `/contact`, the portal section and the Statement.
In running text (the portal points) the same effect is `<strong>` in white or
ink against a muted paragraph.

### Mobile steps

Clamps handle most of it. Page titles take explicit steps so they match across
pages: **44px at ≤760px**, **37px at ≤370px**.

---

## Layout

### Container

```css
.container {
  max-width: 1376px;
  width: calc(100% - 96px);
  margin-inline: auto;
}
```

Gutter narrows by breakpoint: **96 → 64 → 40 → 32px** total, i.e. 48 / 32 / 20 /
16px a side. Anything breaking out full-bleed has to pad back in by the same
amount at each step, or it stops lining up with the text above it:

```css
width: 100vw;
margin-left: calc(50% - 50vw);
padding-inline: calc(50vw - 50% + 48px);
```

### Breakpoints

`1100px` · `900px` · `860px` · `760px` · `480px` · `370px`

760px is the main phone boundary — it is where the header swaps to the
hamburger and multi-column grids collapse.

### Vertical rhythm

`.section` is `118px` top and bottom. Do not add margin to a section that is
followed by another `.section`; the padding already covers it.

### The page header pattern

`/work`, `/services` and case studies share one header: a two-column grid with
the title left and a narrow subtitle right, bottom-aligned.

```css
display: grid;
grid-template-columns: 1.35fr 1fr;
align-items: end;
gap: 60px;
```

Subtitle: `max-width: 430px`, 18px/1.7, `--muted`. Stacks to one column at
760px.

---

## Components

### Buttons

```css
padding: 14px 26px;
min-height: 50px;
border-radius: 30px;
font-size: 14px;
font-weight: 500;
```

`.button-dark` (ink on white), `.button-white`, `.button-lavender`. Header CTA
is the same pill at `min-height: 44px`.

### Pills and tags

`border: 1px solid currentColor`, `border-radius: 50px`, `padding: 7px 13px`,
12px. Inherits its colour, so the same markup works on light and dark.

### Cards

`border-radius: 22px` for content cards, 26px for the wide CTA, 10–16px for
imagery. Images are `1536 × 1024` WebP in `public/zenia/`.

### Carousels

Two live patterns, both automatic:

- **Hero slider** — 4s interval, segmented tab selector, pause button.
- **Testimonials / services** — 7s, segmented progress bar: 8px dots that
  expand to a filling 144px bar for the active slide. No pause button on
  `/services`.

Hover pauses, but attach that handler to the **card**, not the section — a
section spanning the viewport leaves autoplay paused whenever the cursor rests
anywhere near it.

---

## Motion

| Use | Duration | Easing |
|---|---|---|
| Colour, opacity | 0.2s | default |
| Transform, reveal | 0.25–0.4s | `cubic-bezier(0.2, 0.7, 0.3, 1)` |
| Slide / carousel | 0.6s | `cubic-bezier(0.22, 0.7, 0.2, 1)` |
| Mobile menu circle | 420ms in / 680ms out | `cubic-bezier(0.22, 0.7, 0.2, 1)` |

Animate `transform` and `opacity` only. Every motion rule needs a
`@media (prefers-reduced-motion: reduce)` counterpart that disables it.

---

## Rules worth keeping

**Hover.** Always gate it:

```css
@media (hover: hover) and (pointer: fine) { … }
```

Touch devices keep `:hover` on the last tapped element until you tap elsewhere,
which leaves buttons stuck in their hover state.

**Focus.** `:focus-visible` only — never `:focus`. Non-interactive elements that
take focus programmatically (scroll targets, dialog containers) carry
`tabindex="-1"` and are cleared by `[tabindex="-1"]:focus { outline: none }`.

**Content lives in `zenia/constants/projects.js`**, not in components. A project
entry carries its copy, its images (`image`, `cardImage`, `gallery`, `slide`)
and where it appears (`sliderKeys`, `homeCaseKeys`, `workKeys`).

**Links, not handlers.** Cards navigate with `<Link href>`, so they are
middle-clickable and crawlable. Do not reach for `onClick` + router push.

**New Zenia route?** Nothing to do for the navbar — `NavbarSwitcher` is opt-in
and only renders the legacy navbar on the routes listed in
`LEGACY_NAVBAR_ROUTES`.
