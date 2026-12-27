# Ayzz — texture, material, depth, 3D

Detail file for `ayzz-complete-archive.md`. Open when choosing material or fake/real 3D. Labels OBS/LIVE/INF/REC/SELF are defined in the main archive and must not be stripped when reusing a claim. Evidence checked 23 December 2026; captions paraphrased, none reproduced verbatim. Original § numbers kept throughout. Map: §1.3–1.5,§3 `ayzz-evidence-counts.md`; §20 `ayzz-coverage-method.md`; §4.3,§10 `ayzz-components.md`; §5.2–5.13 `ayzz-section-variants.md`; §6 `ayzz-motion-measured.md`; §7–8 `ayzz-texture-depth.md`; §9 `ayzz-colour-type.md`; §11–12 `ayzz-process-tools.md`; §13,§17–18 `ayzz-business-blueprint.md`; §14–16 `ayzz-projects-chronology.md`.

## 7. Texture and material

His texture use is brand material, not decoration: paper for a branding
studio, clouds/bubbles for skincare, containers/isometric for logistics,
tape for an advertising agency, wood table for food, storm/ocean for an
energy drink. The material tells you the industry before you read.
Generic recipes live in `texture-depth-3d.md`; this section records his
evidenced choices and the rules he states. Texture/noise/grain mentions:
48 inspected. Glass: 36. Shadow: 39. Gradient: 99.

### 7.1 Grain and noise

- OBS: Noise/texture layer added to a dark AI landing hero;
  texture/overlay resources promoted (light leaks, grunge, torn paper,
  crumpled paper, crayon, tape). Grain is part of his resource
  vocabulary, though shipped Two26/Evermark evidence is cleaner paper
  and colour than heavy grain.
- INF: SVG feTurbulence noise overlay or tiny repeating PNG, opacity
  0.04–0.09, overlay/soft-light blend, pointer-events none, fixed
  position only if performance allows. Grain kills gradient banding and
  makes flat colour feel printed. Never grain over body text at high
  opacity; never animate grain position every frame on low-end mobile.

### 7.2 Gradients: radial fields, mesh, aurora, shader — and light source

- OBS: Radial gradient behind product heroes (Nike); soft pastel galaxy
  gradients plus clouds for skincare; animated gradients via Shader
  Gradient resource; neon gradient bento cards in Linear style; shining
  hero effects via plugins. Gradient caption mentions: 54 of 837.
  Gradient tutorials saturated as a topic (median 216 likes) despite one
  54,898-like outlier that is a Nike tutorial merely mentioning
  gradients.
- OBS, named mechanism: gradients must imitate a light source. Flat
  two-stop gradients look cheap. Layer shapes from dark to light — base
  colour, lighter version, white — arrange light to dark, apply heavy
  blur; the result reads as light spreading from a source. Repeated in
  January 2026 (19,084 likes, comment-keyword gradient pack) and August
  2026 versions, with a November 2026 against-flat-gradients post at
  caption level.
- INF recipes:
  - Product colour field: radial gradient, lighter centre behind
    product, darker edges; change hue per variant with 0.6–0.9s
    background transition; check headline contrast per variant.
  - Mesh/aurora: 3–4 blurred colour blobs (blur 60–120px) slowly
    drifting, or CSS conic/radial layers; mask with noise to avoid
    banding. This is the production form of his layered-shape method.
  - Shader gradient: WebGL/canvas only in hero, pause off-screen,
    fallback static gradient image, cap device pixel ratio at 1.5–2.
  - Rule: gradient is atmosphere, not text fill everywhere. One gradient
    moment per page is premium; five is a template.

### 7.3 Glassmorphism

- OBS: Glass appears in resource/concept vocabulary and SaaS dashboard
  cards (translucent data cards over photo/gradient), but it is not the
  dominant shipped material; warm paper and flat colour are.
- INF: Translucent white background at low opacity, backdrop blur
  12–20px with saturation, 1px translucent border, soft shadow. Use for
  floating metric cards over dashboard/photo. Fallback solid background
  where backdrop-filter is unsupported or over busy imagery; contrast
  first.

### 7.4 Chrome, metallic, gold — with an honesty warning

- OBS: Chrome appears mostly as Chrome-extensions content, not chrome
  material. Do not overclaim a chrome aesthetic. A December 2026
  designer-Chrome-extensions post covers font identification, mobile
  simulation, and full-page capture tools.
- OBS: Metallic/gold evidence is narrower: golden figure wrapped in
  advertisement tape for a marketing agency, gold in the Jaffa
  real-estate palette (black/dark brown/gold/off-white), luxury product
  presentation.
- INF: If the brand needs metal, build it as gradient with a sharp light
  band plus environment-reflection image clipped to text/object plus
  subtle noise. Gold works as accent line or number, not full
  background. Avoid generic silver 3D blobs unless the brand is
  tech/fashion and render quality is high.

### 7.5 Matte paper, illustration, hand-drawn stroke

