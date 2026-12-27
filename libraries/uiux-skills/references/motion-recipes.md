# Motion Recipes

Choose named recipes here, then open the detail file before building. Each full recipe gives purpose, trigger, duration, easing, stagger/delay, GSAP sketch, CSS-only alternative where one honestly exists, Figma equivalent, mobile/reduced-motion variants, performance note, and when not to use it.

Labels: **[MEASURED — Two26]** exact values from a third-party teardown of the live Two26 Studio site — that site's values, not proof every site by the studio uses them; copy for that exact feel, tune otherwise. **[OBSERVED — Ayzz/Figma]** behaviour/durations in Ayzz tutorial/prototype work (Smart Animate, custom beziers, typically 600–1600ms); demonstration pacing is usually slower than production — recipes say when to shorten. **[RECOMMENDED]** starting spec synthesised for this skill; tune per brand, type size and distance, and never present it as measured. Code in detail files is `// sketch:` — plausible assuming GSAP + ScrollTrigger registered, not drop-in; adapt selectors, guard missing elements, clean up listeners.

Universal rules:

- Animate `transform` and `opacity`. Avoid continuous `filter`, blur, `box-shadow`, `width`/`height`/`top`/`left` (noted exceptions: accordion height, FAQ width).
- Final states in CSS, so no-JS/failed JS still shows content. Animate *from* hidden only after JS confirms it can finish (`gsap.from` after DOM ready, or add a `js-anim` class first).
- Never bounce body text, prices, form fields, legal copy, or anything read while moving.
- One easing family per site. Playful: back/elastic. Luxury, finance, health, corporate: power/expo. Mixing section-to-section reads as indecision.
- Design backwards [OBSERVED]: finish the static frame, duplicate it, move elements to "before" states (off-frame, opacity 0, smaller, rotated), let Smart Animate/GSAP interpolate.

## Philosophy: Ayzz overshoot vs luxury restraint

**Ayzz overshoot [OBSERVED].** Bounce is the house ease in playful work: `back.out`/`elastic.out`, pop-ins, stretch-and-settle footer, cards landing slightly crooked, tilted pills. Overshoot is the brand voice. Keep it from clownish: overshoot scales with size (small badge `back.out(2.5–3.5)`, headline line `back.out(1.2–1.7)`, large panels none); elastic only for release/settle (magnetic return, footer), never entrances of reading content; rotation settles to a deliberate tilt (±2–8°) or zero; everything overshoots in one direction language.

**Luxury restraint [RECOMMENDED].** `expo.out`/`power3.out`/`power4.out`, 0.9–1.4s reveals, 16–32px distances, opacity doing most work, stagger subtle enough to read as one gesture. No bounce, no tilt at rest, no magnetic pull (or ≤6px), parallax half strength, marquee slow or absent — restraint is a longer tail with no visible effort, not less motion. A luxury site that bounces once breaks character; a playful site that only fades has none.

**Choosing:** brand spoken aloud — exclamation → overshoot, low voice → expo. Finance/health/legal default to restraint even if asked for "fun"; put fun in colour, type, illustration.

## Easing master table

Beziers approximate GSAP eases for CSS/Figma; `back`/`elastic`/`bounce` with parameters have no single exact bezier — the bezier shown approximates the common parameter noted.

