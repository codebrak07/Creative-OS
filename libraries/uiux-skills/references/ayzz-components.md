# Ayzz — brand-device catalogue and component recipes

Detail file for `ayzz-complete-archive.md`. Open when choosing a brand device or building a component in his spirit. Labels OBS/LIVE/INF/REC/SELF are defined in the main archive and must not be stripped when reusing a claim. Evidence checked 23 December 2026; captions paraphrased, none reproduced verbatim. Original § numbers kept throughout. Map: §1.3–1.5,§3 `ayzz-evidence-counts.md`; §20 `ayzz-coverage-method.md`; §4.3,§10 `ayzz-components.md`; §5.2–5.13 `ayzz-section-variants.md`; §6 `ayzz-motion-measured.md`; §7–8 `ayzz-texture-depth.md`; §9 `ayzz-colour-type.md`; §11–12 `ayzz-process-tools.md`; §13,§17–18 `ayzz-business-blueprint.md`; §14–16 `ayzz-projects-chronology.md`.

### 4.3 Brand-device catalogue

| Project / concept | Device | Where it repeats |
|---|---|---|
| Two26 Studio | Hand-drawn stroke / ribbon, cats, founders illustration | Hero ribbons, services line, buttons, project-card brush mask, FAQ avatar |
| Evermark Global | Pixel-grid mark, navy + orange | Logo, divisions, service lists, marquee, tracking route |
| Taurus Arena | Candlestick-chart logo motif | Whole trading-site visual language, pricing calculator |
| Skincare galaxy (HOCL-style) | Bubbles, clouds, pastel galaxy | Hero, ingredient/story sections, product presentation |
| Logistics concepts (Setby-style) | Containers, isometric hub | Hero scene, bold orange/white type system |
| Marketing agency (tape concept) | Advertisement tape, golden figure | Hero material and identity joke |
| SaaS concepts | Dashboard UI crop, floating metric cards | Hero, feature bento, how-it-works |
| E-commerce product theatre | The product itself, colourway field | Hero, variant scroll, collection grid |

- OBS: The logo-motif-to-whole-site move is a transformation class of its own (§15.4): candlestick, stroke/ribbon, and pixel grid are the same move in different industries.
- INF: Choose the device at moodboard stage, before section design. A device invented after the homepage is built can only decorate; a device chosen before can structure navigation, cards, FAQ, and footer.

---

---

## 10. Component recipes in his spirit

Concrete specs to build in his spirit. INF unless marked otherwise.
Generic implementation detail belongs in `motion-recipes.md` and
`texture-depth-3d.md`; this section keeps the Ayzz-specific composition
and the observed behaviour each recipe must reproduce.

### 10.1 Hero (agency/product)

- Structure: nav, eyebrow pill, display headline (2–3 lines, mask
  reveal), subhead, CTA row, proof strip, hero object or illustration,
  marquee at bottom edge.
- Object: cut-out with shadow, scale 0.96 to 1 plus rotate −2° to 0 on
  entry, gentle float after.
- Background: paper or colour field plus noise plus one stroke/ribbon
  draw.
- Mobile: headline 13–15vw, object below CTAs, proof strip wraps,
  marquee remains.
- OBS anchor: one focal object, proof near hero, outcome-plus-fear
  headline. If a second object competes, remove it before adding motion.

### 10.2 Project card

- Image container radius by brand (0–8px editorial, 16–24px product),
  overflow hidden.
- Reveal: clip/mask plus inner scale 1.25 to 1.
- Hover: second-image brush/clip wipe 0.7–0.95s (Two26 measured 0.95s,
  LIVE), arrow pill pop back.out(2), title underline/stroke draw.
- Meta: industry, services, year, plus result stat where evidenced.
- Touch: whole card is a link; title/meta visible without hover.

### 10.3 Button (magnetic pill)

- Pill, action colour or black, label plus arrow circle.
- Hover: fill circle expands, arrow moves diagonally, magnetic follow
  35% pill / 15% label (LIVE values), elastic return.
- Focus-visible: 2px offset outline in action colour, matching hover
  emphasis (REC).
- Disabled/loading states defined; never magnetic on touch.

### 10.4 Nav

- Logo, 4 links, CTA pill. Scroll state: background paper/blur plus
  hairline border-bottom.
