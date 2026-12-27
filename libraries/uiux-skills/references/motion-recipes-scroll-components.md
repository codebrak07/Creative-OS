# Scroll and component recipes (15–25)

Recipes 15–25: image clip, section reveal, accordion, chat FAQ, tabs, slider, testimonial deck, pinned and horizontal sections, parallax, counters. Open before building any of these; universal rules, easing and durations are in [motion-recipes.md](motion-recipes.md). Labels: [MEASURED — Two26] exact teardown values, [OBSERVED — Ayzz/Figma] demo pacing (usually shorten), [RECOMMENDED] tunable starting spec. Code is `// sketch:` — adapt selectors, guard missing elements, clean up listeners.

### 15. Image clip / scale reveal

- **Purpose:** imagery unveiled by mask while inner image settles from overscale — depth in one gesture. **Trigger:** scroll into view, once.
- **Timing [RECOMMENDED / OBSERVED]:** clip-path `inset(100% 0 0 0)` → `inset(0)`, 0.9–1.2s `expo.out`; inner image scale 1.25 → 1.0 same duration; Two26-style brush/circle SVG mask ~0.95s; Figma mask tutorial 1600ms is demo pacing — shorten. Hover second-image wipe 0.7–0.95s, inner scale 1.05–1.1.
- **GSAP sketch:**
```js
// sketch: clip reveal + inner settle, triggered once
gsap.timeline({ scrollTrigger: { trigger: fig, start: 'top 80%', once: true } })
  .fromTo(fig, { clipPath: 'inset(100% 0 0 0)' },
    { clipPath: 'inset(0% 0 0 0)', duration: 1.05, ease: 'expo.out' }, 0)
  .from(figImg, { scale: 1.25, duration: 1.05, ease: 'expo.out' }, 0);
```
- **CSS-only:** scroll-driven `animation-timeline: view()` clip keyframes where supported; IntersectionObserver + class transition as robust fallback.
- **Figma:** mask shape scaled up over image, Smart Animate custom bezier [OBSERVED 1600ms].
- **Mobile:** same, 0.8s; ensure image not blank if JS fails (final state default). **Reduced motion:** image visible, optional fade.
- **Performance:** clip-path paint cost — one reveal at a time, decode image first. **Not when:** image is the LCP hero (reveal delays perceived load) unless preloaded and reveal ≤0.6s; product images needing immediate inspection.

### 16. Section reveal (generic stagger)

- **Purpose:** default entrance for section content: heading, copy, cards rise in sequence. **Trigger:** `top 75–85%`, once; never replay on scroll-up.
- **Timing [RECOMMENDED]:** y 32–64px + opacity 0→1, 0.7–1.0s `power3.out` (playful cards `back.out(1.4)`), child stagger 0.06–0.10s with amount cap.
- **GSAP sketch:**
```js
// sketch: batch reveal for card grids
ScrollTrigger.batch('.card', { start: 'top 85%', once: true,
  onEnter: els => gsap.from(els, { y: 48, opacity: 0, duration: 0.85,
    ease: 'power3.out', stagger: { amount: 0.35 } }) });
```
- **CSS-only:** IntersectionObserver adds `.in` class; transition transform/opacity with `transition-delay` steps.
- **Figma:** duplicate frame, elements down/faded, Smart Animate 600–800ms [OBSERVED footer-type pacing].
- **Mobile:** y 24px, stagger 0.05s. **Reduced motion:** visible immediately.
- **Performance:** `once: true` kills triggers after play; clear props after. **Not when:** content is above the fold (use hero sequence), or every section uses identical reveal — vary by content type.

### 17. Accordion (corporate)

