# Ayzz — section variants and per-section detail

Detail file for `ayzz-complete-archive.md`. Open when building a specific section type in his spirit. Labels OBS/LIVE/INF/REC/SELF are defined in the main archive and must not be stripped when reusing a claim. Evidence checked 23 December 2026; captions paraphrased, none reproduced verbatim. Original § numbers kept throughout. Map: §1.3–1.5,§3 `ayzz-evidence-counts.md`; §20 `ayzz-coverage-method.md`; §4.3,§10 `ayzz-components.md`; §5.2–5.13 `ayzz-section-variants.md`; §6 `ayzz-motion-measured.md`; §7–8 `ayzz-texture-depth.md`; §9 `ayzz-colour-type.md`; §11–12 `ayzz-process-tools.md`; §13,§17–18 `ayzz-business-blueprint.md`; §14–16 `ayzz-projects-chronology.md`.

## 5. Website section anatomy — variants and per-section detail

§5.1 master order is in the main archive.

---

### 5.2 Variants by project type

**Real-estate developer variant, OBS:** Hero (what you build + city/area
+ why you + primary/secondary CTA + project visual/video) → social proof
(units delivered, years, awards, cities) → featured projects (5–6, each
location + type + status + visual) → process (inquiry to keys, 3–4
steps) → about (one trust paragraph) → testimonials (name + photo +
project + quote) → FAQ → final CTA with city links → footer. A dedicated
real-estate homepage-structure post (October 2026) teaches this order.

**Agency/studio variant, OBS/LIVE, Two26 as shipped:** Loader → hero
(giant claim + founders illustration + marquee ribbon) → about/manifesto
(small team, high involvement, personality pills) → selected works (6
projects + link to the full work page) → services along a drawn line
(7 services) → testimonial deck → chat-bubble FAQ → contact CTA →
stretchy giant-name footer.

**B2B/SaaS variant, OBS (ClosePilot / MetricFlow / CareMetric /
finance):** Hero (outcome headline + dual CTA such as Book Demo / See it
in action / View Sample Dashboard + dashboard visual) →
integrations/logos → problem cards → solution/feature cards with UI
crops → how it works (connect → track → analyse → grow) → testimonials
→ pricing (3 tiers, middle highlighted) where relevant → final CTA →
footer.

**E-commerce/product variant, OBS (skincare, coffee, shoes, food):**
Hero product theatre (one product, huge, colour-field background) →
marquee/claims → story/ingredient or flavour system → product
grid/collection → education/how-to → testimonials/reviews → FAQ →
CTA/footer. Product colour variants often are the scroll animation:
the background changes with the variant.

**Personal-brand variant, OBS:** Audience segmentation first —
high-intent visitors ready to hire, low-intent visitors needing proof,
DIY learners routed to courses. Each segment gets a route; credibility
stats and partner logos sit near the hero; workshops/events act as
proof. Aesthetic Origin is the named example.

**Corporate/logistics variant, OBS/LIVE (Evermark):** Isometric/3D hero
scene plus stats → division choice (logistics versus foodstuff) →
services per division → tracking and partner routes → offices and
leadership → contact routing. The navigation teaches the business
structure.

**Education/institutional variant, OBS, thin evidence:** Photo-led hero
with institution name → parent testimonials → story and why-us →
student journey → calendar/facilities → contact. Canadian Bilingual
School is the shown example; do not over-generalise from it.

| Type | Hero | Proof | Middle | Motion emphasis | Texture |
|---|---|---|---|---|---|
| Agency/studio | Giant claim + illustration | Selected work + testimonial deck | Services line, chat FAQ | DrawSVG strokes, bounce, magnetic CTA, stretchy footer | Warm paper, orange/pink, hand-drawn |
| Portfolio (designer) | Name + role + best work | Results, process | Case studies with business context | Mask reveals, hover previews | Editorial, stickers, grid |
| SaaS/B2B | Outcome + dashboard | Logos, ratings, integrations | Problem cards, bento features, how-it-works, pricing | Dashboard float, card stagger, number counters (INF) | Dark or clean light, gradient glow, glass cards |
| E-commerce/product | Product theatre | Reviews, claims | Story/ingredients, collection grid | Variant colour change, product rotate/scale, mask split | Colour fields, bubbles/clouds, shadows |
| Real estate | Project film/photo + city claim | Units/years/awards | Featured projects, process, testimonials | Slow parallax, image reveals | Luxury serif, gold/brown/off-white or clean minimal |
| Corporate/logistics | Isometric scene + stats | Shipments/partners, divisions | Services, tracking, offices, leadership | Marquee trust words, video loops, line draws | Navy/orange, pixel/grid motifs |
| Education/institutional | Student photo + name | Parent testimonials | Story, why-us, journey, calendar, facilities | Gentle scroll tour | Bright, friendly, photo-led |

