# Overlay, product and drag recipes (37–47)

Recipes 37–47: menu overlay, modal, lightbox, product hover/zoom/variant, sticky stacking cards, SVG draw, gradient/shader background, 404, toast, skeleton and drag. Open before building any of these; universal rules, easing and durations are in [motion-recipes.md](motion-recipes.md). Labels: [MEASURED — Two26] exact teardown values, [OBSERVED — Ayzz/Figma] demo pacing (usually shorten), [RECOMMENDED] tunable starting spec. Code is `// sketch:` — adapt selectors, guard missing elements, clean up listeners.

### 37. Menu overlay (full-screen nav)

- **Purpose:** navigation as brand moment: giant links, staggered masks. **Trigger:** burger/menu button; close button, Esc, link click.
- **Timing [RECOMMENDED]:** overlay clip/panel in 0.55s `power3.inOut`; links line-mask stagger 0.06s, 0.6s `power3.out` (playful `back.out(1.4)`); contact/CTA block delay 0.25s fade; close reverses at 0.7× duration, stagger reversed.
- **GSAP sketch:**
```js
// sketch: overlay + link mask stagger; stop Lenis while open
gsap.timeline({ onStart: () => lenis.stop() })
  .to(overlay, { clipPath: 'inset(0 0 0% 0)', duration: 0.55, ease: 'power3.inOut' })
  .from('.menu-link .line', { yPercent: 115, duration: 0.6,
    ease: 'power3.out', stagger: 0.06 }, '-=0.2');
```
- **CSS-only:** clip-path/transform transition + transition-delay per link — feasible.
- **Figma:** overlay frame, links masked, Smart Animate [OBSERVED mobile-menu pattern: giant links, CTA at bottom].
- **Mobile:** this *is* the mobile pattern; links ≥44px targets, close labelled. **Reduced motion:** overlay fades/instant, links static.
- **Performance:** trap focus, return focus on close, lock scroll. **Not when:** nav is deep/multi-level (use structured drawer), or desktop mega-menu serves better.

### 38. Modal / dialog

- **Purpose:** focused task or detail without losing page context. **Trigger:** button click; close via button, Esc, backdrop.
- **Timing [RECOMMENDED]:** backdrop fade 0.3s; panel y 24px + scale 0.97 → rest 0.4s `power3.out` (playful `back.out(1.4)` 0.45s); close 0.25s `power2.in`. Stagger panel children 0.05s delay 0.1s for rich modals.
- **GSAP sketch:**
```js
// sketch: backdrop + panel, focus trap handled separately
gsap.timeline()
  .to(backdrop, { autoAlpha: 1, duration: 0.3 }, 0)
  .fromTo(panel, { y: 24, scale: 0.97, opacity: 0 },
    { y: 0, scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' }, 0.05);
```
- **CSS-only:** `<dialog>` + `@starting-style` transitions where supported; class-toggle transitions otherwise.
- **Figma:** overlay frame, Smart Animate dissolve + move.
- **Mobile:** bottom-sheet variant: slide up 0.4s, drag-to-dismiss optional. **Reduced motion:** fade only/instant.
- **Performance:** stop Lenis, lock scroll, trap + restore focus. **Not when:** content is a full page (navigate), or modal stacks on modal.

### 39. Gallery lightbox

- **Purpose:** image inspection with continuity from thumbnail. **Trigger:** thumbnail click; arrows/swipe/keyboard; Esc/backdrop close.
- **Timing [RECOMMENDED]:** shared-element grow from thumbnail 0.5s `power3.inOut`; backdrop fade 0.3s; next/prev crossfade + x 24px 0.35s; caption fade delay 0.15s; close reverses grow.
- **GSAP sketch:**
```js
// sketch: FLIP grow from thumbnail rect to centred rect
const r = thumb.getBoundingClientRect();
gsap.fromTo(lightImg, { x: r.left, y: r.top, width: r.width, height: r.height },
  { x: cx, y: cy, width: w, height: h, duration: 0.5, ease: 'power3.inOut' });
```
- **CSS-only:** View Transitions shared element, or simple fade/scale lightbox.
- **Figma:** Smart Animate thumbnail → full frame (matching layer names).
- **Mobile:** full-screen, swipe, pinch-zoom native where possible. **Reduced motion:** fade/instant.
- **Performance:** load full-res after grow starts; preload neighbours. **Not when:** images need comparison side-by-side, or gallery is a product configurator (use recipe 40 below).