- OBS/LIVE: Two26 is the exemplar: warm white/pink paper backgrounds,
  orange stroke ribbons, founders/cats illustration, brush-stroke card
  masks, chat bubbles in paper tone, tilted pills/cards like paper on a
  table. Jaffa pairs a minimalist palette with architecture photography
  allowed to shine.
- INF: Paper equals off-white base (warm family, exact hex only where
  §9 documents it) plus very light noise plus 1px warm borders plus
  soft warm shadows instead of blue-grey shadows. Hand-drawn stroke as
  SVG path with round caps, DrawSVG on scroll; consistent stroke width
  (2–6px by scale) so it reads as one pen.

### 7.6 Blur, glow, and shadow — including the soft-shadow rule

- OBS: Glowing loader, glowing green Monster claw, teal glowing watch
  face, beautiful-shadows plugins, realistic product drop shadows
  (separate cap/body, shadow per product), pentagon gradient shadow at
  40% opacity for a card stack, long-shadow mockups.
- OBS, named rule: default drop shadows are a stop-doing-this. Use
  soft, diffused, background-tinted shadows: shadow colour equals a
  darker shade of the surface, with adjusted angle, distance, and blur,
  instead of flat black defaults. Same-screen default-versus-soft
  demonstration is his one-variable teaching method (§11.5).
- INF: Product shadow as blurred ellipse under object, opacity
  0.18–0.32, scaling inversely as product lifts. Card shadow as two
  layers: tight contact shadow plus large soft ambient; warm-tinted on
  paper, black/blue-tinted on dark. Glow as duplicated blurred layer in
  screen blend, only for logo/energy/tech moments; never glow body
  text. Depth-of-field blur 2–8px on background when foreground must
  pop; animate blur sparingly because it is expensive.

### 7.7 Borders, pills, stickers, tape, corner language

- OBS: Thin orange border testimonial cards; black tilted pills in
  hero; custom stickers in portfolio redesign; advertisement tape as
  hero material; numbered category blocks; 1px strokes between loader
  panels.
- OBS, corner stance: rounded does not automatically mean premium.
  Sharp corners convey seriousness/authority; rounded corners convey
  friendliness; choose by brand. Continuous-curvature (G2-style)
  corners feel more natural on product/hardware-like UI. A December
  2026 rounded-corners-versus-premium post states this directly.
- INF: Border system: 1px solid ink/brand at full opacity for editorial
  cards, or low-opacity ink for SaaS. Pills fully rounded. Card radius
  by brand language: sharp 0–8px for serious/corporate/luxury-authority,
  rounded 16–28px for friendly/product. Radius values are recreation
  ranges, not his tokens.

### 7.8 Photography versus illustration versus UI crop

- OBS: Three image languages rotate by client: custom illustration
  (Two26, school), immersive photography (real estate, golf, food,
  skincare sky/clouds), product/dashboard UI crops floating in scenes
  (SaaS, finance, healthcare). Mockups are shown in environments —
  laptop on chair/desk, phone in hand, monitor in dark room — for
  social presentation, while live sites use the actual UI.
- OBS: Visual asset quality is the selling layer. A great layout around
  a bad product photo is still a bad website; one product shot is not
  enough for a premium site. Expand variants — colourways, lifestyle
  scenes, looping clips — from the single source image, then design
  around the system. Examples: Elixiral hair care, Velour candles via a
  Figma AI plugin, Aureon jewellery via image-to-video generation.
- INF: Pick one primary image language per site and repeat it. Mixing
  stock photo plus 3D blob plus illustration plus dashboard in one hero
  is the AI-slop pattern he critiques.


---

---

## 8. Depth, fake 3D, and real 3D

Generic implementation recipes live in `texture-depth-3d.md`. This
section records his evidenced depth moves and the decision rule for when
real 3D earns its cost. 3D mentions: 158 inspected, 108 caption mentions
of 837.

### 8.1 Core depth principle

- OBS, paraphrased: much of the 3D-looking work is not actually 3D; it
  is smart use of 2D assets with depth and motion. Real 3D is added only
  when it makes sense for the brand.
- INF: That principle explains most of the portfolio. Cut-outs, masks,
  shadows, scale, rotation, and colour change, sequenced well, beat a
  heavy WebGL scene that loads slowly and says nothing.
- OBS, qualification from July 2026: fake-3D-first now coexists with
  promoted AI-generated real 3D when generation is fast (§8.6). The
  principle is cost/benefit, not ideology.

### 8.2 Z-layering, the everyday depth

OBS/INF typical stack, back to front:

1. Background colour/gradient/photo.
2. Giant outline/solid word or illustration backdrop.
3. Main product/person/dashboard, cut out and shadowed.
4. Foreground pills, metric cards, stickers, tape, bubbles.
5. Nav plus CTA, always readable, least parallax.

Depth cues: overlap, scale difference, shadow softness, blur falloff,
colour saturation (foreground more saturated), different parallax
speeds. Text behind subject — editorial serif plus display with type
behind the subject, a style he teaches — is a depth move, not just a
layout trick.