Per-topic translation of these variants lives in `topic-playbooks.md`.

---

### 5.3 Preloader / entry

- OBS: Tutorial loaders use 4–6 vertical brand-colour panels covering
  the hero, a 1px white stroke at about 40–50% opacity between panels,
  logo centred on top; panels slide up staggered, first panel
  highest/fastest, revealing the hero underneath. One Figma Motion
  version holds about 1300ms before the staggered exit. A separate
  glowing loader uses Smart Animate plus components. A clean panel
  loader post (July 2025) and a Figma Motion panel-loader recreation
  over a logistics hero (August 2026) show the pattern persisting.
- LIVE: Two26 has a loading element highlighted by Awwwards and stroke
  animations; the teardown notes reduced-motion handling appears in the
  loader (skipped for those who ask) even though most other motion does
  not stop.
- INF/REC: Loader only if it earns its keep — brand-mark draw-in
  (DrawSVG stroke) or panel wipe, total 0.9–1.6s, never block content
  paint behind a fake percentage counter unless the site is a portfolio
  piece. Exit stagger 0.06–0.1s per panel, ease power3.inOut or
  expo.inOut; hero headline starts as panels clear, not after a dead
  pause. Provide a no-JS/reduced-motion path that shows content
  immediately. His panel loader is a brand-colour loader, not a spinner;
  copy that principle.

---

### 5.4 Navigation / header