- **Purpose:** dense FAQ/specs in a calm, scannable pattern. **Trigger:** click/Enter on header button; one open at a time (or allow multiple for specs).
- **Timing [RECOMMENDED]:** height 0 → auto 0.35–0.5s `power2.inOut`; plus icon rotates 45° to cross 0.3s; content fade/y 8px delay 0.08s.
- **GSAP sketch:**
```js
// sketch: animate height to measured auto value
gsap.to(panel, { height: open ? panel.scrollHeight : 0,
  duration: 0.42, ease: 'power2.inOut',
  onComplete: () => { if (open) panel.style.height = 'auto'; ScrollTrigger.refresh(); } });
```
- **CSS-only:** `grid-template-rows: 0fr → 1fr` transition — modern, clean, preferred for simple accordions.
- **Figma:** component variants open/closed, Smart Animate 350ms.
- **Mobile:** full-width rows, 44px+ targets. **Reduced motion:** instant open/close.
- **Performance:** height animation causes layout — keep panel content light; refresh ScrollTrigger after. **Not when:** answers are short (just show them), or content is primary conversion copy that shouldn't hide.

### 18. Chat-bubble FAQ

- **Purpose:** FAQ as conversation; brand personality in a utility component. **Trigger:** click question bubble; one open at a time.
- **Timing [MEASURED Two26]:** question narrows to 50% width (75% under 992px) 0.45s `power2.out`; answer grows from bottom-right 0.5s `back.out(1.6)` delay 0.05s; avatar pop 0.15s `back.out(2)`; text rises 20px at 0.35s. Close: text drops 15px 0.22s `power2.in`, fold 0.4s `power2.inOut`.
- **GSAP sketch:**
```js
// sketch: question narrows, answer pops from corner
gsap.timeline()
  .to(q, { width: '50%', duration: 0.45, ease: 'power2.out' }, 0)
  .from(a, { scale: 0.6, opacity: 0, transformOrigin: '100% 100%',
    duration: 0.5, ease: 'back.out(1.6)' }, 0.05);
```
- **CSS-only:** width/scale transitions with overshoot bezier; sequencing via transition-delay — feasible.
- **Figma:** open/closed frames, Smart Animate; avatar as component pop.
- **Mobile:** question 75% width [MEASURED breakpoint behaviour]; answer full width. **Reduced motion:** plain accordion behaviour.
- **Performance:** width animation is layout — one FAQ item at a time, fine. `aria-expanded`, answer in DOM. **Not when:** FAQ is long/technical, brand is corporate/luxury, or answers contain tables/lists needing width.

### 19. Tabs with sliding indicator

- **Purpose:** switch panels (features, pricing periods, categories) with a physical indicator. **Trigger:** click/keyboard arrows.
- **Timing [RECOMMENDED]:** indicator x/width 0.4s `power3.inOut` (or `back.out(1.4)` playful); panel crossfade + y 12px 0.35s `power2.out`, stagger panel children 0.05s.
- **GSAP sketch:**
```js
// sketch: move indicator to active tab geometry
gsap.to(indicator, { x: tab.offsetLeft, width: tab.offsetWidth,
  duration: 0.4, ease: 'power3.inOut' });
gsap.fromTo(panel, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35 });
```
- **CSS-only:** indicator via CSS variables set in JS + transition; panels fade with class toggle. Mostly feasible.
- **Figma:** component set with indicator layer repositioned per variant, Smart Animate.
- **Mobile:** tabs scroll horizontally or become accordion under 640px. **Reduced motion:** instant switch, indicator jumps.
- **Performance:** measure geometry on resize; transform indicator, don't animate left. **Not when:** panels are long pages (use anchors), or tab labels don't fit one row on mobile.

### 20. Slider / carousel

- **Purpose:** gallery, features, or testimonials in a controlled sequence. **Trigger:** arrows, dots, drag/swipe, keyboard; autoplay only with pause control.
- **Timing [RECOMMENDED]:** slide x 0.55–0.75s `power3.inOut`; incoming image scale 1.08→1; caption stagger 0.06s delay 0.15s. Drag: follow pointer 1:1, snap 0.45s `power3.out`.
- **GSAP sketch:**
```js
// sketch: track translation by index
gsap.to(track, { xPercent: -100 * index, duration: 0.65, ease: 'power3.inOut' });
```
- **CSS-only:** scroll-snap container — native, accessible, preferred on mobile; dots via scroll listener.
- **Figma:** frames per slide, Smart Animate slide transition; drag in prototype settings.
- **Mobile:** scroll-snap + peek of next slide (85% width). **Reduced motion:** no autoplay; instant or fade change.
- **Performance:** lazy-load off-screen slides; transform track only. **Not when:** content must all be indexable/visible at once, slides <3 (show grid), or autoplay would fight reading.