| GSAP | Bezier approx. | Feel / use for | Avoid for |
|---|---|---|---|
| `none` | `linear` | Mechanical; marquee loops, scrubbed tweens, progress | Entrances/exits |
| `power1.out` | `cubic-bezier(.25,.46,.45,.94)` | Gentle; small fades, icon nudges | Hero (too weak) |
| `power2.out` | `cubic-bezier(.22,.61,.36,1)` | Controlled, friendly; cards, FAQ, deck, counters, accordions [MEASURED family] | Panel wipes |
| `power2.inOut` | `cubic-bezier(.45,0,.55,1)` | Symmetric glide; deck flight, FAQ close, slider | Off-screen entrances |
| `power3.out` | `cubic-bezier(.16,1,.3,1)` | Smooth, premium; section reveals, image clips, corporate headlines | Playful pops |
| `power3.inOut` | `cubic-bezier(.65,0,.35,1)` | Heavy curtain; panel wipes, page transitions, menu | Micro-interactions |
| `power4.out` | `cubic-bezier(.16,1,.3,1)`, longer tail | Luxury hero, large image scale | Small UI (laggy) |
| `expo.out` | `cubic-bezier(.16,1,.3,1)` | Fast start, silk tail; luxury/corporate reveals, clips | Overshoot |
| `expo.inOut` | `cubic-bezier(.87,0,.13,1)` | Dramatic curtain; preloader exit, transition cover | Repeated UI |
| `circ.out` | `cubic-bezier(0,.55,.45,1)` | Circular/radial masks | Text lines |
| `sine.inOut` | `cubic-bezier(.37,0,.63,1)` | Breathing; floating bob, gradient drift, skeleton pulse | Entrances |
| `back.out(1.4)` | `cubic-bezier(.34,1.4,.64,1)` | Friendly overshoot; headline lines, pills [MEASURED hero] | Body, prices, luxury |
| `back.out(2–2.5)` | `cubic-bezier(.34,1.8,.64,1)` | Snappy pop; badges, avatars, arrow pills [MEASURED 2.5] | Large panels |
| `back.out(3.5)` | `cubic-bezier(.34,2.2,.64,1)` | Cartoon pop; tiny illustrations from zero [MEASURED services] | Anything >120px |
| `back.in(1.4)` | `cubic-bezier(.36,0,.66,-.4)` | Anticipation pull-back exits | Entrances |
| `elastic.out(1.1,0.4)` | none — GSAP/keyframes | Spring release; magnetic return, footer settle [MEASURED] | Entrances, text, repeated UI |
| `elastic.out(1.2,0.35)` | none | Softer spring; giant footer settle [MEASURED] | Small buttons |
| `bounce.out` | keyframes only | Literal bounce; rare playful icon drop, 404 toy | Almost everything; prefer back |
| `steps(n)` | `steps(n)` | Sprite/logo frames, typewriter caret | Smooth UI |
| Custom bezier | authored per curve | Figma Smart Animate signature [OBSERVED] | Shipping untested curves |

Ease-out for entrances, ease-in for exits, inOut between on-screen states, linear only when scroll/loop supplies rhythm.

## Duration and stagger

| Token | Duration | Use |
|---|---|---|
| Instant | 0–80ms | Pressed states, caret, hover colour [RECOMMENDED] |
| Micro | 120–250ms | Cursor grow, avatar pop (150ms [MEASURED]), icon rotate, tooltip |
| Small UI | 250–450ms | Buttons, tab indicator, accordion, deck flight (380ms [MEASURED]), toast |
| Component | 450–700ms | FAQ open (450–500ms), pills (550ms) [MEASURED], modal, menu links |
| Section reveal | 700–1000ms | Headline lines (850ms [MEASURED]), cards, image clip (900–1200ms) |
| Hero sequence | 1200–2000ms total | Loader overlap + headline + pills + object, staggered [OBSERVED/RECOMMENDED] |
| Mask/scrub reveal | 900–1600ms | Figma mask 1600ms [OBSERVED] — shorten to 900–1200ms in production |
| Ambient loop | 2.5–40s | Bob 2.5–4s; marquee 20–40s/loop; gradient 8–20s [RECOMMENDED] |
| Page transition | ≤1100ms total | Cover ~450ms + reveal ~600ms [RECOMMENDED] |

Distance scales duration: 16px rise needs ~60% of a 64px rise's time. Feels slow → shorten distance before duration; long + fast reads violent.

Stagger: headline lines 0.08–0.14s [MEASURED 0.12; >4 lines 0.06–0.08]; cards 0.06–0.10s capped (first row/6, or `stagger:{amount:0.4}`); letters 0.02–0.04s [MEASURED footer 0.035], words 0.04–0.08s; panels 0.06–0.10s. Direction from reading origin (top-left in LTR), centre for symmetry (`stagger:{from:"center"}`), or trigger element (menu links from burger corner). Overlap: next starts at 40–60% of previous duration; full-duration queues feel like a slideshow. Random only for playful letter jumps [MEASURED footer tilt −7° to 7°]. Exits ~half entrance stagger, often reversed.

## Two26 measured timings [MEASURED — Two26]

Third-party teardown; stock GSAP eases, Lenis, per-section scripts. Full behaviour per recipe in detail files.

