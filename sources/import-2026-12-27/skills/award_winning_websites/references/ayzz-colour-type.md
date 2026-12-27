# Ayzz — colour and typography

Detail file for `ayzz-complete-archive.md`. Open when you need a documented palette, 60-30-10, or type roles/scale. Labels OBS/LIVE/INF/REC/SELF are defined in the main archive and must not be stripped when reusing a claim. Evidence checked 23 December 2026; captions paraphrased, none reproduced verbatim. Original § numbers kept throughout. Map: §1.3–1.5,§3 `ayzz-evidence-counts.md`; §20 `ayzz-coverage-method.md`; §4.3,§10 `ayzz-components.md`; §5.2–5.13 `ayzz-section-variants.md`; §6 `ayzz-motion-measured.md`; §7–8 `ayzz-texture-depth.md`; §9 `ayzz-colour-type.md`; §11–12 `ayzz-process-tools.md`; §13,§17–18 `ayzz-business-blueprint.md`; §14–16 `ayzz-projects-chronology.md`.

---

## 9. Colour and typography

### 9.1 Documented palettes — observed hex only

Hex values below are only those evidenced in carousel summaries,
on-screen text, live sites, or teardown. Described palettes without hex
evidence stay described. Never invent a hex to complete a row.

| Project | Palette evidenced | Roles | Evidence label |
|---|---|---|---|
| Two26 Studio | Black #000000, orange-red #FF5400, pale pink #F9E2E1, off-white #FBEEE8; teardown adds warm white #FDF8F5, paler pink #F8EEE8, FAQ paper #F2E3DA | Orange = action/stroke/accents; black = type; pink/cream = paper fields | OBS carousel summary + LIVE teardown |
| Evermark Global | Navy #233D8B, orange #FF6B00, charcoal #1B1F2A, light grey #F5F7FA | Navy = trust/corporate; orange = CTA/highlight; charcoal = type/dark sections | OBS on-screen text; narrative once says #FF6B35, prefer #FF6B00 |
| Jaffa Group | Black, dark brown, gold, off-white (described, no hex evidenced) | Luxury real-estate restraint | OBS described |
| ZzStudio brand launch | Black, dark grey, lime, cool white (described) | Studio identity: dark + electric lime | Search-summary, secondary |
| Skincare galaxy | Purple/pink pastel gradients, cloud/bubble whites (described) | Dreamy premium e-commerce | OBS described |
| Setby logistics concept | Orange + black/white (described) | Industrial bold | OBS described |
| SaaS concepts | Dark theme + one accent (ClosePilot), blue dashboard (MetricFlow), green finance accent, white/pink gradient marketing concept | Product clarity + single accent | OBS described |

- OBS: Four-colour systems presented as brand-guideline slides with HEX
  and CMYK. One action colour, one ink, one paper/light, one support.
  Colour is enhanced from existing brand colours to match personality
  (Evermark) rather than invented from zero where a brand exists.
- OBS: Colour palette/combination mentions: 73 inspected; palette-system
  pattern 46 of 77 mentions in 2026. Colour as system is agency-era;
  colour combinations as resource lists are 2021-era.

### 9.2 The 60-30-10 proportion rule

- OBS: Colour application beats colour selection. Same banking-app
  layout and same three-colour palette look different solely by
  proportion: about 60% neutrals, 30% accent, 10% primary reserved for
  highlighting what matters.
- INF: This refines the four-colour token system with a proportion rule.
  Tokens without proportions produce sites where the action colour is
  everywhere and therefore nowhere. Audit a design by squinting: if the
  10% colour covers half the viewport, the hierarchy is broken.
- INF recreation tokens: ink, paper, action, support, plus tints.
  Action colour for CTA, strokes, highlights, active states only.
  Contrast: body text at least 4.5:1, large display at least 3:1; check
  orange-on-cream and white-on-orange explicitly because both are
  borderline in many palettes. Dark sections in charcoal near-black
  rather than pure black for large fields; pure black reserved for type
  and pills. Colour-variant heroes must keep CTA and headline contrast
  in every state.

### 9.3 Documented type choices — observed versus conflicting

- OBS/LIVE Two26: headlines MD Nichrome Dark (condensed sans, always
  capitals, live/teardown); body Neue Montreal. Carousel also shows a
  NIKO specimen; process reel mentions Niko, FK Screamer, and Nichrome
  in selection. Treat Nichrome/Neue Montreal as the live-site pair,
  others as explored options.