### 21. Testimonial deck (tilted card stack)

- **Purpose:** testimonials as a physical deck; play invites reading. **Trigger:** click halves, arrows, keyboard, swipe ≥30px; clickable indicators.
- **Timing [MEASURED Two26]:** resting tilts −8.5° to +8.2°, top card straight; advance fly yPercent −140 at +9° 0.38s `power2.inOut`, straighten 0.35s `power2.out`, return under deck 0.38s; back: rise yPercent 120→0 settle +8°; indicators 34px active / 14px inactive. Stagger/delay: cards move as one deck; indicator width animates with the flight, no stagger.
- **GSAP sketch:**
```js
// sketch: fly top card out, reinsert under deck
gsap.timeline()
  .to(top, { yPercent: -140, rotate: 9, duration: 0.38, ease: 'power2.inOut' })
  .set(top, { zIndex: 0 })
  .to(top, { yPercent: 0, rotate: tilt, duration: 0.38, ease: 'power2.out' });
```
- **CSS-only:** class-based transforms with transitions per position; sequencing is brittle — GSAP preferred.
- **Figma:** card components at tilt angles, Smart Animate between deck states.
- **Mobile:** swipe + arrows; reduce tilt range; text ≥16px. **Reduced motion:** fade between quotes, no flight.
- **Performance:** ≤6 cards in DOM stack, transform only; quote text in DOM for SEO/a11y. **Not when:** testimonials are long, proof must be scannable at a glance (use grid), or brand is corporate.

### 22. Pinned section

- **Purpose:** hold the stage while content transforms — process steps, product angles, feature build-up. **Trigger:** scroll through pinned range.
- **Timing [RECOMMENDED]:** pin distance 100–200% of viewport height per step; scrub 0.5–1 (smoothing); step changes `power2.inOut` mapped to scroll; progress indicator linear. One pinned section per page maximum. Stagger/delay: steps overlap by ~20% of step duration; no time-based stagger (scroll-paced).
- **GSAP sketch:**
```js
// sketch: pin + scrubbed step timeline with progress
gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top',
    end: '+=160%', pin: true, scrub: 0.6 } })
  .to('.step-1', { opacity: 0, y: -40 })
  .from('.step-2', { opacity: 0, y: 40 }, '<0.2');
```
- **CSS-only:** `position: sticky` stage + scroll-driven animations where supported; steps as stacked sticky cards is the robust fallback.
- **Figma:** sequential frames; prototype scroll with fixed layer.
- **Mobile:** usually disable pin; vertical stack or sticky cards. Provide skip control. **Reduced motion:** unpinned, all steps visible in flow.
- **Performance:** pinned element + transforms only; test with Lenis + mobile Safari resize. **Not when:** sequence doesn't matter, content is long-form reading, or page already has horizontal scroll.

### 23. Horizontal scroll section

- **Purpose:** gallery/collection/timeline moves sideways inside vertical scroll. **Trigger:** scroll, scrubbed.
- **Timing [RECOMMENDED]:** translate track by (trackWidth − viewportWidth), scrub 0.6–1, ease none (scroll drives); cards slight rotate/parallax ±2°; progress bar linear. Pin duration = horizontal distance. Stagger/delay: none — scroll-paced; card parallax offsets create the stagger feel.
- **GSAP sketch:**
```js
// sketch: horizontal track driven by vertical scroll
const track = document.querySelector('.h-track');
gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: 'none',
  scrollTrigger: { trigger: sec, pin: true, scrub: 0.8,
    end: () => '+=' + (track.scrollWidth - innerWidth) } });
```
- **CSS-only:** native overflow-x with scroll-snap — different feel, better accessibility; choose deliberately.
- **Figma:** wide frame, horizontal scroll prototype.
- **Mobile:** native horizontal snap scroll or vertical stack; never pin-hijack. **Reduced motion:** native scroll/stack.
- **Performance:** images sized for height; `will-change` on track only during pin. **Not when:** items contain links/forms needing tab order sanity, count >8, or it's the second scroll-hijack on the page.

