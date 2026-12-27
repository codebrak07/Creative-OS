# Ayzz — motion system, measured values

Detail file for `ayzz-complete-archive.md`. Open when you need exact Two26 timings, easing palette, or reduced-motion gaps. Labels OBS/LIVE/INF/REC/SELF are defined in the main archive and must not be stripped when reusing a claim. Evidence checked 23 December 2026; captions paraphrased, none reproduced verbatim. Original § numbers kept throughout. Map: §1.3–1.5,§3 `ayzz-evidence-counts.md`; §20 `ayzz-coverage-method.md`; §4.3,§10 `ayzz-components.md`; §5.2–5.13 `ayzz-section-variants.md`; §6 `ayzz-motion-measured.md`; §7–8 `ayzz-texture-depth.md`; §9 `ayzz-colour-type.md`; §11–12 `ayzz-process-tools.md`; §13,§17–18 `ayzz-business-blueprint.md`; §14–16 `ayzz-projects-chronology.md`.

## 6. Motion system

Generic copy-ready recipes live in `motion-recipes.md`. This section is
the Ayzz-specific evidence: what he uses, measured values where they
exist, tutorial durations where they do not, and the easing philosophy
that ties them together. Never present a Two26-measured value as a
universal ZzStudio constant, and never present an INF generalisation as
measured.

### 6.1 Stack behind the motion

- OBS: Stated production recipe: design plus motion prototype in Figma
  (sometimes After Effects), build most sites in Webflow (he puts it at
  almost 90% of agency sites), layer GSAP for scroll animations and
  transitions, Lenis for smooth scrolling, Barba.js for page
  transitions. Real 3D only when it makes sense for the brand. A
  February 2026 build-process explainer (11,612 likes, 256,374 views)
  states this stack directly.
- OBS: Platform-choice rule: Framer for landing pages where the client
  wants full control; Webflow for many animations/functionality plus
  client control; Shopify for e-commerce; custom React/Node for complex
  animation/interaction plus content control. A platform-choice post
  (August 2026) teaches the same rule.
- LIVE: Two26 confirms the stack: Webflow site; GSAP 3.15.0 with
  SplitText, ScrollTrigger, DrawSVG, MotionPath, CustomEase, and
  CustomBounce registered (teardown notes CustomEase, CustomBounce, and
  MotionPath are loaded but not actually used; eases are stock GSAP);
  Lenis 1.1.20; about 24 per-section scripts.
- OBS: Recommended motion-asset toolbox: Spline (3D), Rive (2D
  interactive), Shader Gradient (animated gradients), LottieFiles
  (animated icons), Icons8/Iconscout (animated illustrations/icons);
  later lists add Unicorn Studio (WebGL), Origami Studio (prototyping),
  Phase (2D), Webflow interaction libraries, and GSAP component
  libraries. Treat these as recommended toolbox, not proof each shipped
  site uses them. Mention counts are in §12.

### 6.2 Smooth scroll

- LIVE: Two26 Lenis duration 1.7s, 1.1s on touch, wheel multiplier 0.9.
  That is heavy, floaty smooth scroll: the page glides and settles,
  giving ScrollTrigger scrubs a cinematic lag.
- INF/REC: Recreation range Lenis duration 1.2–1.7, wheelMultiplier
  0.9–1.0, synced with the GSAP ticker and ScrollTrigger update. Test
  anchor links, modals, and FAQ expansion with Lenis stopped/started
  correctly. On touch keep it lighter or native; never hijack scroll so
  users feel they are fighting the page. Reduced motion disables Lenis
  entirely.

### 6.3 Text reveals

- LIVE: Two26 hero headline reveals line by line from a mask, from
  y 115%, 0.85s, back.out(1.4), 0.12s between lines; whole intro
  sequence at timeScale 0.75. Tilted pills pop from scale 0.4 and y+20
  in 0.55s back.out(2.5); orange ribbons draw with DrawSVG in 0.9s,
  thickening as they grow.
- OBS: Figma equivalent: duplicate frame, move text down and to opacity
  0, Smart Animate back. Footer letters are separate layers so each
  letter can stagger.
- INF: Split by lines for headlines (SplitText or manual line wrappers),
  by words for manifesto, by chars only for short footer/nav words.
  Mask wrapper overflow hidden; inner yPercent 115 to 0, duration
  0.7–0.95s, ease back.out(1.2–1.7) for playful brands or expo.out /
  power3.out for corporate. Stagger 0.08–0.14s per line. Body copy:
  fade plus y 16–24px, 0.5–0.7s, no bounce.
- REC: Final state must exist in CSS/no-JS so text is visible if JS
  fails; animate from hidden only after JS confirms it can finish.
  SplitText headlines must keep an intact accessible name; never split
  body copy into chars.

### 6.4 Scroll reveals, scrub, and pinned-feeling sections