- Mobile menu: full-screen paper/dark panel, giant links with stagger
  mask reveal, contact CTA at bottom, labelled close button.
- Active-section indicator: small dot/stroke under link (INF).
- OBS anchor: dual-division nav where the business has two divisions
  (§5.4); category nav as numbered expanding blocks where categories
  are the product.

### 10.5 Marquee

- Track duplicated, duplicate hidden from assistive tech, linear loop,
  speed by content size (§5.6).
- Items separated by icon/dot/star in action colour.
- Pause on hover if interactive; stop for reduced motion (REC).
- OBS anchor: content is services, claims, or trust words, never filler.

### 10.6 Services list / line

- Number plus service name (display) plus benefit sentence plus
  illustration/icon.
- Scroll-drawn line connecting stops (DrawSVG scrub, Two26 scrub 1.2
  LIVE) or sticky progress line.
- Hover/active: row background tint, illustration pop, pill rotate −5°
  (LIVE-inspired).

### 10.7 Testimonial deck

- Stacked cards, fixed tilt array (−8.5° to +8.2° on Two26, LIVE), top
  straight, border plus paper face, quote plus name/role/company plus
  photo.
- Controls: click halves or arrows, keyboard, swipe at 30px threshold
  (LIVE), dash indicators clickable (REC improvement; Two26 indicators
  are active 34px / inactive 14px, LIVE).
- Motion timings per §6.8; reduced-motion fade (REC).

### 10.8 Chat FAQ / accordion

- Playful: chat bubbles per §6.8 (question narrows to 50%, answer grows
  from bottom-right with bounce, avatar pops).
- Corporate: accordion rows with plus-to-cross rotate, same one-open
  behaviour.
- One open at a time, aria-expanded, answer text in DOM, focus
  management (REC).
- Content: cost, timeline, process, revisions, geography, support,
  what-if-we-don't-like-it. OBS anchor: real objections, humour allowed,
  evasion not.

### 10.9 Bento feature grid

- Mixed cell sizes: 1 large UI crop, 2 medium benefit cards, small
  stat/icon cells.
- Each cell: one idea, visual plus headline plus one line.
- Reveal stagger by row; hover lift 4px plus shadow deepen (INF).
- Mobile: single column, large cell first.
- OBS anchor: explicit width/height/gap/padding/radius discipline;
  bento is a grid system, not random boxes.

### 10.10 Team section

- Role list left (clickable), photo grid right on brand-colour
  backgrounds, giant word behind grid, name/role on hover/focus/tap
  (OBS pattern, REC completion).
- One screen height desktop; mobile role chips plus 2-column photos
  with names always visible.

### 10.11 Pricing (SaaS) versus book-a-call (agency)

- SaaS: three tiers, middle highlighted (action tint/bright),
  monthly/annual toggle only if real, feature checklists, CTA per tier,
  reassurance line.
- Agency: no price list; book-a-call plus scope-based FAQ answer (OBS
  philosophy, §13). Minimum-price booking filter where qualification
  matters (§13.3).

### 10.12 Footer CTA + giant name

- Colour-inverted CTA block, display headline, magnetic button.
- Link columns plus socials plus contact.
- Giant brand name viewport-width, stretch/mask reveal (Two26 scaleY
  behaviour LIVE, §6.8), settles readable; legal row small.
- Back-to-top with Lenis scrollTo, instant under reduced motion (REC).

### 10.13 Loader, category reveal, dashboard hero

- Loader: 4–6 brand-colour panels, 1px translucent white separators,
  centred logo, staggered upward exit after about 1300ms hold (OBS
  tutorial values, §5.3). REC: skippable, reduced-motion instant.
- Category reveal: numbered 01–04 expanding blocks, circular image
  masks, arrow controls (OBS tutorial). INF: keyboard-operable blocks,
  labels visible without expansion.
- Dashboard hero: tilted dashboard crop, floating metric cards at
  different depths, glass cards over gradient/photo where contrast
  allows (§7.3), dual CTA (OBS SaaS pattern). REC: dashboard text must
  remain legible or be decorative with a text equivalent nearby.

---

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party @ayzz.thedesigner post/reel analysis (labelled OBS/LIVE/INF/REC/SELF in source).