### 24. Parallax layer system

- **Purpose:** depth by differential speed — smart 2D faking 3D [OBSERVED principle]. **Trigger:** scroll scrub; optional mouse parallax in hero.
- **Timing [RECOMMENDED]:** max 3 speeds per section: background 0.85×, mid 1×, foreground 1.1–1.2× via yPercent scrub, ease none; floating elements bob y ±8–16px, 2.5–4s `sine.inOut` yoyo, different phases; mouse parallax hero object/pills only, max ±10–20px, lerp 0.05–0.1. Stagger/delay: bob phases offset per element (different start delays) so layers never sync.
- **GSAP sketch:**
```js
// sketch: data-speed layers scrubbed through section
gsap.utils.toArray('[data-speed]').forEach(el =>
  gsap.to(el, { yPercent: (1 - parseFloat(el.dataset.speed)) * 30, ease: 'none',
    scrollTrigger: { trigger: el.closest('section'), scrub: true } }));
```
- **CSS-only:** scroll-driven animations with different translate ranges; background-attachment fixed is janky — avoid.
- **Figma:** layered frames offset per scroll position, Smart Animate.
- **Mobile:** reduce to 2 layers, half distance; mouse parallax off. **Reduced motion:** all layers static.
- **Performance:** transform only; oversize parallax images 120% height to avoid gaps. Never parallax primary CTA or reading text. **Not when:** section is text-dense, layers would overlap copy at some scroll position, or device is low-end.

### 25. Counters / stats (and chart draw)

- **Purpose:** proof numbers land with weight. **Trigger:** scroll into view, once.
- **Timing [RECOMMENDED]:** count 1.2–1.8s `power2.out` (fast start, gentle land on exact value); stagger stats 0.12s; suffix/prefix fade in at end. Chart line: stroke draw scrubbed or 1.2s timed.
- **GSAP sketch:**
```js
// sketch: count with formatting, tabular numbers in CSS
const o = { v: 0 };
gsap.to(o, { v: target, duration: 1.5, ease: 'power2.out',
  scrollTrigger: { trigger: el, start: 'top 85%', once: true },
  onUpdate: () => el.textContent = Math.round(o.v).toLocaleString() });
```
- **CSS-only:** `@property --n` integer animation where supported; otherwise static number (honest fallback).
- **Figma:** number variants, Smart Animate — prototype shows endpoints only.
- **Mobile:** same; ensure final value visible without scroll trigger failure. **Reduced motion:** final value immediately.
- **Performance:** textContent updates are cheap for ≤6 counters; `font-variant-numeric: tabular-nums` prevents jitter. **Not when:** number is invented/unverifiable (never count a fabricated claim), or precision matters (prices, dosages).

## Detail Files

- `references/motion-recipes.md` — universal rules, easing/duration/stagger, Two26 measured timings, budget/60fps, Lenis and reduced-motion patterns, recipe index and checklist; open with `muse.read` before choosing any animation.
- `references/motion-recipes-load-type-pointer.md` — full recipes 1–14; open with `muse.read` before building smooth scroll, preloaders, type reveals, marquees, magnetic, cursor or hover list.
- `references/motion-recipes-scroll-components.md` — full recipes 15–25; open with `muse.read` before building image clip, section reveal, accordion/FAQ, tabs, slider, deck, pin, horizontal, parallax or counters.
- `references/motion-recipes-transitions-surfaces.md` — full recipes 26–36; open with `muse.read` before building page transitions, elastic footer, bento glow, tilt, progress, theme, colour shift or form micro-interactions.
- `references/motion-recipes-overlays-product-drag.md` — full recipes 37–47; open with `muse.read` before building menu, modal, lightbox, product, stacking cards, SVG draw, gradient/shader, 404, toast, skeleton or drag.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
