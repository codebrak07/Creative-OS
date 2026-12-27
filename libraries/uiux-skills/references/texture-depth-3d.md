# Texture, Depth and 3D

Core principle from Ayzz and award sites alike: most 3D-looking work is smart 2D with depth and motion. Real 3D only when the brand or the decision needs it. Texture is brand material, not decoration. Paper for a studio, clouds for skincare, containers for logistics, tape for advertising, wood for food, film grain for cinema. The material should tell the industry before the headline is read.

Evidence labels used in this file: **[OBS]** observed in Ayzz content, **[LIVE]** observed on a shipped site or its teardown, **[REC]** recommended recreation recipe (values are starting points to tune, not measurements). Never present a [REC] value as observed. Companion file: `design-system.md` for colour roles, palettes, type, grid and tokens.

## How to choose a material (do this before writing CSS)

1. Name the physical world of the brand in one noun: paper, glass, chrome, stone, cloud, tape, grid, film, wood, water, neon. If you cannot name it, the texture will read as decoration.
2. Pick **one primary material** for the whole site and at most one accent material. Two26 = warm paper + hand stroke [OBS/LIVE]; Evermark = pixel grid + isometric containers [OBS/LIVE]; skincare concepts = clouds/bubbles/galaxy pastel [OBS]; SaaS concepts = dark field + glass data cards [OBS].
3. Decide the light: one direction (usually top-left or centre-behind-product) that every shadow, gradient and photo crop agrees with (§ Lighting rules).
4. Decide depth budget: flat editorial, layered 2.5D, fake-3D product theatre, or real 3D (§ Real 3D decision tree). Spend the budget in the hero and one mid-page moment, not everywhere.
5. Check the material against body text at real sizes on a phone before committing (§ Accessibility over texture).

Anti-patterns that read as generated/template: glassmorphism on every card, generic silver 3D blobs, five gradient moments per page, gradient text everywhere, stock photo + 3D blob + illustration + dashboard in one hero, inconsistent shadow directions, heavy grain over body copy. [OBS: glass and chrome are resource vocabulary for Ayzz, not his dominant shipped material — warm paper and flat colour are. Do not overclaim a chrome aesthetic; most "chrome" mentions are Chrome extensions.]

---

## Materials library — CSS recipes

Each recipe: when to use, code, tuning knobs, failure mode. All values [REC] unless labelled.

### 1. Grain / SVG noise

Use to kill gradient banding, make flat colour feel printed, and unify photo + flat sections. Heavier grain only for film, music, fashion editorial, documentary. Shipped Two26/Evermark evidence is cleaner paper/colour than heavy grain [OBS]; grain is part of Ayzz's resource vocabulary (light leaks, grunge, torn/crumpled paper, crayon, tape overlays) [OBS].

```css
/* Fixed film grain over everything except it must never block input.
   Tune: opacity .04–.09; baseFrequency .7–.9 = fine, .4 = coarse. */
.grain::after {
  content: ""; position: fixed; inset: -50%;
  pointer-events: none; z-index: 60; opacity: .06;
  mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}
/* Section-local variant (cheaper repaint, safer over text): */
.grain-local { position: relative; isolation: isolate; }
.grain-local::before {
  content: ""; position: absolute; inset: 0; pointer-events: none;
  opacity: .05; mix-blend-mode: soft-light; /* same background-image */
}
@media (prefers-reduced-motion: reduce) { .grain::after { animation: none; } }
```

Rules: never animate grain position every frame on low-end mobile (full-screen blend repaint); if animated at all, step it at 8–12fps with `steps()` on transform and only in the hero. Keep grain **under** nav/CTA text or below 0.05 opacity over body copy. A tiny repeating PNG (128–256px tile) is the fallback where SVG filters are slow; keep tile ≤ 20KB.

### 2. Mesh / aurora / radial gradients — gradient as light source

Ayzz's named mechanism [OBS]: flat two-stop gradients look cheap; layer shapes from dark to light (base colour, lighter version, white), arrange light-to-dark, heavy blur — the result reads as light spreading from a source. Repeated in his gradient tutorials; a gradient pack was a lead magnet. One gradient moment per page is premium; five is a template.