- OBS Evermark: Montserrat SemiBold on-screen in brand guidelines. One
  carousel narrative says General Sans — conflicting summary evidence;
  do not assert General Sans as shipped. Montserrat is the
  on-screen-text-evidenced choice.
- OBS Setby logistics: Neue Montreal with large type.
- OBS Lounge Coffee: Haas Grot Disp selected in process.
- OBS Jaffa: Ivy Mode headings.
- OBS Urban stationery concept: Gilroy mentioned in an AI-builder
  comparison.
- OBS Elixiral hair care: Crake selected for luxury editorial feel.
- OBS tall-fonts specimen reel: Theater, Moho, Druk, Pandory serif,
  Avaleigh named in narrative (§3.6).
- OBS recurring resource content: Fontshare and tall/cinematic/premium
  font lists; tall fonts to make designs look premium. Fontshare
  mentions: 5 inspected. Font caption mentions: 49 of 837. Typography
  caption mentions: 36. Typography/font inspected mentions: 183.

### 9.4 Type roles and recreation scale

OBS type roles across work:

1. Display: condensed or tall sans, or editorial serif for luxury;
   uppercase for studio/product claims; sentence case for SaaS outcome
   headlines.
2. Body/UI: neutral grotesque (Neue Montreal / Montserrat / Gilroy
   family behaviour).
3. Micro-label: uppercase, tracked out; section numbers, eyebrow
   labels, meta rows.
4. Accent italic serif (INF pattern from editorial examples): one or two
   words in a headline switched to italic serif for contrast. Use
   sparingly; overuse is a cliché.

INF recreation type scale, desktop to mobile. Sizes are starting values
tuned to his mockups, not measured tokens:

| Role | Size | Weight / case | Notes |
|---|---|---|---|
| Hero display | clamp(3.5rem, 11vw, 10rem) | 600–800, uppercase or tight sentence | Line-height 0.9–1.0 |
| Section display | clamp(2.5rem, 6vw, 5.5rem) | 600–700 | Line-height 0.95–1.05 |
| Card title | 24–36px | 600 | — |
| Manifesto | 28–44px | 500–600 | Maximum 3–4 lines |
| Body | 16–18px | 400–500 | Line-height 1.5–1.65, max-width 65ch |
| Small/meta | 13–15px | 500 | — |
| Micro-label | 11–13px | 600 uppercase, letter-spacing 0.08–0.14em | Eyebrows, numbers |
| Footer giant | 12–18vw | Display | Cropped/stretched, settles readable |
| Button | 15–17px | 600 | Pill padding 14–18px vertical, 24–32px horizontal |

- OBS: Typography hierarchy mentions 56 of 101 in 2026; spacing/grid/
  alignment 44 of 81 in 2026. Hierarchy discipline is taught explicitly
  in the agency era, not assumed.
- OBS consistency system: one typeface instead of three, consistent
  4-pixel grid, one custom icon set instead of mixed illustration
  styles, matched colours — demonstrated as cognitive-load reduction in
  the Serenity redesign. Icon inconsistency gets its own
  stop-doing-this tutorial (2024). Consistency mentions: 49.

### 9.5 Layout grid, spacing, copy tone

- OBS: Twelve-column grid fixes, type-scale fixes, alignment, and
  white-space discipline are his critique tools. Bento grids are
  generated with explicit width/height/gap/padding/radius values.
  Hierarchy mentions: 22. White/negative/breathing space: 21 (17 in
  2026). Contrast: 54.
- INF: Container maximum 1440–1600px or fluid 92vw; margins 4–6vw;
  column gap 20–32px; section padding 96–160px desktop, 64–88px mobile;
  card gap 16–24px; spacing scale 4/8/12/16/24/32/48/64/96. Break the
  grid with only one element per section (tilted pill, overlapping
  product, giant word bleeding off edge) so the break reads intentional.
- OBS copy tone: headlines short, benefit-led, personality allowed; FAQ
  conversational and objection-first; services one benefit sentence
  each; testimonials specific with name/role/company; stats labelled
  with context.
- INF copy recipe: Hero = outcome + without fear + proof. Section
  headline in customer language, not department language. CTA as verb
  plus outcome (Book a Demo / See it in action / Start a project
  pattern), never Submit.


---