### 40. Product hover / zoom / variant change

- **Purpose:** product theatre: hover reveals detail, variant switch recolours the world. **Trigger:** hover (zoom/second image), swatch click (variant).
- **Timing [RECOMMENDED / OBSERVED]:** hover image scale 1→1.08 0.6s `power3.out` with pan following pointer; second-image wipe 0.7–0.95s; variant: background colour 0.6–0.9s, product crossfade + scale 0.96→1 + rotate −2°→0°, shadow scales inversely; Figma product scroll demo 1000ms [OBSERVED] — production 0.6–0.8s. Stagger/delay: product settles 0.1s after background begins changing.
- **GSAP sketch:**
```js
// sketch: variant swap — world recolours, product settles
gsap.timeline()
  .to(stage, { backgroundColor: variant.bg, duration: 0.75, ease: 'power2.inOut' }, 0)
  .fromTo(productImg, { opacity: 0, scale: 0.96, rotate: -2 },
    { opacity: 1, scale: 1, rotate: 0, duration: 0.65, ease: 'power3.out' }, 0.1);
```
- **CSS-only:** hover scale/opacity transitions and background transition — feasible; pointer-pan zoom needs JS variables.
- **Figma:** variant frames, Smart Animate [OBSERVED product-hero pattern].
- **Mobile:** tap swatch same variant motion; zoom via tap-to-lightbox, not hover. **Reduced motion:** instant swap, colour change only.
- **Performance:** preload variant images; check headline/CTA contrast in every variant state. **Not when:** colour accuracy is the purchase decision (fashion shades) — keep product image itself unfiltered/unstretched.

### 41. Sticky stacking cards

- **Purpose:** cards stack like a deck as you scroll; each new card covers the last. **Trigger:** scroll, sticky positioning.
- **Timing [RECOMMENDED]:** each card sticks at offset top (stagger 12–24px per card so edges peek); covered card scales 1→0.94 + dims, scrubbed; new card y rise natural scroll. Ease none (scroll-driven).
- **GSAP sketch:**
```js
// sketch: CSS sticky does stacking; GSAP scrubs covered-card scale
cards.forEach((card, i) => { if (!i) return;
  gsap.to(cards[i-1], { scale: 0.94, filter: 'brightness(0.85)', ease: 'none',
    scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top+=80', scrub: true } }); });
```
- **CSS-only:** sticky stacking alone (no scale/dim) is fully CSS and often enough.
- **Figma:** sequential scroll frames with cards offset.
- **Mobile:** works well; card height ≤85vh so next card peeks. **Reduced motion:** plain stacked sections, no scale.
- **Performance:** sticky is compositor-friendly; avoid animating filter if cards are large — scale only. **Not when:** cards contain interactive elements that get covered while focused, or count >6.

### 42. Scroll-triggered SVG draw

- **Purpose:** a line that is the brand device — route, workflow, elevation, signature — draws as you scroll. **Trigger:** scrub from `top 70%` [MEASURED Two26 services line: scrub 1.2] or timed on enter.
- **Timing [MEASURED / RECOMMENDED]:** scrub 1–1.2 smoothing; hero ribbon timed draw 0.9s thickening as it grows [MEASURED]; stroke round caps, consistent 2–6px width so it reads as one pen; nodes/pills pop `back.out(2–3.5)` as line reaches them. Stagger/delay: node/pill pops fire as the line reaches them (position-based stagger).
- **GSAP sketch:**
```js
// sketch: dashoffset scrub (DrawSVG plugin equivalent behaviour)
const path = document.querySelector('.route-path');
const L = path.getTotalLength();
gsap.fromTo(path, { strokeDasharray: L, strokeDashoffset: L },
  { strokeDashoffset: 0, ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top 70%', end: 'bottom 60%', scrub: 1.2 } });
```
- **CSS-only:** scroll-driven animation of stroke-dashoffset where supported; timed keyframes on class toggle otherwise.
- **Figma:** trim-path keyframes (Figma Motion) or masked reveal.
- **Mobile:** simplify path; ensure line doesn't cross text. **Reduced motion:** full line drawn statically.
- **Performance:** one path per section; `vector-effect` care on resize. **Not when:** path is decorative squiggle with no meaning, or line would imply a sequence that doesn't exist.