```css
/* Product colour field: light pool behind the object, darker edges.
   Change --field-hue per variant; transition background 0.6–0.9s [OBS pattern]. */
.product-field {
  background:
    radial-gradient(60% 50% at 50% 42%, hsl(var(--field-hue) 90% 82%) 0%, transparent 60%),
    radial-gradient(120% 100% at 50% 110%, hsl(var(--field-hue) 70% 38%) 0%, transparent 55%),
    linear-gradient(180deg, hsl(var(--field-hue) 75% 62%), hsl(var(--field-hue) 80% 48%));
  transition: background .75s ease; /* note: gradients don't truly interpolate;
     crossfade two stacked layers with opacity for a smooth variant change */
}

/* Mesh / aurora: 3–4 blurred blobs, slow drift, grain on top vs banding. */
.aurora { position: relative; overflow: hidden; background: #0b0e1a; }
.aurora i { position: absolute; width: 55vmax; height: 55vmax; border-radius: 50%;
  filter: blur(70px); opacity: .55; will-change: transform; }
.aurora i:nth-child(1){ background:#6d5cff; top:-20%; left:-10%; animation: drift 26s ease-in-out infinite alternate; }
.aurora i:nth-child(2){ background:#00c2a8; bottom:-30%; right:-5%; animation: drift 32s ease-in-out infinite alternate-reverse; }
.aurora i:nth-child(3){ background:#ff7ab6; top:30%; left:45%; opacity:.35; animation: drift 38s ease-in-out infinite alternate; }
@keyframes drift { to { transform: translate(6vmax, -4vmax) scale(1.12); } }
```

Tuning: blur 60–120px; blobs larger than viewport so edges never show; saturation drops as blur rises or it turns candy. Shader gradient (WebGL/canvas, e.g. Shader Gradient tooling Ayzz recommends [OBS]) only in hero, pause off-screen, static CSS gradient fallback, DPR cap 1.5–2. Check headline contrast in **every** variant state, not just the default.

### 3. Glassmorphism

For floating metric/data cards over dashboard or photo [OBS in SaaS concepts]; accent, not house style.

```css
.glass {
  background: rgb(255 255 255 / .10);
  backdrop-filter: blur(16px) saturate(140%);
  -webkit-backdrop-filter: blur(16px) saturate(140%);
  border: 1px solid rgb(255 255 255 / .18);
  border-radius: 20px;
  box-shadow: 0 24px 48px rgb(0 0 0 / .18), inset 0 1px 0 rgb(255 255 255 / .25);
}
@supports not (backdrop-filter: blur(1px)) {
  .glass { background: rgb(20 22 30 / .88); } /* solid fallback, contrast first */
}
/* Dark glass on light scenes: */
.glass-dark { background: rgb(16 18 24 / .42); border-color: rgb(255 255 255 / .14); }
```

Rules: alpha 0.08–0.14 on dark scenes, blur 12–20px; text on glass needs a scrim or ≥4.5:1 measured against the busiest pixel behind it, not the average. Limit simultaneous backdrop-filter surfaces (each is a repaint); never stack glass on glass. Inset top highlight sells the edge more than the blur does.

### 4. Chrome / metallic / gold

Only when brand material demands it: fashion, automotive, jewellery, luxury real estate. Evidence is narrow [OBS]: gold in Jaffa palette (black/dark brown/gold/off-white, no hex evidenced), golden figure in advertisement tape for a marketing agency, luxury product presentation. Gold as hairline, number or accent — not a full background.

```css
/* Metallic text/object fill: needs a SHARP light band, not a soft ramp. */
.chrome-text {
  background: linear-gradient(100deg,
    #8a8f98 0%, #e8ecf1 22%, #ffffff 38%, #6f747d 52%,
    #d7dce3 68%, #f4f6f8 82%, #7c818a 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.gold-text {
  background: linear-gradient(100deg, #8a6a2f, #d9b96a 30%, #fff3c4 45%, #b08d3e 60%, #e6cf8f 80%, #96742f);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
/* Animated sheen sweep on hover/entry only — mask a moving highlight: */
.sheen { position: relative; overflow: hidden; }
.sheen::after { content:""; position:absolute; inset:0;
  background: linear-gradient(115deg, transparent 35%, rgb(255 255 255/.45) 50%, transparent 65%);
  transform: translateX(-120%); transition: transform .9s ease; }
.sheen:hover::after { transform: translateX(120%); }
```

Metal needs an environment to reflect: clip a blurred photo/gradient inside the shape (`background-image` + clip) or it reads as grey plastic. Add 0.03–0.05 grain over metal to break digital smoothness. Generic silver blobs are an anti-pattern unless render quality is exceptional and brand is tech/fashion. Never set body copy in metallic gradient (contrast + legibility).