- OBS: Headers in mockups are minimal: logo left, 3–5 links
  (Home/About/Services/Work/Contact pattern), one pill CTA right (Book a
  Demo / Let's Talk / Get Started pattern). Navigation/menu appears in
  58 inspected items.
- OBS: Category navigation is a design opportunity, not a plain list.
  His sequential-reveal tutorial turns furniture categories into
  numbered 01–04 expanding blocks with circular image masks and arrow
  controls.
- OBS: Dual-choice navigation appears where a business has two
  divisions: Avarta (Automobile versus Football), Evermark (Logistics
  versus Foodstuff, plus Track Shipment and Become a Partner). The nav
  teaches the business structure before any section copy does.
- INF: Fixed or absolute header, transparent over hero, background
  blur/solid after scroll (not confirmed on Two26); height about
  72–88px desktop; micro-label links 13–15px, uppercase or sentence
  case by brand; CTA pill with magnetic hover on desktop, plain tap
  target at least 44px on mobile. Nav labels use visitor language, not
  internal department names.

---

### 5.5 Hero — the most important screen

OBS recurring hero recipes:

- **Giant claim + illustration/object:** Two26's all-caps claim with
  founders holding signs, cats, orange ribbons drawing in, tilted black
  pills popping. Headline lines reveal from masks.
- **Product on colour field:** Nike shoe, Dove-style bottle, Fujifilm
  camera, Indomie bowl centred or right, radial gradient or flat brand
  colour behind, huge word behind or around the product, variant
  thumbnails or scroll changing the colourway.
- **Dashboard in space:** SaaS hero with dashboard UI tilted/floating
  over gradient, sky, hills, or desk scene; phone mockup secondary;
  metric cards floating at different depths.
- **Immersive photo + editorial type:** Luxury golf/real-estate
  redesigns replace dark UI with golden-hour photography, serif/display
  mix, credibility markers (since-year, counts) as small labels.
- **Isometric/3D scene:** Evermark hero opens with a 3D-style animation
  showing everything they do in one visual, plus headline, social
  proof, and primary CTA. Live homepage text shows stats, a repeating
  trust-word marquee, and hero video loops (LIVE).

- OBS: Hero copy formula is outcome plus fear removal; specific beats
  clever-but-vague. Redesign examples replace vague growth language
  with a concrete customer outcome and generic stats with named
  case-study numbers.
- OBS: Hero is a 2026 obsession in the data: 96 of 133 hero mentions
  and 61 of 88 hero-section mentions are in 2026. The iterate-the-hero-
  five-times rule is in §11.4.

INF recreation spec for the hero:

- Layout: full viewport height (100svh) or just under, so the next
  section peeks and invites scroll. Twelve-column grid, margins 4–6vw,
  headline spanning 8–12 columns.
- Type: display `clamp(3.5rem, 11vw, 10rem)`, line-height 0.9–1.0,
  letter-spacing −0.02em; subhead 18–22px, max-width 34–42ch;
  micro-label 11–13px uppercase, letter-spacing 0.08–0.14em. These are
  recreation values tuned to his mockups, not measured tokens.
- One primary CTA (pill, brand colour or black) plus one quiet
  secondary (text link with arrow, or outline pill). Social-proof strip
  directly under CTAs or at the hero bottom edge: avatars plus rating,
  logos, or 2–3 labelled stats.
- Motion in: headline line-mask reveal (y 115% to 0), pills/badges pop
  with back.out, hero object scale/rotate settle, ribbons/lines draw.
  Total hero intro about 1.2–2.0s including loader overlap (INF; Two26
  line reveal measured 0.85s per line, 0.12s stagger, sequence at 0.75
  timeScale, LIVE/teardown).
- Depth order: background layer, giant word, product/illustration,
  foreground pills/cards, nav. Slight parallax between layers on
  scroll; never parallax the CTA.

---

### 5.6 Marquee / ticker / social-proof strip

- OBS: Two26 hero has a scrolling text ribbon along a path and a
  services marquee; a Monster concept has scrolling manifesto text;
  Evermark's live homepage repeats four trust words with icons (LIVE).
  Marquee content is services, claims, or trust words — never filler.
- INF: Infinite loop, duplicated track, 20–40s per loop for
  readability (faster for a thin ticker, slower for big type), pause on
  hover if it contains links, duplicate hidden from assistive tech,
  reduced motion stops the loop. SVG textPath for curved ribbons;
  straight marquees are CSS/GSAP xPercent −50 loops. Generic recipe in
  `motion-recipes.md`.

---

### 5.7 About / manifesto

- OBS: Short and personality-led: tight-team/high-involvement claim,
  three personality pills, founders' illustration, office rules, cats
  as brand characters. For corporate clients it becomes one trust
  paragraph plus leadership and offices (Evermark) or story plus values
  (school, real estate).
- OBS: Team-section fix he teaches: delete repeated department
  headings, one clickable role list, all faces on brand-colour
  backgrounds, giant team text behind the photo grid, name/role
  revealed on hover; fits one screen. The fixing-a-boring-team-section
  post is December 2026 evidence.
- INF: Manifesto at 28–44px display size, maximum 3–4 lines; supporting
  paragraph 16–18px; personality proof as pills/stickers rotated −6° to
  +6°; team photos with identical crop/background treatment so the grid
  reads as one studio. REC: names and roles must also be available on
  tap/focus, never hover-only.

---

### 5.8 Services

- OBS/LIVE: Two26's seven services sit along a black line that draws
  itself with scroll (scrub); at each stop an illustration grows in and
  a description pill pops rotated −5°. Each service is name plus one
  benefit sentence.
- OBS: Evermark division pages carry service lists: air/sea/road
  freight, customs, importer-of-record, catalog, tracking, contact
  routing.
- OBS: SaaS services/features are cards with UI crop, icon, benefit
  headline; bento grids carry feature breadth with varied cell sizes,
  mockups plus text plus numbers mixed, never six identical boxes if it
  can be helped. Bento appears in 11 inspected items, with a dedicated
  bento animation tutorial in November 2024.
- INF: Numbered services (01–07) help scanning and give motion a path
  to follow. Alternate pattern: sticky left title plus scrolling right
  list with active-state highlight. Hover image preview following the
  cursor or revealing inside the row is consistent with his
  category-reveal work but not confirmed on Two26.

---

### 5.9 Selected work / projects

- OBS/LIVE: Two26 homepage shows six projects then defers to a full
  work page; project cards use a brush stroke that draws over the photo
  and, as a mask, reveals a second photo in about 0.95s. Case-study
  pages exist per project.
- OBS: Real-estate project cards carry location, type, status, and
  visual; Jaffa showcase filters by neighbourhood. Portfolio critique
  rule: show business context and results, not just pretty screens; add
  nav/CTA/social-proof realism to mockups.
- INF: Project card equals image (4:3 or 3:2) with clip/mask reveal on
  scroll, title in display type, meta row (industry, services, year),
  result stat if available. Hover: image scale 1.05–1.1 inside overflow
  hidden, second-image/mask wipe, arrow pill appears. Card titles stay
  readable without hover because mobile has no hover.

---

### 5.10 Process

- OBS: Client-facing process sections use 3–4 steps maximum (inquiry to
  keys; connect, track, analyse, grow). His internal process is longer
  (§11) but the website compresses it to remove commitment fear.
- INF: Horizontal steps on desktop with a progress line drawing on
  scroll; vertical timeline on mobile. Each step: number, verb
  headline, one sentence, optional small visual.

---

### 5.11 Testimonials, pricing, final CTA

- OBS/LIVE: Two26 testimonials are a tilted deck of crooked cards, thin
  orange border, warm-white face; click top half to advance, bottom
  half to go back; custom arrow cursor flips direction; dash indicators
  (active 34px, inactive 14px). Exact timings in §6.8.
- OBS: Elsewhere testimonials carry name, photo, role/company, and a
  specific quote; the real-estate version adds the project bought. A
  video testimonial is used for Avarta. Testimonial/social-proof
  mentions are 54 of 62 in 2026 — proof discipline is agency-era.
- OBS: SaaS pricing shows three tiers, middle highlighted with a bright
  background, feature lists, clear CTA. His own agency pricing
  philosophy is anti-public-price-list (§13), so agency sites push
  book-a-call while SaaS sites show tiers. Do not mix the two logics on
  one page without a reason.
- OBS: Final CTA is benefit headline plus button plus footer links,
  with an alternate low-commitment CTA for not-ready visitors.
- INF/REC: If copying the deck, add keyboard arrows, clickable
  indicators, swipe, and a reduced-motion fade; the teardown flags
  their absence on Two26 as a stumble. Keep testimonial text in the DOM
  for search and accessibility. CTA section as colour inversion (brand
  colour or black) so the page ends with a visual full stop; one
  button; reassurance line (response time, no commitment) only if true.

---

### 5.12 FAQ

- OBS/LIVE: Two26 FAQ is a chat. Question bubble in paper colour,
  rounded except bottom-left; click narrows it to 50% width with a
  border; answer bubble grows from bottom-right with bounce; brand
  circle avatar; one open at a time. Stated intent: feel like texting
  them. Exact timings in §6.8.
- OBS: FAQ content answers real objections: cost (scope-based),
  existing brand, geography, disliking concepts, involvement, timeline,
  small businesses, development, even the cats. Humour is allowed;
  evasion is not.
- INF/REC: Chat FAQ suits playful brands; corporate/B2B should use a
  clean accordion with the same one-open behaviour and 0.35–0.5s height
  animation. Answers in DOM, buttons with aria-expanded, focus visible.

---

### 5.13 Footer

- OBS/LIVE: Two26 footer name is huge, starts squashed to scaleY 0.15,
  stretches with scroll progress plus velocity up to 1.4, releases at
  90% and settles with elastic bounce; footer link letters jump
  individually on hover with random tilt. Closing copy is playful.
  Footer mentions: 27 inspected, 21 of them footer-reveal in 2026.
- OBS: Tutorial footer splits brand-name letters into separate layers
  sandwiched between foreground/background illustration layers, revealing
  on scroll with Smart Animate at 600–800ms custom bezier.
- INF: Footer equals CTA block plus link columns plus giant name
  (viewport-width type, optionally cropped at baseline) plus legal row.
  The giant name is the last brand impression; animate scaleY or y-mask,
  ensure it settles readable, and avoid layout shift.


---

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party @ayzz.thedesigner post/reel analysis (labelled OBS/LIVE/INF/REC/SELF in source).
