# Design System — Colour, Type, Grid, Tokens

The system under the surface. Ayzz's critique tools are strict grids, aligned type scale and consistent spacing, with crooked/playful surfaces on top [OBS]: order underneath, mischief on top. Consistency is a system, not a vibe — one typeface instead of three, consistent grid, one icon set, matched colours [OBS].

Evidence labels: **[OBS]** observed in Ayzz content, **[LIVE]** shipped site/teardown, **[REC]** recommended system values. Observed hex/fonts are only those evidenced below; every other palette/pairing is [REC] and labelled as such. Companion: `texture-depth-3d.md`.

---

## Colour: 60-30-10 and roles

### The proportion rule [OBS]

Ayzz's named rule: colour **application** beats colour selection. Same layout, same three-colour palette, different result purely by proportion — about **60% neutrals, 30% accent/support, 10% primary reserved for highlighting what matters**. Demonstrated on a banking-app layout; the 10% is where the eye is told to go.

Practical reading [REC]: 60 = paper/ink neutrals (backgrounds, body text, large fields); 30 = support colour (section fields, cards, illustration, secondary UI); 10 = action colour (CTA, strokes, active states, key numbers). If everything is orange, nothing is. Audit a screenshot by squinting: if the action colour covers >15% of pixels, demote it.

### Four-colour role system [OBS pattern]

Ayzz presents 4-colour systems as brand-guideline slides with HEX/CMYK: one action colour, one ink, one paper/light, one support. Colour is enhanced from existing brand colours to match personality (Evermark) rather than invented from zero where a brand exists [OBS].

| Role | Job | Rules |
|---|---|---|
| `--ink` | Type, dark sections, pills | Near-black tinted toward brand hue, rarely pure #000 for large fields |
| `--paper` | Light background, cards on dark | Warm or cool off-white, never default #fff everywhere |
| `--action` | CTA, strokes, highlights, active | The 10%; one per site; contrast-checked on paper and ink |
| `--support` | Secondary fields, illustration, charts | The 30%; tints of action or a deliberate second hue |
| `--muted` | Secondary text, hairlines | Ink at 55–65% on paper; paper at 60–70% on ink |
| `--line` | Borders/dividers | Ink 10–14% on light; paper 12–18% on dark |
| Semantic | success/warning/error/info | Only where product UI needs them; harmonise hue with palette |

Tints/shades: derive 3 steps per role (tint = mix toward paper, shade = mix toward ink) with `color-mix()` so the system stays coherent when the brand colour changes. Dark sections: charcoal near-black family rather than pure black for large fields, pure black reserved for type/pills [INF from breakdown].

### Observed palettes (evidenced — do not extend these)