### 5. Matte paper and hand-drawn stroke

Two26 exemplar [OBS/LIVE]: warm white/pink paper, orange stroke ribbons, illustration, brush-stroke masks, chat bubbles in paper tone, tilted pills/cards like paper on a table.

```css
.paper {
  background: #fdf8f5; /* Two26 warm white [LIVE]; family #fbf6f0 [REC] */
  color: #14100d;
  /* warm shadow, never blue-grey on paper: */
  --shadow-paper: 0 1px 2px rgb(60 30 10 / .08), 0 12px 32px rgb(60 30 10 / .12);
}
.paper-card { background:#fffdfa; border:1px solid rgb(60 30 10 / .12);
  border-radius: 18px; box-shadow: var(--shadow-paper); }
/* Hand stroke: SVG path, round caps, ONE consistent width = one pen. */
.stroke-path { fill:none; stroke: var(--action); stroke-width: 5;
  stroke-linecap: round; stroke-linejoin: round; }
```

Stroke width 2–6px by scale, consistent across the site so it reads as one pen; draw on scroll (DrawSVG or stroke-dashoffset). Crooked cards/pills: fixed hand-picked angles −8.5° to +8.2° on Two26's testimonial deck, service pill −5° [LIVE] — calibrated, not `Math.random`. Torn/crumpled paper edges: SVG mask with rough path, used at section boundaries only; a torn edge on every card is noise.

### 6. Tape and sticker

Tape = advertising/studio/playful brands [OBS: advertisement tape hero material; stickers in portfolio redesign; black tilted pills]. Sticker = personality word, rating, price, label.

```css
.tape { position: relative; }
.tape::before { /* translucent tape strip across a corner */
  content:""; position:absolute; width:110px; height:30px; top:-14px; left:50%;
  transform: translateX(-50%) rotate(-3deg);
  background: rgb(255 236 170 / .55);
  border-left: 1px dashed rgb(0 0 0 / .08); border-right: 1px dashed rgb(0 0 0 / .08);
  backdrop-filter: blur(1px); box-shadow: 0 2px 6px rgb(0 0 0 / .08);
}
.sticker { display:inline-flex; padding:.45em .9em; border-radius:999px;
  background: var(--action); color:#fff; font-weight:700;
  transform: rotate(-4deg); box-shadow: 0 6px 16px rgb(0 0 0 / .18);
  border: 2px solid #fff; /* white die-cut edge sells "sticker" */ }
.sticker--star { border-radius: 0; clip-path: polygon(50% 0,62% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,38% 35%); }
```

Tilt −6° to +6°. One tape/sticker language per site; rotate direction should feel hand-placed (alternate signs, vary 2–5°), not uniformly −4° everywhere. Sticker text must pass contrast — white on saturated orange is borderline, check it (see design-system.md).

### 7. Halftone

Print/comic/editorial energy; also a way to make photos feel designed rather than stock.

```css
.halftone { position: relative; }
.halftone::after { content:""; position:absolute; inset:0; pointer-events:none;
  background-image: radial-gradient(circle, rgb(0 0 0 / .55) 1.1px, transparent 1.2px);
  background-size: 7px 7px; mix-blend-mode: multiply; opacity:.35; }
/* Fade the dots out toward the focal point: */
.halftone--fade::after { -webkit-mask-image: radial-gradient(70% 70% at 50% 45%, transparent 40%, #000 100%);
  mask-image: radial-gradient(70% 70% at 50% 45%, transparent 40%, #000 100%); }
```

Dot pitch 5–10px, dot radius ≤ 20% of pitch or it moirés on retina. Halftone over a photo + duotone (below) is a complete image language for editorial/music/sport. Keep dots out from under small text.

### 8. Grid / blueprint

Logistics, architecture, engineering, SaaS-dev, trading. Evermark: pixel-grid mark [OBS/LIVE]; candlestick motif threaded through a trading site [OBS]. Grid must be the brand device, not a faint default background.

```css
.blueprint {
  background-color: #0d1b3e;
  background-image:
    linear-gradient(rgb(255 255 255 / .14) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 255 255 / .14) 1px, transparent 1px),
    linear-gradient(rgb(255 255 255 / .05) 1px, transparent 1px),
    linear-gradient(90deg, rgb(255 255 255 / .05) 1px, transparent 1px);
  background-size: 120px 120px, 120px 120px, 24px 24px, 24px 24px;
}
/* Pixel-grid motif (Evermark-style device, generic recipe): */
.pixel-mark { background-image: radial-gradient(circle, currentColor 2px, transparent 2.5px);
  background-size: 12px 12px; }
```