- Lenis 1.7s, touch 1.1s, wheel ×0.9. Hero lines y 115%→0, 0.85s `back.out(1.4)`, stagger 0.12s, timeScale 0.75. Pills scale 0.4/y+20, 0.55s `back.out(2.5)`. Ribbons stroke draw + thicken 0.9s.
- Services line scrubbed from 70% viewport, scrub 1.2; illustration grows from zero width, pill pops at −5°, `back.out(3.5)`.
- Magnetic CTA: pill follows 35% of pointer distance, label/arrow 15%, fill ×10; leave `elastic.out(1.1,0.4)`. Headline shadow copy shifts 1–4px toward pointer, elastic snap back.
- Deck advance: top card yPercent −140 at +9°, 0.38s `power2.inOut`; straighten 0.35s `power2.out`; return under deck 0.38s. Back: rise yPercent 120→0, settle +8°. Deck resting tilts −8.5° to +8.2°, top card straight. Cursor quickTo 0.15s, grow 0.3s `back.out(2)`, flip 180° between halves 0.25s, leave 0.2s. Indicators 34px active / 14px inactive.
- FAQ open: question narrows to 50% (75% under 992px) 0.45s `power2.out`; answer from bottom-right 0.5s `back.out(1.6)` delay 0.05s; avatar 0.15s `back.out(2)`; text rises 20px at 0.35s. Close: text drops 15px 0.22s `power2.in`, fold 0.4s `power2.inOut`.
- Footer name scaleY 0.15 stretches with progress + velocity (cap +0.25, max 1.4; 0.1s tweens while scrubbing), releases at 90%, settle 1.4s `elastic.out(1.2,0.35)`, reset 0.25s. Link letters scale 1.14, tilt −7° to 7°, 0.38s `back.out(1.8)`, stagger 0.035s, return 0.5s.

Figma [OBSERVED]: Smart Animate 600–1600ms; mask reveal 1600ms; product variant scroll 1000ms; footer type 600–800ms; loader panels hold ~1300ms. Generalisation [RECOMMENDED]: micro 0.25–0.45s power2; components 0.45–0.7s `back.out(1.4–2)`; hero/section 0.7–1.0s; mask/scrub 0.9–1.6s; elastic release/settle only.

## Motion budget and 60fps