- OBS: On-scroll mask-reveal tutorial: background image/video, overlay
  rectangle in background colour, SVG/logo shape subtracted as mask; on
  scroll the mask scales up until the full image shows through, info
  text fades/rises in; Figma prototype Smart Animate 1600ms custom
  bezier (October 2025, 17,866 likes, 392,696 views).
- LIVE: Two26 services line DrawSVG path scrubbed with scrub 1.2,
  starting when the section reaches 70% of viewport; illustration grows
  from zero width back.out(3.5), description pill pops at −5°.
- OBS: No strong evidence of long pinned horizontal-scroll galleries as
  a house pattern. Horizontal movement appears as marquees, card decks,
  category reveals, and product-variant slides.
- INF/REC: If adding pinned horizontal scroll, keep it to one section,
  provide progress and skip, disable pinning on mobile. Section reveals:
  trigger at top 75–85%, once (no replay on scroll up unless scrubbed),
  y 32–64px plus opacity, stagger children 0.06–0.1s, duration
  0.7–1.0s. Scrub only lines, masks, image scale, and footer stretch —
  things that should feel tied to the hand.

### 6.5 Image reveals: clip, mask, scale

- OBS signature moves: brush-stroke mask reveals second photo (Two26
  cards, 0.95s); logo/SVG mask scales to reveal full image (plant-shop
  tutorial); coffee bean/product split by masking two halves; circular
  wooden-table mask for food plates; sequential category circular
  masks. Mask mentions: 16 inspected, 7 of them in 2025 product-theatre
  era.
- INF: Clip-path inset reveal or circle/brush SVG mask, 0.9–1.2s
  expo.out. Inner image scale 1.25 to 1.0 during reveal for depth;
  hover scale 1.05–1.1. Parallax inside card: image yPercent −10 to 10
  scrubbed, image height 120% to avoid gaps.
- LIVE/REC: Evermark live assets include AVIF images and MP4 hero
  loops. Two26 page weight was criticised in teardown coverage (about
  10.7MB page, 6.5MB images). Copy the look, not the weight: preload
  hero image, lazy-load below fold, AVIF/WebP with width/height to
  prevent layout shift.

### 6.6 Parallax and layered depth in motion

- OBS: Parallax is rarely named in captions (1 explicit mention) but
  layering is everywhere: foreground/background illustration split for
  footer, product over giant word, dashboard over landscape, floating
  bubbles over clouds, cards over photo. Scroll mentions are 106
  inspected, 88 in 2026; the vocabulary arrived after the technique.
- INF: Three speeds maximum per section — background 0.85x, mid 1x,
  foreground 1.1–1.2x via yPercent scrub. Floating elements bob gently
  ±8–16px, 2.5–4s sine yoyo, different phases. Mouse parallax only on
  hero object/pills, maximum ±10–20px, lerp 0.05–0.1, disabled on touch
  and reduced motion.

### 6.7 Hover, magnetic buttons, and cursor

- LIVE: Two26 Let's Talk button is magnetic: pill follows mouse for 35%
  of distance, label/arrow only 15%, orange circle swells tenfold to
  fill it, leave returns with elastic.out(1.1, 0.4). Headline orange
  shadow copy shifts 1–4px toward the pointer and snaps back
  elastically. Testimonial-deck cursor becomes an up/down arrow
  following with 0.15s quickTo, grows back.out(2), flips 180° in 0.25s
  between halves.
- OBS: Cursor-tracking is also a promoted resource (lightning
  cursor-follow Figma file); team photos reveal name/role on hover;
  project/category hovers reveal images. Hover mentions: 12 of 18 in
  2026.
- INF/REC: Magnetic radius about 1.5x button size; translate maximum
  12–20px; inner label moves less than pill for depth; fill circle
  scales from 0 to cover; focus state must match hover state for
  keyboard. Custom cursor only where it teaches interaction (deck,
  drag, view project); never hide the native cursor globally without a
  clear replacement, and restore it on touch. Never magnetic on touch.

### 6.8 Component motion timings measured on Two26 (LIVE/teardown)