Fade grid with a radial mask toward edges so content sits in a clearing. Blueprint annotations (dimension lines, coordinates, crosshairs) must be real content — measurements, locations — not fake numbers.

### 9. Pixel / voxel

Gaming, crypto, logistics-pixel, retro-tech. Crisp steps, no blur.

```css
.pixelated { image-rendering: pixelated; }
.pixel-border { /* stepped corner frame */
  clip-path: polygon(0 12px,12px 12px,12px 0,calc(100% - 12px) 0,calc(100% - 12px) 12px,100% 12px,100% calc(100% - 12px),calc(100% - 12px) calc(100% - 12px),calc(100% - 12px) 100%,12px 100%,12px calc(100% - 12px),0 calc(100% - 12px));
}
.pixel-shadow { box-shadow: 6px 6px 0 0 var(--ink); } /* hard offset, zero blur */
```

Pixel type only for display/labels, never body. Pair with one modern sans so it reads intentional, not unfinished.

### 10. Blur, glow, depth of field

```css
/* Glow: blurred duplicate, screen blend — logo/energy/tech moments only. */
.glow-wrap { position:relative; }
.glow-wrap .glow { position:absolute; inset:0; filter: blur(28px) saturate(160%);
  mix-blend-mode: screen; opacity:.7; pointer-events:none; }
/* Depth of field: background soft + desaturated, foreground sharp. */
.dof-bg { filter: blur(5px) saturate(.82) brightness(.94); transform: scale(1.04); }
```

Glow never on body text. Blur is expensive: animate focus pull on entry only (blur 8px→0, scale 1.05→1), not continuously; keep blurred area small or pre-blur the image asset. Background blur 2–8px [REC]; beyond 8px it reads as a loading error. Floating bubbles over clouds / dashboard over landscape is the Ayzz pattern [OBS].

### 11. Shadows — soft, hard, coloured

Ayzz rule [OBS]: soft, diffused, background-tinted shadows instead of flat black defaults — shadow colour = darker shade of the surface, adjusted angle/distance/blur. Default drop shadow is a named beginner mistake in his tutorials.

```css
:root {
  /* Two-layer card shadow: tight contact + large ambient. Tint = surface hue. */
  --shadow-card: 0 1px 2px rgb(23 18 40 / .10), 0 16px 40px rgb(23 18 40 / .14);
  --shadow-lift: 0 2px 4px rgb(23 18 40 / .10), 0 32px 64px rgb(23 18 40 / .20);
  --shadow-hard: 8px 8px 0 0 #14100d;               /* neo-brutalist/editorial */
  --shadow-coloured: 0 20px 44px rgb(255 84 0 / .35); /* glow-shadow under action colour */
}
/* Product grounding ellipse: scales inversely as product lifts. */
.product-shadow { width:62%; height:26px; margin-inline:auto; border-radius:50%;
  background: radial-gradient(50% 50% at 50% 50%, rgb(0 0 0 / .34), transparent 70%);
  filter: blur(6px); }
```

Product shadow opacity 0.18–0.32; separate shadow per product part (cap/body) where parts move [OBS]. Long shadow: repeated 1px offsets to 40–80px at 40% opacity for card stacks/posters [OBS pentagon gradient shadow at 40%]. Shadow direction must match the site light (§ Lighting). Hover lift = translateY(−4px) + shadow-lift; shadow grows as object rises, contact layer stays.

### 12. Borders, pills, radius language

```css
:root { --border-editorial: 1px solid var(--ink);
        --border-saas: 1px solid rgb(20 20 30 / .12);
        --radius-sharp: 4px; --radius-card: 20px; --radius-pill: 999px; }
.pill { border-radius: var(--radius-pill); padding: .8em 1.5em; }
```

Radius by brand [OBS]: 0–8px serious/corporate/luxury; 16–28px friendly product. Rounded ≠ premium automatically; sharp = authority, rounded = friendliness. Continuous-curvature (squircle/G2) corners feel natural on hardware-like UI — approximate with larger radius + `corner-shape` where supported, plain radius fallback. Loader panels: 1px white stroke at 40–50% opacity between brand-colour panels [OBS]. Double borders (1px ink + 4px offset outline) for editorial frames; dashed borders only for coupons/upload/drop zones where dashed means something.

### 13. Halftone / duotone images