### 8.3 Fake-3D product rotation and variant theatre

- OBS: Nitro/energy can tutorial: can PNG plus cover image, duplicate
  can, mask can plus cover, cover blend mode colour burn; duplicate
  frames, move everything up except the can, scale can larger, move
  cover layer up. Reads as rotating/rising 3D can in scroll. September
  2024 fake-3D can post: 18,558 likes, 370,752 views.
- OBS: Dove-style product: separate cap from body, three label
  colourways, realistic shadow each, frames swap product centre and
  off-screen with background colour change.
- OBS: Indomie: plates arranged in a circle on a masked wooden table,
  frames rotate plates and change background (June 2025 tutorial:
  44,636 likes, 811,400 views).
- OBS: Coffee: bean/product split by pen-tool mask into two halves that
  separate (November 2025 tutorial: 28,071 likes, 597,645 views).
- OBS: Clean product hero with colourway swaps (March 2026) and product
  animation/rotation mentions (25 of 35 in 2026) show variant theatre
  becoming an agency-era staple.
- INF: Pre-render or photograph product at 3–5 angles/colourways;
  crossfade plus scale/rotate between states on scroll/click; keep
  shadow anchored; background colour transitions with variant. Cheaper
  and sharper than real-time 3D for most e-commerce.

### 8.4 Isometric and illustrated 3D

- OBS: Evermark hero uses a 3D/isometric logistics-hub
  illustration/animation showing the whole business in one visual.
  Setby concept uses 3D shipping containers with bold orange/white
  type. ZzStudio brand launch used black 3D cubes plus 3D logo
  animation (search-summary evidence; treat as secondary).
- INF: Isometric scene as layered SVG, pre-rendered transparent
  PNG/AVIF sequence, or short muted MP4 loop (Evermark live hero uses
  video loops, LIVE). Animate containers/vehicles along paths with
  MotionPath or CSS offset-path; keep loop seamless and small, poster
  frame for reduced motion and data saver.

### 8.5 Perspective, tilt, card depth, lighting, focus

- OBS/LIVE: Testimonial-deck tilts are fixed hand-picked angles
  (−8.5° to +8.2°), top card straight; service pill pops at −5°; hero
  pills tilted; footer link letters random tilt. Crookedness is
  calibrated, not random chaos.
- INF: Card tilt on hover rotateX/rotateY maximum 4–7°, perspective
  800–1200px, glare/shadow follows pointer. Deck/stack angles from a
  pre-defined array, not random per render. Dashboard mockup tilt
  rotateY −8° to −14°, rotateX 4–8°, floating cards counter-tilted
  less, so UI text remains readable.
- OBS/INF lighting: product scenes use one clear light source —
  highlight on product, shadow opposite/below, radial light behind hero
  object. Dark scenes use coloured rim/glow (green energy, teal watch).
  Warning: red/green ambient in some reel presentations is presentation
  lighting, not necessarily site lighting; do not confuse the two.
- INF: Decide light direction per site (usually top-left or
  centre-behind-product) and keep shadows, gradients, and image crops
  consistent. Inconsistent shadow direction is a fast way to look
  AI-generated. This connects directly to the gradient-as-light rule
  (§7.2) and the soft-shadow rule (§7.6).
- OBS: Floating bubbles over clouds, dashboard over landscape/hills,
  cards over photo — foreground sharp, background softer.
- INF: Background blur 0–6px plus slight desaturation/darken;
  foreground sharp with shadow. Animate focus pull only on entry (blur
  8px to 0 with scale 1.05 to 1), not continuously.

### 8.6 Real-time 3D, WebGL, shaders, and AI image-to-3D

- OBS: Recommended tools include Spline for 3D website animations,
  Unicorn Studio for WebGL, Shader Gradient for animated gradients.
  Shipped Two26/Evermark evidence is Webflow plus GSAP plus
  video/illustration, not a Three.js hero.
- OBS: 3D-in-one-day via Tripo AI, 12 July 2026: 825 likes but
  3,517,874 views, third-highest views in the set. Workflow: design
  layout in Figma, convert a flat product image to a textured 3D model
  (mesh cleanup, material/roughness adjustment, GLB-style export),
  import back as a live rotatable element. Tripo has only 1 inspected
  mention; the view count, not mention frequency, is the signal.
- INF decision rule:
  - Spline/Three.js/R3F when the user must orbit/configure the product,
    or the brand object is the hero and interaction is the point.
  - Shader gradient when atmosphere is the point and content sits on
    top.
  - Pre-rendered video/sequence when motion is fixed and SEO/performance
    matter.
  - AI image-to-3D when one product photo must become rotatable fast and
    mesh quality survives inspection.
  - 2D fake for everything else.
- REC: Always fallback image, pause off-screen, DPR cap, reduced-motion
  still, mobile simplification. A 3D hero that delays largest contentful
  paint is a conversion bug wearing a costume.

---

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party @ayzz.thedesigner post/reel analysis (labelled OBS/LIVE/INF/REC/SELF in source).