### 43. Gradient / shader background motion

- **Purpose:** living atmosphere behind hero/CTA — light-source gradient drift or shader flow. **Trigger:** ambient loop; optional pointer influence.
- **Timing [RECOMMENDED]:** gradient blobs drift 8–20s `sine.inOut` yoyo, translate ±5–10%, scale 1–1.15; shader time uniform slow (full cycle ≥10s); pointer influence lerp 0.03–0.05, subtle. Layered light-source construction: dark base → lighter shape → white core, heavy blur baked/pre-rendered [OBSERVED gradient method]. Stagger/delay: blobs offset by phase/duration so drift never synchronises.
- **GSAP sketch:**
```js
// sketch: drifting blurred blobs (pre-blurred assets, transform only)
gsap.to('.blob-a', { xPercent: 8, yPercent: -6, scale: 1.12,
  duration: 12, ease: 'sine.inOut', yoyo: true, repeat: -1 });
```
- **CSS-only:** keyframed transform on blurred gradient divs — preferred over canvas for most sites.
- **Figma:** gradient layers offset between frames, Smart Animate slow dissolve to sell direction.
- **Mobile:** static gradient or one blob; shader off on low-end. **Reduced motion:** static gradient.
- **Performance:** never animate blur radius; cap shader DPR 1.5, pause off-screen, provide static fallback image. Contrast-check text over every phase. **Not when:** text sits directly on moving colour without overlay, or brand is print-like/editorial.

### 44. 404 interaction