```css
.duotone { position:relative; isolation:isolate; }
.duotone img { filter: grayscale(1) contrast(1.08); display:block; width:100%; }
.duotone::before { content:""; position:absolute; inset:0; z-index:1;
  background: var(--duo-dark); mix-blend-mode: multiply; }
.duotone::after { content:""; position:absolute; inset:0; z-index:1;
  background: var(--duo-light); mix-blend-mode: screen; }
```

Pick duo-dark/duo-light from palette roles (ink + action, navy + orange). Duotone unifies mismatched stock into one image language — the cheapest fix for "stocky" sections. Keep faces out of heavy duotone unless editorial. Hover: fade overlays to reveal full colour (opacity transition), a reliable portfolio-card move.

### 14. Gradient as light source (the full technique)

Beyond §2: treat every gradient as a lamp. (1) Place the lightest stop where the light is — behind product, top-left, or at horizon. (2) Falloff is non-linear: bright core → mid → edge darkening (vignette) in 3+ stops. (3) Objects nearer the light get rim/highlight on the light side; shadows fall away from it. (4) Colour temperature shifts with distance: warm near source, cooler at edges (or the reverse for neon). (5) Add grain to hide banding in the falloff. A gradient whose light logic contradicts the product shadow is the fastest "generated" tell.


---

## Fake-3D, step by step

The Ayzz principle [OBS, paraphrased]: a lot of "3D-looking" work is smart 2D assets with depth and motion; real 3D only when it makes sense for the brand. Sequence below from cheapest to richest. Combine 2–3, not all.

### A. Cut-out product theatre

1. Source one hero asset: product/person/dashboard cut out with clean edges (transparent AVIF/PNG, ≥2× display size). One bad product photo sinks a premium layout [OBS]; expand one shot into colourways/lifestyle/loops before designing around it [OBS].
2. Stage: colour field or scene behind (§2), giant word behind/around product, product overlapping the type (type behind subject = depth move [OBS]).
3. Ground it: ellipse shadow (§11) anchored under the object; shadow opacity/scale animates inversely when product floats/lifts.
4. Foreground: 2–4 pills/metric cards/stickers at different depths, slight tilt, bobbing at different phases.
5. Motion: product settles in (scale 1.06→1, rotate −3°→0), pills pop with back.out, background hue transitions per variant. Parallax between layers on scroll; never parallax the CTA.

### B. Masks and blend covers (colour-burn can/bottle/shoe)

Ayzz Nitro-can tutorial [OBS]: can PNG + cover image, duplicate can, mask can+cover, cover blend mode colour burn; duplicate frames, move everything up except can, scale can larger, move cover layer up — reads as rotating/rising 3D can in scroll. Dove-style: separate cap from body, three label colourways, realistic shadow each, frames swap product centre/off-screen + background colour change [OBS]. Coffee: pen-tool mask into two halves that separate to reveal ingredient/interior [OBS]. Indomie: plates in a circle on masked wooden table, rotate group + change background per stop [OBS].

Web recreation [REC]:

```css
/* Rising product through a masked "slot": cover occludes the base. */
.rise { position:relative; overflow:hidden; }
.rise img.product { display:block; width:70%; margin-inline:auto;
  transform: translateY(38%) scale(.92); } /* GSAP scrub → translateY(0) scale(1) */
.rise .cover { position:absolute; inset:auto 0 0 0; height:34%;
  background: linear-gradient(180deg, transparent, var(--field) 55%); }
/* Colour-burn cover variant (label wrap illusion): */
.cover-burn { mix-blend-mode: color-burn; }
```

Rules: mask edge must be hidden by shadow, gradient or a physical edge (table, horizon, card) — a visible hard mask line kills the illusion. Pre-render/photograph 3–5 angles or colourways; crossfade + scale/rotate between states; background transitions with variant (0.6–0.9s). Cheaper and sharper than real-time 3D for most e-commerce.

### C. Layered parallax (2.5D)

Split one scene into background / mid / foreground transparent layers (illustration split for footer, product over giant word, dashboard over hills, bubbles over clouds [OBS]). Move at different rates (§ Parallax speed table). Mouse parallax only on hero object/pills, max ±10–20px, lerp 0.05–0.1, disabled on touch/reduced motion [REC]. Floating elements bob ±8–16px, 2.5–4s sine yoyo, different phases so they never sync.

### D. Scale / rotate theatre

Scroll-scrubbed scale (0.85→1.05) + rotate (−6°→0°) + background colour change reads as rotation without a model. Pair with variant thumbnails for click control. Keep rotation axis plausible: products rotate around their vertical centre; cards around centre; never rotate text blocks beyond ±6° except giant footer/display type.