| Component | Motion | Timing / ease |
|---|---|---|
| Hero headline lines | Mask rise y 115% to 0 | 0.85s, back.out(1.4), stagger 0.12s, sequence timeScale 0.75 |
| Hero pills | Pop from scale 0.4, y+20 | 0.55s, back.out(2.5) |
| Hero ribbons | DrawSVG draw + thicken | 0.9s |
| Services line | DrawSVG scrub from 70% viewport | scrub 1.2 |
| Service illustration/pill | Grow from 0 width; pill pop −5° | back.out(3.5) |
| Project card | Brush stroke draws, masks second photo | 0.95s |
| Magnetic CTA | Pill 35% follow, label 15%, fill x10, elastic return | elastic.out(1.1, 0.4) on leave |
| Testimonial deck advance | Top card flies yPercent −140, +9° tilt; new card straightens; flown card returns under deck | Fly 0.38s power2.inOut; straighten 0.35s power2.out; return 0.38s power2.out |
| Testimonial deck back | Previous card rises yPercent 120 to 0, +8° settle | Similar power2 family |
| Deck drag threshold | Swipe/drag to advance | 30px |
| Deck cursor | Follow, grow, flip between halves | quickTo 0.15s; grow 0.3s back.out(2); flip 0.25s; leave 0.2s |
| FAQ open | Question narrows to 50% (75% below 992px) + border; answer grows from bottom-right; avatar pops; text rises 20px | Question 0.45s power2.out; answer 0.5s back.out(1.6) delay 0.05s; avatar 0.15s back.out(2); text at 0.35s |
| FAQ close | Text drops 15px, avatar out, answer folds, question widens | Text 0.22s power2.in; fold 0.4s power2.inOut |
| Footer name | scaleY 0.15 to 0.15 + progress x 1.15 + velocity/1500 (cap +0.25, max 1.4); release at 90% settle to 1 | 0.1s tweens while scrubbing; settle 1.4s elastic.out(1.2, 0.35); reset 0.25s |
| Footer links hover | Letters jump to scale 1.14, random −7° to 7°, stagger 0.035s | 0.38s back.out(1.8); return 0.5s |
| Smooth scroll | Lenis | duration 1.7s, touch 1.1s, wheel x0.9 |

- INF generalisation: micro-interactions 0.25–0.45s power2; component
  transitions 0.45–0.7s back.out(1.4–2); hero/section reveals
  0.7–1.0s; mask/scrub reveals 0.9–1.6s; elastic only for
  release/settle moments (footer, magnetic return), never for reading
  content.

### 6.9 Figma-prototype timings (his tutorial language, OBS)

- Nike variant scroll: Smart Animate 1000ms.
- On-scroll mask reveal: 1600ms custom bezier.
- Footer typography reveal: 600–800ms custom bezier. Narrative and
  on-screen text differ slightly; the range is the honest value.
- Loader panels: hold about 1300ms, then staggered exit.
- Bento/category/product animations: design finished frame, duplicate,
  move elements out/fade/scale, Smart Animate between states.
- Smart Animate mentions: 39 inspected. Custom curves: 26 mentions, 7
  of them in 2025 when Smart Animate plus custom curves became a series
  identity (October 2025 showcase: 90,019 likes, 1,541,933 views).
  Figma Motion mentions: 17, all 2026, including a free Figma Motion
  masterclass offer in July 2026 built around keyframes/timeline plus
  an award-style homepage build.

INF translation to production: Figma durations are for demonstration. In
a real site, shorten repeated interactions (hover, FAQ, deck) and keep
long durations only for first-entry hero/mask moments. A 1.6s mask reveal
is delightful once; a 1.6s FAQ is friction.

### 6.10 Page transitions

- OBS: Barba.js named for page transitions in his stack explanation. No
  detailed transition choreography was evidenced in inspected posts.
  Barba mentions: 2 inspected.
- INF/REC: In his spirit: brand-colour panel wipe or stroke draw
  covering screen (0.45s power3.inOut), swap content, reveal with
  headline mask (0.6s). Total under about 1.1s, preserve scroll
  restoration expectations, move focus to main heading, announce page
  change. In Webflow/Next.js do not let transitions break back button,
  anchors, or analytics pageviews.

### 6.11 Easing philosophy

- OBS/LIVE: Playful/client-brand work uses back.out and elastic.out
  everywhere; stock GSAP eases, no custom curve actually created on
  Two26 despite CustomEase being loaded. Figma work sells custom bezier
  curves as the craft.
- INF practical easing palette:
  - back.out(1.4) — headline/pill pop, friendly overshoot.
  - back.out(2–3.5) — small badges, illustrations, avatar, snappy pop.
  - elastic.out(1.1, 0.4) — magnetic/footer release only.
  - power2.out / power2.inOut — cards, FAQ, deck, controlled.
  - expo.out / power3.out — corporate reveals, image clips.
  - power3.inOut — panel wipes, page transitions.
  - Linear — marquee and scrub; scroll provides the easing.
- REC: Avoid bounce on body text, form fields, pricing, and anything
  users must read while it moves. Keep one easing family per site;
  mixing bounce, expo, and elastic randomly reads as template soup.

### 6.12 Reduced motion and motion safety

- LIVE: Two26 stumble per teardown: reduced motion only skips the
  loader; smooth scroll, bounces, stretchy footer, and flying deck
  still animate; deck lacks keyboard control; FAQ bounce delays
  answers.
- REC: Do better in recreation. prefers-reduced-motion disables Lenis,
  marquee loop, parallax, magnetic follow, footer stretch, and deck
  flight (fade instead); all interactive decks/accordions
  keyboard-operable; pause off-screen animations; cap simultaneous
  moving layers for frame rate. Accessibility mentions in his content:
  14 inspected. SEO mentions: 4. Include both as good practice; never
  claim they are central to his taught method.

---

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party @ayzz.thedesigner post/reel analysis (labelled OBS/LIVE/INF/REC/SELF in source).