- Per viewport at rest: **one** hero gesture, **one** ambient loop (marquee *or* bobbing pills *or* gradient), zero competing entrances — three moving things, the eye picks none. Per section: one reveal system, one scrubbed element (hover doesn't count until hovered). Per page: one pinned/horizontal section, one heavy preloader *or* transition system, one cursor behaviour, one marquee style repeated, not three speeds.
- ≤12 transformed elements animating at once desktop, ≤6 mobile; cap staggers with `amount`. Ambient pausable/off-screen-paused, never behind reading text at >10% visual weight. Every animation answers: what does the user understand/feel because this moved? "It looked empty" is a layout problem, not a motion brief.
- Loops/scrubs: `transform`/`opacity` only (composite without layout/paint). `clip-path`: one at a time, ≤1.2s, `inset()` over polygons, not repeatedly on huge elements. Never animate blur continuously (one-shot small blur-in acceptable) — pre-blur assets. `will-change` only on elements about to animate, removed after (`clearProps`/onComplete); blanket use wastes GPU memory. Canvas/WebGL DPR cap 1.5–2, pause off-screen (IntersectionObserver/ScrollTrigger `onToggle`). Pointer-follow via `quickTo`, rAF-throttled. Decode/size (×2 max) images before reveal, `loading="lazy"` below fold — janky reveals are usually image decode. Test mid-range Android; if scrub frame time spikes, cut layers before duration.

## Lenis + ScrollTrigger, reduced motion

```js
// sketch: Lenis on GSAP ticker so scrubs stay in sync
const lenis = new Lenis({ duration: 1.2, wheelMultiplier: 0.95 }); // Two26 measured 1.7 / 0.9
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);
```

`lenis.stop()` for modal/menu/lightbox, restart on close; anchors via `lenis.scrollTo(target,{offset})`; `ScrollTrigger.refresh()` after fonts/images and accordion/FAQ height changes; touch shorter (Two26 1.1s) or native if pinning fights mobile Safari resize; reduced motion = no Lenis.

```js
// sketch: one source of truth, checked by every recipe
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionOK = () => !reduced.matches;
if (motionOK()) { initLenis(); initReveals(); initMarquees(); }
else { gsap.set('[data-reveal]', { clearProps: 'all', opacity: 1 }); }
reduced.addEventListener?.('change', () => location.reload());
```

CSS companion: under `prefers-reduced-motion: reduce`, `animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; scroll-behavior:auto !important` on all elements/pseudo-elements. Reduced ≠ no feedback: keep instant states, focus rings, colour changes, ≤150ms opacity fades. Remove translation, scale, rotation, parallax, loops, autoplay, smooth scroll.

## Recipe index

Timing/easing headline per recipe; detail files hold code, CSS/Figma, mobile, reduced-motion, performance, not-when.

**Load, type, pointer (1–14)** — `motion-recipes-load-type-pointer.md`
1. Smooth scroll (Lenis): 1.7s measured / 1.2s recommended, touch 1.1s, wheel ×0.9–0.95. 2. Preloader counter: 0→100 in 0.9–1.4s `power2.inOut`, exit wipe 0.5s, hard cap 2s, session-gate repeats. 3. Preloader curtain: 4–6 brand panels, hold 300–600ms production, exit 0.7–0.9s `power3.inOut`, stagger 0.06–0.10s. 4. Logo draw: stroke 0.8–1.2s `power2.inOut`, fill 0.3s, exit 0.45s. 5. Headline line-mask: yPercent 115→0, 0.85s `back.out(1.4)` stagger 0.12s [MEASURED]; luxury 0.9–1.2s expo/power3. 6. Character split: 0.6–0.8s `back.out(1.7)`, stagger 0.025–0.04s, ≤40 chars, preserve aria-label. 7. Word stagger: opacity 0.12→1 or y12, 0.5s `power2.out`, stagger 0.04–0.08s, scrub variant. 8. Badge/pill pop: scale 0.4/y+20, 0.55s `back.out(2.5)` [MEASURED], resting tilt −5° to 5°. 9. Scramble: 0.5–0.9s, glyphs cycle 30–50ms, resolve left→right, labels only. 10. Text marquee: linear 20–40s/loop, duplicated track xPercent −50, pause off-screen/hover. 11. Logo marquee: 30–50s/loop, grayscale→colour hover 0.3s, ≥5 logos. 12. Magnetic button: follow 35% (label 15%) capped 12–20px, quickTo 0.3–0.4s, elastic release [MEASURED]. 13. Custom cursor: follow quickTo 0.15s, grow 0.3s `back.out(2)`, labelled disc 8→64px [MEASURED deck]. 14. Hover image list: preview scale 0.85/rotate −3°→1/0, 0.45s `power3.out`, follow lerp 0.1, inline thumbs on mobile.

**Scroll and components (15–25)** — `motion-recipes-scroll-components.md`
15. Image clip/scale: `inset(100% 0 0 0)`→0, 0.9–1.2s `expo.out`, inner scale 1.25→1; hover second-image wipe 0.7–0.95s. 16. Section reveal: y32–64 + opacity, 0.7–1.0s `power3.out`, stagger 0.06–0.10s capped, once. 17. Accordion: height 0.35–0.5s `power2.inOut` (or CSS `0fr→1fr`), icon rotate 0.3s. 18. Chat-bubble FAQ: measured Two26 timings above. 19. Tabs: indicator 0.4s `power3.inOut`, panel fade/y12 0.35s. 20. Slider: slide 0.55–0.75s `power3.inOut`, drag snap 0.45s, scroll-snap on mobile. 21. Testimonial deck: measured Two26 flight/tilts/indicators above, ≤6 cards. 22. Pinned section: pin 100–200% vh/step, scrub 0.5–1, one per page. 23. Horizontal scroll: scrub 0.6–1 ease none, pin = horizontal distance, native snap on mobile. 24. Parallax: max 3 speeds (0.85×/1×/1.1–1.2×), bob ±8–16px 2.5–4s `sine.inOut`, mouse ±10–20px hero only. 25. Counters/chart: count 1.2–1.8s `power2.out` once, stagger 0.12s, suffix/prefix fade at end, chart draw scrubbed or 1.2s; tabular numbers, never animate invented claims.

**Transitions, surfaces, forms (26–36)** — `motion-recipes-transitions-surfaces.md`
26. Curtain transition: cover 0.45s + reveal 0.5s `power3.inOut`, total ≤1.1s, focus/analytics handled. 27. Fade/shared element: morph 0.5–0.7s `power3.inOut` or View Transitions; luxury fade 0.4/0.25s. 28. Elastic footer: measured Two26 stretch/settle above; mask variant 600–800ms [OBSERVED]. 29. Bento glow: spotlight lerp 0.12, glow fade 0.35s, CSS variables. 30. Tilt cards: ±6–10°, quickTo 0.4s, glare shifts opposite, inner layers translateZ 20–40px, leave 0.6s, ≤4 visible. 31. Scroll progress: scaleX scrub linear; back-to-top after 600px. 32. Theme toggle: circular clip 0.6–0.8s `power3.inOut` or colour crossfade 0.4s; respect stored/system first. 33. Section colour shift: scrub `top 70%→30%` or 0.8s class transition; midpoint contrast must pass. 34. Form focus: label y−18/scale 0.8 in 0.25s, underline draw 0.35s, CSS `:focus-within` preferred. 35. Error shake: x −8,8,−5,5,0 in 0.4s, once per submit, message + colour always. 36. Success: check draw 0.45s `power2.out`, spinner min 0.5s, `role="status"`.

**Overlays, product, drag (37–47)** — `motion-recipes-overlays-product-drag.md`
37. Menu overlay: clip in 0.55s `power3.inOut`, link masks stagger 0.06s, close 0.7× reversed, focus trapped. 38. Modal: backdrop 0.3s, panel y24/scale 0.97→rest 0.4s `power3.out`, bottom-sheet mobile. 39. Lightbox: shared-element grow 0.5s `power3.inOut`, neighbours preloaded. 40. Product hover/zoom/variant: hover scale 1.08/0.6s, second-image wipe 0.7–0.95s, variant recolour 0.6–0.9s [OBSERVED 1000ms demo → 0.6–0.8s]. 41. Sticky stacking cards: stick offset 12–24px/card, covered scale→0.94 scrubbed, ≤6 cards, height ≤85vh mobile. 42. SVG draw: scrub 1–1.2 from `top 70%` [MEASURED], hero ribbon 0.9s, nodes pop as line arrives. 43. Gradient/shader: blobs drift 8–20s `sine.inOut`, layered dark→light→white-core with baked blur, pointer lerp 0.03–0.05, DPR ≤1.5, static fallback. 44. 404: digits pop 0.7s `back.out(1.7)`, eyes follow lerp 0.1 and blink 3–5s, draggable digit elastic return 0.8s, clear way home first. 45. Toast: in 0.35s, hold 3.5–5s, out 0.25s, max 3, `role="status"`. 46. Skeleton: shimmer 1.2–1.6s, min display 300ms, geometry matches final layout. 47. Drag: 1:1 follow (gallery lerp 0.18), momentum/snap 0.45–0.6s, keyboard alternative mandatory.

## Choosing and combining

- **Load:** one preloader (2/3/4) → headline (5/6) → pills (8), smooth scroll (1) under everything.
- **Scroll story:** section reveal (16) default; image clip (15); SVG line (42) as brand device; parallax (24) sparingly; pin (22) *or* horizontal (23); stacking cards (41); colour shift (33); progress (31) on long pages; elastic footer (28) sign-off.
- **Pointer (desktop):** magnetic CTA (12); cursor labels (13) over deck (21)/drag (47)/list (14); bento glow (29); tilt (30); product hover (40).
- **Components:** accordion (17) or chat FAQ (18); tabs (19); slider (20) or deck (21); menu (37); modal (38); lightbox (39); toast (45); skeleton (46); forms (34–36); theme (32).
- **Ambient:** marquee (10/11) *or* gradient/shader (43) per viewport. **Navigation:** curtain (26) *or* shared element (27); 404 (44) is where play is free.

## Pre-ship checklist

- [ ] One easing family; overshoot only where brand allows; elastic release/settle only. Durations from scale; measured values labelled, not universalised.
- [ ] Budget: one hero gesture, one ambient loop/viewport, one pin-or-horizontal/page. Transform/opacity in loops/scrubs; clip/filter exceptions one at a time.
- [ ] Lenis on GSAP ticker, stopped for overlays, anchors via scrollTo. Reduced motion: no Lenis/loops/parallax/magnetic/deck flight/footer stretch; content visible.
- [ ] Mobile: no magnetic/cursor/hover-dependence; names/prices/CTAs visible without hover; 44px targets. No-JS: final states visible, preloaders can't trap content.
- [ ] Keyboard operable with visible/restored focus: deck, slider, tabs, accordion, menu, modal, lightbox, drag. Off-screen loops paused, DPR capped, mid-range Android checked.

## Detail Files

- `references/motion-recipes-load-type-pointer.md` — full recipes 1–14 (smooth scroll, preloaders, type reveals, pills, scramble, marquees, magnetic, cursor, hover list) open with `muse.read` before building any of them.
- `references/motion-recipes-scroll-components.md` — full recipes 15–25 (image clip, section reveal, accordion, chat FAQ, tabs, slider, deck, pin, horizontal, parallax, counters); open with `muse.read` before building any of them.
- `references/motion-recipes-transitions-surfaces.md` — full recipes 26–36 (page transitions, elastic footer, bento glow, tilt, progress, theme, colour shift, form micro-interactions); open with `muse.read` before building any of them.
- `references/motion-recipes-overlays-product-drag.md` — full recipes 37–47 (menu, modal, lightbox, product, stacking cards, SVG draw, gradient/shader, 404, toast, skeleton, drag); open with `muse.read` before building any of them.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