### E. Isometric scenes

Evermark hero: 3D/isometric logistics hub showing the whole business in one visual [OBS/LIVE]; containers with bold type in concepts [OBS]. Recreation: layered SVG or pre-rendered transparent sequence, vehicles/objects along paths (MotionPath / CSS `offset-path`), or short muted MP4 loop with poster (Evermark live hero uses video loops [LIVE]). Isometric grid: 30° axes; keep one consistent tile ratio (2:1) across all objects or the scene collapses. Best for logistics, architecture, SaaS explainers, city/campus maps. Loop seamless, ≤ ~3MB, poster for reduced motion/data saver.

### F. Tilt perspective cards and dashboards

```css
.tilt-scene { perspective: 1000px; }
.tilt { transform-style: preserve-3d; transition: transform .35s ease;
  /* JS sets --rx/--ry from pointer, clamped: */
  transform: rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)); }
.tilt .float { transform: translateZ(46px); } /* foreground chips pop off card */
```

Card tilt max rotateX/rotateY 4–7°, perspective 800–1200px, glare + shadow follow pointer [REC]. Dashboard mockup: rotateY −8° to −14°, rotateX 4–8°, floating cards counter-tilted less so UI text stays readable. Deck depth: fixed tilt array, top card straight, shadow deepens beneath (Two26 deck [LIVE]). Disable tilt on touch; respect reduced motion; never tilt forms or long text.

### G. Shadow grounding (the step everyone skips)

Every floating element needs: contact shadow (tight, darker, at base), ambient shadow (large, soft, tinted), and consistent offset direction from the light. As object lifts: contact shadow shrinks/fades, ambient grows. No shadow = sticker pasted on; shadow directly centred under a side-lit product = floating in space. Grounding is 50% of fake 3D.

### H. Depth-of-field blur

Foreground sharp, background blur 2–8px + slight desaturation/darken (§10). Focus pull on entry only. Use to separate dashboard-over-landscape, card-over-photo, product-over-scene. Do not blur the layer containing the headline.

---

## Real 3D decision tree

Ask in order; stop at the first yes.

1. **Must the user orbit, configure or customise the object to decide?** (configurator, product viewer, world/map, car/room planner) → real 3D: Three.js / React Three Fiber for custom, Spline embed for approachable scenes. Fallback poster + mobile simplification mandatory.
2. **Is the object itself the brand and interaction the point?** (mascot, logo object, hero artefact users play with) → real 3D or AI image-to-3D (below), still with poster fallback.
3. **Is atmosphere the point, content on top?** → shader gradient / WebGL background (Unicorn Studio-style effects, Shader Gradient), hero only, pause off-screen.
4. **Is the motion fixed and known in advance?** → pre-rendered video or image sequence. Sharper, cheaper, better SEO/performance. (Evermark shipped this way: Webflow + GSAP + video/illustration, not a Three.js hero [OBS/LIVE].)
5. **Everything else** → fake 3D with 2D layers (§ above).