| Project | Palette evidenced | Roles |
|---|---|---|
| Two26 Studio [OBS/LIVE] | Black `#000000`, orange-red `#FF5400`, pale pink `#F9E2E1`, off-white `#FBEEE8`; teardown adds warm white `#FDF8F5`, paler pink `#F8EEE8`, FAQ paper `#F2E3DA` | Orange = action/stroke/accents; black = type; pink/cream = paper fields |
| Evermark Global [OBS] | Navy `#233D8B`, action orange `#FF6B00` (on-screen text; one narrative says #FF6B35 — use #FF6B00), charcoal `#1B1F2A`, light grey `#F5F7FA` | Navy = trust/corporate; orange = CTA/highlight; charcoal = type/dark |
| Jaffa Group [OBS] | Black, dark brown, gold, off-white — described, **no hex evidenced** | Luxury real-estate restraint |
| ZzStudio launch [OBS, search-summary] | Black, dark grey, lime, cool white — described | Dark + electric lime |
| Skincare galaxy [OBS] | Purple/pink pastel gradients, cloud whites — described | Dreamy premium e-commerce |
| Setby logistics [OBS] | Orange + black/white — described | Industrial bold |

Warm paper or deep dark, rarely neutral grey [OBS]: (a) warm cream/pink/orange/black editorial paper; (b) dark charcoal/black with one electric accent (lime, green, orange, gold). Flat mid-grey corporate is what he redesigns away from.

### Recommended palettes by mood/topic [REC — all 24]

Format: ink / paper / action / support. All need contrast verification in context (§ Contrast) — especially action-on-paper and white-on-action.

| # | Mood / topic | Ink | Paper | Action | Support |
|---|---|---|---|---|---|
| 1 | Warm studio editorial | #171210 | #FBF3EA | #FF5400 | #F3D9C8 |
| 2 | Dark SaaS, electric lime | #0C0F0A | #F4F6EF | #A3E635 (dark text on it; #4D7C0F on light) | #1E2A1A |
| 3 | Dark SaaS, violet | #100E1C | #F5F3FF | #7C5CFF | #2A2450 |
| 4 | Fintech trust | #0B1F33 | #F2F7FB | #0E7CFF | #C9E4F6 |
| 5 | Logistics industrial | #161A22 | #F5F7FA | #FF6B00 | #233D8B |
| 6 | Luxury real estate | #171310 | #F7F1E8 | #B08D3E | #3A2E22 |
| 7 | Skincare pastel | #33272E | #FDF6F4 | #E88CA0 | #F6DDE3 |
| 8 | Beauty bold / lipstick | #1A0E12 | #FFF5F2 | #D90429 | #F6C6C6 |
| 9 | Food, warm appetite | #241407 | #FFF6E9 | #E4572E | #F2C14E |
| 10 | Coffee house | #20140C | #F6EEE3 | #9A5B33 | #D9C3A5 |
| 11 | Fitness energy | #0E0E0E | #F7F7F2 | #D8FF3E (dark text on it) | #2B2B2B |
| 12 | Healthcare calm | #0F2A2E | #F2F8F7 | #0E9594 | #CDE9E4 |
| 13 | Education playful | #1D1B4B | #FFF9EC | #FF8A00 | #7C6FF0 |
| 14 | Kids / family | #263238 | #FFFBF0 | #FF6B6B | #4ECDC4 |
| 15 | Architecture minimal | #141414 | #F4F2EE | #8A7B68 | #D8D2C7 |
| 16 | Law / serious corporate | #10151F | #F6F6F4 | #8C6A2F | #232B3A |
| 17 | Music / nightclub | #0A0A12 | #EDEDF2 | #FF2E88 | #3B2EFF |
| 18 | Film / cinema | #111111 | #EDE6DA | #C0392B | #4A4238 |
| 19 | Travel / coastal | #073B4C | #FDFBF5 | #FF8C42 | #118AB2 |
| 20 | Eco / organic | #1C2A1A | #F5F3E8 | #5B8C3E | #DCE5C8 |
| 21 | Automotive dark chrome | #0B0D10 | #ECEEF1 | #C8102E | #3A4149 |
| 22 | Jewellery | #191512 | #FAF6EF | #B9975B | #E7DCC8 |
| 23 | Gaming neon | #0D0D17 | #E8EAF6 | #00E5A0 | #7B2FFF |
| 24 | Editorial newspaper | #111111 | #FAF7F0 | #B91C1C | #E5DFD3 |

Palette construction rules [REC]: pick action for meaning (orange = energy/appetite, lime = disruption, gold = luxury, teal = calm trust); tint ink/paper toward the action hue by 2–6% so neutrals feel related; support is either a tint family of action or a hue 30–60° away — full complements only for deliberate clash brands. Colour-variant heroes: every variant state re-checked for headline/CTA contrast [OBS pattern].

### Dark / light rules

- Choose a home mode: warm-light editorial or deep-dark product [OBS families]. The other mode appears as inverted sections (CTA colour inversion = visual full stop [OBS]), not random alternation.
- Dark mode is not inverted light mode: raise surface lightness in steps (#0E0E12 → #17171E → #20202A), reduce action saturation 10–15%, text paper at 92% not pure white for body, shadows become glow/border instead.
- Light mode: paper tinted, cards lighter than background, warm/cool shadow tint matching paper.
- Respect `prefers-color-scheme` for product UI; marketing sites may stay single-mode if brand demands, but never trap users in low-contrast dark.
- Images on dark: slight brightness reduction (0.92–0.96) so photos don't glare; on light, 1px line border so pale images don't bleed into paper.

### Contrast / WCAG rules

- Body text ≥ 4.5:1, large text (≥24px, or ≥18.66px bold) ≥ 3:1, UI components/focus ≥ 3:1 (WCAG AA). Aim AAA (7:1) for long-form body where palette allows.
- Check explicitly: orange-on-cream, white-on-orange, gold-on-off-white, lime-on-white (almost always fails — use dark text on lime), muted text on tinted cards, text on every gradient/variant state, text over texture (worst-case region, see texture file).
- Never encode meaning in colour alone: pair with label, icon, underline, or shape. Links in body copy underlined or otherwise distinguished beyond colour.
- Disabled states still legible (≥3:1 target) even though WCAG exempts them; placeholder text is not a label.
- Test with colour-vision simulation (deuteranopia/protanopia) for charts, status, variant pickers.

---

## Typography

Type is the image [OBS]: oversized tight often-uppercase display, small uppercase micro-labels, numbers/stats as graphic elements, footer brand name at viewport width. Type overlaps photo, sits behind subject, or becomes the mask.

### Observed type choices (evidenced — do not extend)

- Two26 [LIVE/teardown]: headlines **MD Nichrome Dark** (condensed sans, always capitals), body **Neue Montreal**; NIKO specimen also shown, FK Screamer/Nichrome mentioned in selection — treat Nichrome/Neue Montreal as the live pair, others as explored options.
- Evermark [OBS]: **Montserrat SemiBold** on-screen in brand guidelines; one narrative says General Sans — conflicting, do not assert General Sans as shipped.
- Setby logistics: **Neue Montreal**, large type [OBS]. Lounge Coffee: **Haas Grot Disp** selected [OBS]. Jaffa: **Ivy Mode** headings [OBS]. Urban Markers concept: **Gilroy** mentioned [OBS]. Elixiral: **Crake** for luxury editorial [OBS].
- Recurring resource content: Fontshare lists, tall/cinematic/premium font lists; tall fonts to make designs look premium [OBS]. Tall-font specimen reel (condensed faces shown full-screen on colour fields) was a major outlier post [OBS].

Roles across work [OBS]: display = condensed/tall sans or editorial serif for luxury, uppercase for studio/product claims, sentence case for SaaS outcomes; body/UI = neutral grotesque 16–18px; micro-label uppercase tracked 11–13px; accent italic serif for one/two headline words, sparingly (cliché if overdone).

### Recommended pairings [REC — display / body / mono]

Google Fonts (free, self-hostable) unless marked premium (licensed — buy/verify licence, never hotlink pirated files).

| Mood | Display | Body | Mono / label |
|---|---|---|---|
| Studio editorial | Archivo Expanded / Space Grotesk | Inter | Space Mono |
| Condensed poster | Anton / Oswald | Inter | IBM Plex Mono |
| Tall premium | Bebas Neue (free) / Druk (premium) | Neue Montreal (premium) / Inter | — |
| Luxury serif | Fraunces / Playfair Display | Inter / Source Sans | IBM Plex Mono |
| Luxury fashion | Cormorant Garamond | Jost | — |
| SaaS clean | Inter Tight / Manrope | Inter | JetBrains Mono |
| Fintech | Sora / Manrope | Inter | IBM Plex Mono |
| Logistics industrial | Archivo / Barlow Condensed | Barlow | Barlow Semi Condensed caps |
| Skincare soft | Fraunces (soft optical) | Nunito Sans / Manrope | — |
| Food bold | Archivo Black / Luckiest Guy (sparingly) | Work Sans | Space Mono |
| Editorial newspaper | Libre Caslon / Newsreader | Source Serif / Inter | IBM Plex Mono |
| Tech/gaming | Space Grotesk / Orbitron (labels only) | Inter | JetBrains Mono |
| Architecture | Inter Tight light, huge | Inter | IBM Plex Mono |
| Kids/education | Baloo 2 / Fredoka | Nunito | — |
| Premium grotesque (licensed) | Neue Montreal / PP Neue Montreal | same family | PP Supply Mono |
| Premium editorial (licensed) | Editorial New / Ivy Mode class | Neue Haas Grotesk | — |

Pairing rules: one family with weight/width contrast beats two competing families; display face needs a true bold/black or condensed cut for poster sizes; body face needs tabular numbers if stats/prices matter (`font-variant-numeric: tabular-nums`); check the pairing at 11px label and 120px display before committing; subset + `font-display: swap`, preload display font only.

### Type scale with clamp() [REC, tuned to observed mockups]

Display `clamp(3.5rem, 11vw, 10rem)` line-height 0.9–1.0 letter-spacing −0.02em; subhead 18–22px max 34–42ch; micro-label 11–13px uppercase ls 0.08–0.14em [INF from breakdown].

| Role | Size | Line-height | Letter-spacing | Weight/case |
|---|---|---|---|---|
| Hero display | clamp(3.5rem, 11vw, 10rem) | 0.9–1.0 | −0.02em | 600–800, upper or tight sentence |
| Section display | clamp(2.5rem, 6vw, 5.5rem) | 0.95–1.05 | −0.015em | 600–700 |
| Manifesto | clamp(1.75rem, 3.5vw, 2.75rem) | 1.1–1.2 | −0.01em | 500–600, max 3–4 lines |
| Card title | clamp(1.5rem, 2.5vw, 2.25rem) | 1.05–1.15 | −0.01em | 600 |
| Lead / subhead | clamp(1.125rem, 1.6vw, 1.375rem) | 1.4–1.55 | 0 | 400–500, 34–42ch |
| Body | 1rem–1.125rem (16–18px) | 1.5–1.65 | 0 | 400–500, max 65ch |
| Small / meta | 0.8125–0.9375rem (13–15px) | 1.45 | 0.01em | 500 |
| Micro-label | 0.6875–0.8125rem (11–13px) | 1.3 | 0.08–0.14em | 600 uppercase |
| Button | 0.9375–1.0625rem (15–17px) | 1 | 0.01em | 600, pill padding 14–18px × 24–32px |
| Footer giant | 12–18vw | 0.85–0.95 | −0.02em | display, cropped/stretched, settles readable |
| Stat number | clamp(2.5rem, 6vw, 5rem) | 1 | −0.02em | tabular nums |

Fluid formula anatomy: `clamp(min, preferred, max)` where preferred mixes rem + vw (e.g. `clamp(2.5rem, 1.8rem + 3.5vw, 5.5rem)`) so zoom still works — pure vw breaks text zoom accessibility. Modular ratio 1.25 (major third) for product UI, 1.333–1.5 for editorial display jumps.

### Line-height / letter-spacing rules

- Line-height shrinks as size grows: display 0.9–1.05, headings 1.05–1.2, body 1.5–1.65, small text 1.45+. Tight display leading needs descender check (g, y, p) in uppercase-avoiding faces.
- Letter-spacing: negative on large display (−0.01 to −0.03em), zero on body, positive on uppercase small (+0.06 to +0.14em). Never track out lowercase body text.
- Uppercase only for: display claims, micro-labels, buttons (brand-dependent), nav (brand-dependent). Uppercase body copy is unreadable; uppercase long headlines need shorter lines.
- Measure: body 45–75ch, lead 34–42ch, manifesto lines ≤ 28ch. Ragged right, no justified text on web marketing pages. Hyphenation off for display, `hyphens: auto` only in narrow columns with correct `lang`.
- Widows/orphans: `text-wrap: balance` on headings, `text-wrap: pretty` on body where supported; manually break hero lines — line breaks are composition.

### Uppercase micro-labels (the Ayzz eyebrow system)

```css
.eyebrow { font-size: .75rem; font-weight: 600; letter-spacing: .12em;
  text-transform: uppercase; display: inline-flex; align-items: center; gap: .6em; }
.eyebrow::before { content:""; width: 28px; height: 1px; background: var(--action); }
```

Uses: section numbers (01–07 services [OBS]), eyebrow above display headline, meta rows (industry · services · year), stat labels, nav labels. Number + label + rule line is the repeatable unit. Keep label text real content ("Selected work 2024–2026"), not "Welcome to our website".

---

## Grid, spacing, layout

12-column grid fixes, type-scale fixes, alignment and white-space discipline are Ayzz critique tools [OBS]. Bento grids specified with explicit width/height/gap/padding/radius [OBS]. Break the grid with one element per section (tilted pill, overlapping product, giant word bleeding off edge) so the break reads intentional [REC].

### Columns / gutters / margins by breakpoint [REC]

| Breakpoint | Columns | Gutter | Page margin | Container |
|---|---|---|---|---|
| < 640px (mobile) | 4 | 16px | 20px (5vw) | fluid |
| 640–1023px (tablet) | 8 | 20–24px | 32–40px | fluid |
| 1024–1439px (laptop) | 12 | 24px | 4–6vw | max 1440px |
| ≥ 1440px (desktop) | 12 | 28–32px | 5vw | max 1440–1600px or fluid 92vw |

Section padding 96–160px desktop, 64–88px mobile; card gap 16–24px [INF]. Hero content max-width often narrower than container (headline 12–16ch per line at display size). Full-bleed moments (marquee, colour field, giant footer) break container deliberately, then return.

### Spacing scale (4px base) [OBS: consistent 4-pixel grid]

`4 8 12 16 24 32 48 64 96 128 160` — tokens `--space-1` … `--space-11`. Component padding from scale only; optical adjustments (±2px) allowed for icon/text alignment, documented. Vertical rhythm: headline→lead 16–24px, lead→CTA 28–40px, eyebrow→headline 16–20px, section title block→content 48–72px.

### Radius / border / shadow tokens

Radius language by brand [OBS]: 0–8px serious/corporate/luxury; 16–28px friendly/product; pills fully rounded. Rounded ≠ premium automatically.

```css
:root {
  --radius-xs: 6px; --radius-sm: 10px; --radius-md: 16px;
  --radius-lg: 24px; --radius-xl: 32px; --radius-pill: 999px;
  --border-hairline: 1px solid var(--line);
  --border-editorial: 1px solid var(--ink);
  --shadow-sm: 0 1px 2px rgb(23 18 40 / .08);
  --shadow-md: 0 1px 2px rgb(23 18 40 / .10), 0 16px 40px rgb(23 18 40 / .14);
  --shadow-lg: 0 2px 4px rgb(23 18 40 / .10), 0 32px 64px rgb(23 18 40 / .20);
  --shadow-hard: 8px 8px 0 0 var(--ink);
}
```

Shadow tint = darker shade of surface hue, soft/diffused, never flat black default [OBS]. Nested radius rule: inner radius = outer radius − padding (min 4px) so corners stay concentric.

---

## CSS variables template [REC]

```css
:root {
  /* Colour roles — swap values per brand, keep names */
  --ink: #171210; --paper: #fbf3ea; --action: #ff5400; --support: #f3d9c8;
  --muted: color-mix(in srgb, var(--ink) 62%, var(--paper));
  --line: color-mix(in srgb, var(--ink) 12%, transparent);
  --surface: #fffdfa; --surface-dark: #14100d; --on-action: #ffffff;
  --success: #1e7d46; --warning: #b45309; --error: #b91c1c; --info: #1d4ed8;

  /* Type */
  --font-display: "Archivo", system-ui, sans-serif;
  --font-body: "Inter", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --text-hero: clamp(3.5rem, 2rem + 8vw, 10rem);
  --text-section: clamp(2.5rem, 1.8rem + 3.5vw, 5.5rem);
  --text-lead: clamp(1.125rem, 1rem + .6vw, 1.375rem);
  --text-body: 1.0625rem; --text-small: .875rem; --text-label: .75rem;

  /* Space / shape / depth */
  --space-1:.25rem; --space-2:.5rem; --space-3:.75rem; --space-4:1rem;
  --space-6:1.5rem; --space-8:2rem; --space-12:3rem; --space-16:4rem;
  --space-24:6rem; --section-pad: clamp(4rem, 10vw, 10rem);
  --radius-card: 20px; --radius-pill: 999px;
  --shadow-card: 0 1px 2px rgb(60 30 10 / .08), 0 16px 40px rgb(60 30 10 / .12);
  --z-bg:0; --z-type:10; --z-subject:20; --z-fore:30; --z-nav:50; --z-modal:100;

  /* Motion (see motion-recipes.md) */
  --ease-out: cubic-bezier(.22, 1, .36, 1);
  --dur-fast: .25s; --dur-med: .6s; --dur-slow: .9s;
}
@media (prefers-color-scheme: dark) {
  :root { --ink:#f2ede6; --paper:#12100e; --surface:#1c1916;
    --line: color-mix(in srgb, var(--ink) 16%, transparent); }
}
```

### Tailwind token equivalent (sketch) [REC]

```js
// tailwind.config — map tokens, don't invent parallel values
theme: { extend: {
  colors: { ink:'#171210', paper:'#fbf3ea', action:'#ff5400', support:'#f3d9c8' },
  fontFamily: { display:['Archivo','sans-serif'], body:['Inter','sans-serif'],
                mono:['"IBM Plex Mono"','monospace'] },
  fontSize: { hero:'clamp(3.5rem,2rem + 8vw,10rem)',
              section:'clamp(2.5rem,1.8rem + 3.5vw,5.5rem)' },
  spacing: { section:'clamp(4rem,10vw,10rem)' },
  borderRadius: { card:'20px', pill:'999px' },
  boxShadow: { card:'0 1px 2px rgb(60 30 10/.08),0 16px 40px rgb(60 30 10/.12)' },
}}
```

Note: Ayzz's evidenced stack is Webflow + GSAP + Lenis [OBS/LIVE]; Tailwind mentions are zero in inspected content. This sketch is for code builds, not a claim about his stack.

### Token naming

`--{category}-{role}-{variant}`: `--color-action-hover`, `--text-hero`, `--space-6`, `--radius-card`, `--shadow-lift`, `--z-nav`. Name by role, never by value (`--orange` breaks on rebrand; `--action` survives). States as suffixes: `-hover -active -disabled -on-dark`. One token source feeds CSS, Tailwind, and Figma variables — three hand-maintained copies will drift.

---

## Icon, illustration, photo direction

Pick one primary image language per site and repeat it [OBS]: (1) custom illustration (Two26 founders/cats, school), (2) immersive photography (real estate, golf, food, skincare sky/clouds), (3) product/dashboard UI crops floating in scenes (SaaS, finance, healthcare). Mixing stock + 3D blob + illustration + dashboard in one hero is the generated-slop pattern he critiques [OBS]. One consistent icon set, never mixed illustration styles [OBS]; icon inconsistency gets its own stop-doing-this tutorial.

### Icons [REC]

- One set, one stroke width (1.5 or 2px at 24px grid), one corner style matching radius language (rounded joins for friendly, square for serious).
- Sizes 16/20/24px UI, 32–48px feature; optical alignment over mathematical; filled only for active/selected states.
- Customise 3–5 brand icons from the logo motif (pixel grid, candlestick, stroke) — the device threaded through icons is memorability [OBS pattern]. Generic icon-font soup is a template tell.
- Icons never alone for primary actions: label + icon; decorative icons `aria-hidden`.

### Illustration [REC]

- Commission/generate in one style: line weight, palette roles, character proportions fixed in a style sheet before production.
- Illustration carries the brand device (stroke ribbon, pixel, cloud) and the light direction; flat illustration + photographic shadow mismatch is a common failure — match shadow softness to style.
- Empty states, FAQ avatars, service stops are illustration moments [OBS: service illustrations grow in along drawn line; FAQ brand avatar]. Keep faces/hands scrutinised in AI illustration; redraw or crop failures.

### Photography [REC]

- One light direction, one colour grade, one lens feel across the page; grade stock toward palette (warm paper sites get warm grade, dark SaaS gets cooler contrast).
- Product: cut-out theatre or in-scene, never both randomly; expand one source shot into colourways/lifestyle/loops before designing [OBS]. A great layout around a bad product photo is still a bad website [OBS].
- People: real team/customers over stock smiles where trust is the claim; testimonials need name + photo + project + quote [OBS]. Faces on brand-colour backgrounds for team grids [OBS pattern].
- Crops: hero 16:9/4:3, cards 4:3 or 3:2, portrait 3:4; focal point set per breakpoint (`object-position`), AVIF/WebP srcset, width/height to prevent CLS, alt text describing subject.

## Consistency audit (run before delivery)

1. Squint test: 60/30/10 proportions hold; action colour only where action is.
2. One display face, one body face, one mono max; micro-labels identical everywhere.
3. Spacing values all from scale; grid margins consistent; one deliberate grid break per section max.
4. Radius/shadow/border tokens only — grep for stray hex/px values outside token file.
5. Contrast checked: body, muted, action states, every variant/gradient state, text over texture.
6. Icon set single; image language single; light direction single.
7. Dark sections use dark tokens, not inverted light values.
8. Footer giant type, eyebrow system, pill CTA — brand device present in hero, middle, footer.

## What not to claim

Observed hex/fonts are only the Two26/Evermark/Jaffa-described and type list above. Recommended palettes/pairings are starting systems to adapt and contrast-check, not Ayzz's. His evidenced build stack is Webflow/GSAP/Lenis; CSS/Tailwind here is the code-build translation of the same system.

## Component tokens [REC]

Derive components from roles so a rebrand is a token swap, not a rebuild:

| Component | Background | Text | Border | Radius | Shadow | States |
|---|---|---|---|---|---|---|
| Primary CTA pill | --action | --on-action | none | pill | coloured glow-shadow | hover lift + darken 8%; focus 3px outline offset 3px |
| Secondary CTA | transparent | --ink | 1px --ink 30% | pill | none | hover fill --ink, text --paper |
| Card (light) | --surface | --ink | hairline | card 20px | --shadow-card | hover translateY(-4px), --shadow-lift |
| Card (dark section) | --surface-dark raised | --paper | paper 14% | card 20px | none, border defines | hover border paper 28% |
| Eyebrow label | — | --muted or --action | 28px rule line | — | — | static |
| Input | --surface | --ink | ink 18% | 12px | inset 0 1px 2px ink 6% | focus border --action + ring action 25% |
| Badge / sticker | --support or --action | ink or on-action | 2px white die-cut | pill | small | tilt −4° static |
| Nav bar | paper 82% + blur 14px | --ink | bottom hairline on scroll | — | none | transparent over hero |

Button sizing: min-height 48px desktop / 52px mobile primary, horizontal padding 24–32px, icon gap 8px, tap target never below 44px. Input height 52px, label above field (never placeholder-only), error text + icon + border colour together.

## Tint / shade derivation with color-mix [REC]

```css
:root {
  --action-100: color-mix(in srgb, var(--action) 12%, var(--paper));
  --action-300: color-mix(in srgb, var(--action) 45%, var(--paper));
  --action-700: color-mix(in srgb, var(--action) 78%, var(--ink));
  --support-100: color-mix(in srgb, var(--support) 35%, var(--paper));
  --ink-60: color-mix(in srgb, var(--ink) 60%, var(--paper)); /* muted text */
  --ink-12: color-mix(in srgb, var(--ink) 12%, transparent);  /* hairlines */
}
```

Mix in srgb for predictable brand tints; oklch mixing gives more even lightness steps for chart/sequential scales. Generate at most 3 steps per role for marketing sites — a 10-step scale is product-UI infrastructure, not landing-page need. Verify each derived step that carries text for contrast; tints fail silently.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