- **Purpose:** error page as brand toy — draggable digits, cursor-following eyes, physics letters — with a clear way home. **Trigger:** pointer move/drag; load entrance.
- **Timing [RECOMMENDED]:** digits line-mask/pop entrance 0.7s `back.out(1.7)` stagger 0.08s; eyes follow pointer lerp 0.1, blink every 3–5s (scaleY 0.1, 0.12s); draggable digit springs back `elastic.out(1, 0.4)` 0.8s on release.
- **GSAP sketch:**
```js
// sketch: pupils follow pointer within eye bounds
window.addEventListener('pointermove', e => {
  const dx = gsap.utils.clamp(-6, 6, (e.clientX / innerWidth - 0.5) * 16);
  gsap.to('.pupil', { x: dx, duration: 0.4, ease: 'power3.out' }); });
```
- **CSS-only:** entrance pop keyframes; eye-follow needs JS.
- **Figma:** static composition + annotation; prototype hover state.
- **Mobile:** entrance only; tap digit for bounce. **Reduced motion:** static digits, clear links.
- **Performance:** trivial; keep page weight tiny (it's an error page). **Not when:** 404 traffic is mostly from broken critical flows — clarity first, toy second; always include search/home/primary links.

### 45. Toast / notification

- **Purpose:** transient confirmation without interrupting flow. **Trigger:** action completion (saved, copied, added).
- **Timing [RECOMMENDED]:** slide/fade in y 16px 0.35s `power3.out` (playful `back.out(1.6)`); hold 3.5–5s; exit y 8px fade 0.25s `power2.in`; stacked toasts stagger 0.06s, layout shift animated or accepted.
- **GSAP sketch:**
```js
// sketch: in, hold, out — pause timer on hover
gsap.timeline()
  .from(toast, { y: 16, opacity: 0, duration: 0.35, ease: 'power3.out' })
  .to(toast, { y: 8, opacity: 0, duration: 0.25, ease: 'power2.in', delay: 4 });
```
- **CSS-only:** keyframe animation with forwards fill + JS removal timer — feasible.
- **Figma:** component in/out variants, Smart Animate.
- **Mobile:** bottom, full-width minus margins, above thumb zone conflicts. **Reduced motion:** fade only; longer hold.
- **Performance:** `role="status"`, don't steal focus; max 3 stacked. **Not when:** message requires action/decision (use modal/banner), or errors needing correction.

### 46. Skeleton loading

- **Purpose:** perceived performance while content loads; layout-shaped placeholder. **Trigger:** data fetch / route load.
- **Timing [RECOMMENDED]:** shimmer sweep 1.2–1.6s linear loop, or pulse opacity 0.5↔1 1.4s `sine.inOut`; minimum display 300ms to avoid flash; content swap fade 0.3s. Skeleton geometry must match final layout. Stagger/delay: shimmer continuous; content swap delayed to 300ms minimum display.
- **GSAP sketch:**
```js
// sketch: CSS preferred; GSAP only to sequence content swap
gsap.to(content, { opacity: 1, duration: 0.3, ease: 'power2.out',
  onStart: () => skeleton.remove() });
```
- **CSS-only:** gradient shimmer keyframes — the standard, preferred implementation.
- **Figma:** skeleton frame → content frame, Smart Animate dissolve.
- **Mobile:** same; prioritise above-fold skeleton accuracy. **Reduced motion:** static placeholder blocks, no shimmer.
- **Performance:** shimmer via transform on overlay, not background-position on many elements. **Not when:** load is <300ms (show nothing), or content is static marketing copy that should be server-rendered.

### 47. Drag interaction (gallery / before-after / scrubber)

- **Purpose:** direct manipulation: drag gallery, before/after comparison, timeline scrubber. **Trigger:** pointer down + move; keyboard alternative mandatory.
- **Timing [RECOMMENDED]:** follow pointer 1:1 with slight lag lerp 0.18 for gallery; release momentum decay `power3.out` 0.6s with bounds elastic resistance 0.35; before/after handle follows exactly, no lag; snap points 0.45s `power3.out`. Stagger/delay: none — 1:1 pointer tracking; momentum/snap on release.
- **GSAP sketch:**
```js
// sketch: pointer drag with clamped bounds (Draggable-plugin behaviour, manual)
let startX, baseX;
el.addEventListener('pointerdown', e => { startX = e.clientX; baseX = gsap.getProperty(el, 'x');
  el.setPointerCapture(e.pointerId); });
el.addEventListener('pointermove', e => { if (startX == null) return;
  gsap.set(el, { x: gsap.utils.clamp(minX, 0, baseX + e.clientX - startX) }); });
```
- **CSS-only:** scroll-snap overflow is the native drag; before/after needs JS variable for clip.
- **Figma:** drag prototype interaction between frames.
- **Mobile:** native scroll-snap preferred; ensure vertical page scroll isn't trapped (touch-action pan-y). **Reduced motion:** buttons/slider input alternative, no momentum.
- **Performance:** transform only, pointer capture, `touch-action` set deliberately; cursor label "Drag" (recipe 13 in [motion-recipes-load-type-pointer.md](motion-recipes-load-type-pointer.md)). **Not when:** content must be fully visible/indexable, or drag hides primary CTAs.

---

## Detail Files

- `references/motion-recipes.md` — universal rules, easing/duration/stagger, Two26 measured timings, budget/60fps, Lenis and reduced-motion patterns, recipe index and checklist; open with `muse.read` before choosing any animation.
- `references/motion-recipes-load-type-pointer.md` — full recipes 1–14; open with `muse.read` before building smooth scroll, preloaders, type reveals, marquees, magnetic, cursor or hover list.
- `references/motion-recipes-scroll-components.md` — full recipes 15–25; open with `muse.read` before building image clip, section reveal, accordion/FAQ, tabs, slider, deck, pin, horizontal, parallax or counters.
- `references/motion-recipes-transitions-surfaces.md` — full recipes 26–36; open with `muse.read` before building page transitions, elastic footer, bento glow, tilt, progress, theme, colour shift or form micro-interactions.
- `references/motion-recipes-overlays-product-drag.md` — full recipes 37–47; open with `muse.read` before building menu, modal, lightbox, product, stacking cards, SVG draw, gradient/shader, 404, toast, skeleton or drag.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