Tool map [OBS — Ayzz's recommended toolbox, not proof each shipped site uses them]: Spline (approachable 3D scenes), Three.js/R3F (custom WebGL), Unicorn Studio (WebGL effects), Shader Gradient (animated gradients), Rive (interactive 2D), Lottie (micro-animation icons). Figma prototyping handles roughly 70–80% of web animation; shaders/complex effects still need code [OBS].

### AI image-to-3D (Tripo and similar)

Ayzz evidence [OBS]: July 2026 reel, 3.5M views — design layout in Figma, convert a flat product image to a textured 3D model with Tripo AI (mesh cleanup, material/roughness adjustment, GLB-style export), import back as a live rotatable element. This qualifies "fake 3D first": by mid-2026 he also promotes AI-generated real 3D when it is fast. Treat as promoted workflow, not shipped-site evidence.

[REC] production rules for AI-generated models: inspect topology/UVs before shipping (AI meshes are heavy and messy — decimate, retopologise if > ~100k tris for web); re-light in scene, don't trust baked texture lighting; compress GLB (Draco/meshopt + KTX2 textures); verify brand accuracy (labels, proportions) — AI models invent details; poster fallback still required; check licence/commercial terms of the generator.

### World / configurator is the product vs decoration

- **Product**: user decisions happen inside the 3D (choose colour/material/size, place furniture, explore property). Budget for it properly: loading state with progress, touch orbit + pinch, keyboard-accessible alternative controls, price/CTA outside canvas, analytics on interactions, graceful WebGL-failure path to 2D gallery + options form.
- **Decoration**: 3D that only spins slowly behind a headline. Almost always replaceable by fake 3D or pre-render at 10% of the cost. If kept: it must not delay LCP, must pause off-screen, and must have a poster that looks finished on its own.
- Test: remove the 3D — if the page still converts and reads premium, it was decoration; price it accordingly.

### Fallback poster and mobile rules

- Poster: same composition, same light, rendered still (AVIF) shown before load, on WebGL failure, reduced motion, data saver, and low-end devices. Poster is the LCP element; canvas fades in over it.
- Mobile: lower geometry/texture resolution, DPR cap 1.5, disable mouse parallax, reduce particle counts, or swap to poster + fake-3D layers. Prove the same animation adapts on a phone — Ayzz demonstrates responsive animated proof explicitly [OBS].
- Never block content paint behind a 3D loader; headline/CTA readable before canvas ready.

---

## Z-layer system

Back to front [OBS/INF stack]:

| Layer | Content | Parallax | Blur | Saturation |
|---|---|---|---|---|
| 0 | Background colour / gradient / photo / shader | slowest (0.85×) | 0–6px if foreground pops | lowest |
| 1 | Giant word, outline type, illustration backdrop, grid | 0.9× | 0–2px | low |
| 2 | Main product / person / dashboard cut-out + shadow | 1× (reference) | sharp | full |
| 3 | Foreground pills, metric cards, stickers, tape, bubbles | 1.1–1.2× | sharp | highest |
| 4 | Nav + primary CTA | none | sharp | full |

Depth cues, in order of strength: overlap, scale difference, shadow softness/offset, blur falloff, saturation difference, parallax speed difference. Text behind subject is a depth move. One focal point per screen. Implement with explicit `z-index` tokens (`--z-bg:0; --z-type:10; --z-subject:20; --z-fore:30; --z-nav:50; --z-grain:60; --z-modal:100`) and `isolation: isolate` per section so blends don't leak.

### Parallax speed table [REC]

| Layer | Scroll factor | yPercent over section | Mouse offset | Notes |
|---|---|---|---|---|
| Background photo/gradient | 0.85× | −8 → 8 | ±4px | image height 120% to avoid gaps |
| Giant word / backdrop | 0.9× | −6 → 6 | ±6px | outline type tolerates more |
| Subject (product/dashboard) | 1× | 0 | ±10px | reference layer |
| Foreground pills/cards | 1.1–1.2× | 10 → −10 | ±16–20px | max 3 speeds per section |
| Nav / CTA | 1× fixed | 0 | magnetic only | never parallax the CTA |

Three speeds maximum per section or it turns to soup. Scrub with GSAP ScrollTrigger or CSS scroll-driven animations; lerp mouse values; kill all parallax under `prefers-reduced-motion`.

## Lighting direction rules

1. One light per site: top-left (default), top-right, or centre-behind-product (halo/radial field). Write it in the design tokens comment.
2. Shadows fall opposite the light, consistently: card shadows, product ellipse offset, image crops, gradient bright stop, glass inset highlight, chrome light band — all agree.
3. Dark scenes: one coloured rim/glow source (green energy, teal watch [OBS]), not rainbow ambient everywhere. Reel presentation lighting is not site lighting — don't confuse the two [OBS caution].
4. Photos: pick crops shot from the same light side; flip horizontally if needed (watch text/logos). Mixed light directions across a page is a fast generated look.
5. Highlights: small, bright, on the light side; large soft highlight = matte, small sharp highlight = glossy. Material read comes from highlight size more than colour.

## Performance budgets [REC, Ayzz stance labelled]

Ayzz stance [OBS]: developers aim Lighthouse performance >80; ~70 acceptable; big companies prioritise media/animation over raw score; perceived speed matters more than the score. Two26 page weight was criticised (~10.7MB page, 6.5MB images [LIVE/teardown]) — copy the look, not the weight.

| Budget | Target |
|---|---|
| Hero image / poster | ≤ ~300KB AVIF/WebP, responsive srcset, width+height set |
| Total initial page | ≤ ~2.5MB |
| Video loop | ≤ ~3MB, poster, muted, playsinline, pause off-screen |
| Fonts | subset, ≤ ~150KB total (see design-system.md) |
| Texture tiles (grain/paper) | ≤ 20KB each, ≤ 256px tile |
| 3D model (GLB) | ≤ 2–4MB compressed; textures KTX2, ≤ 1024px hero / 512px secondary |
| Canvas DPR | cap 1.5 mobile / 2 desktop |
| Frame rate | 60fps target, never sustained < 30fps on mid-range Android |
| Simultaneous blurred/glass surfaces | ≤ 4 in viewport |
| Animation | transform + opacity only; will-change sparingly, removed after |

Pause off-screen canvas/video/loops (IntersectionObserver). Lazy-load below fold; preload hero only. Load only animation plugins actually called (Two26 loads CustomEase/CustomBounce/MotionPath unused [LIVE] — don't repeat). Test mid-range Android, slow network, mobile Safari address-bar resize, keyboard only, reduced motion. Battery: continuous WebGL + grain + aurora together will heat phones — pick one always-on effect per viewport.

## Accessibility over texture

- Contrast is measured against the actual textured background, worst-case pixel region behind text: body ≥ 4.5:1, large display ≥ 3:1 (WCAG AA). Grain, halftone, aurora and glass all move the effective background — add scrim (dark/light overlay 40–70%) behind text blocks on busy material.
- Never place body text directly on: heavy grain, halftone dots, chrome/gold gradient, animated aurora without scrim, or glass over busy photo without solid fallback.
- Reduced motion: disable parallax, marquee, magnetic follow, footer stretch, deck flight (fade instead), aurora drift, grain animation, tilt. (Two26 only skips loader [LIVE] — do better.)
- Texture must not be the only carrier of meaning: status, category and state also get label/icon/shape, not just colour/texture change.
- Focus visible over every material: 2–3px outline with offset, colour chosen against both light and dark sections; never `outline: none` for aesthetics.
- Alt text describes the subject, not the texture ("orange sneaker side profile", not "grainy gradient hero").

## Quick material picker by topic [REC]

| Topic | Primary material | Accent | Depth |
|---|---|---|---|
| Studio/agency | warm paper + hand stroke | tape, stickers | layered 2.5D, deck |
| Skincare/beauty | clouds/bubbles, pastel aurora | glass chips | product theatre |
| SaaS/dashboard | dark field, gradient glow | glass metric cards | dashboard tilt |
| Logistics/industrial | pixel grid, isometric | blueprint lines | isometric scene/video |
| Luxury real estate | photography, matte stone | gold hairline | slow parallax |
| Food/restaurant | wood/table, steam photo | halftone menu accents | circular arrangement |
| Fashion | editorial photo, grain | chrome type moment | cut-out + giant word |
| Finance/trading | dark grid, candlestick motif | neon glow sparingly | layered cards |
| Music/film | heavy grain, duotone | halftone | poster layers |
| Kids/education | flat colour, illustration | stickers, tape | playful parallax |

## Blend-mode field guide [REC]

| Mode | Use for | Watch out |
|---|---|---|
| overlay | grain over mid-tones, texture unification | blows out highlights/shadows at high opacity |
| soft-light | gentle grain, paper feel over colour | too subtle on very dark fields |
| multiply | halftone dots, duotone dark layer, shadows on paper | only darkens; invisible on black |
| screen | glow duplicates, duotone light layer, light leaks | only lightens; washes dark text if stacked above |
| color-burn | cover/label wrap illusion, deepening product colour | clips to black fast; test per colourway |
| difference | cursor/invert effects over mixed sections | unpredictable brand colour; accessibility risk |
| luminosity | texture that must not shift hue | can flatten saturated brand fields |

Blend modes need `isolation: isolate` on the section and a known backdrop; blending against the whole page creates bugs when sections reorder. Test every blend over both light and dark section variants.

## Asset production checklist

1. Cut-outs: clean alpha edge at 200% zoom, no halo fringe; export AVIF + PNG fallback, 2× display size, sRGB.
2. Shadows baked or CSS? CSS if object moves/lifts; baked only for static pre-rendered scenes.
3. Loops: seamless first/last frame, muted, poster frame identical composition, ≤ ~3MB, `playsinline`.
4. Sequences: numbered frames, preload first + last, scrub via canvas or img swap; total weight budgeted like video.
5. 3D models: decimated, Draco/meshopt compressed, KTX2 textures, poster render from same camera/light.
6. Textures: tileable, ≤256px, ≤20KB; check tiling seams at full screen before shipping.
7. Every asset: width/height or aspect-ratio set, lazy below fold, alt text or aria-hidden decided.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
