# Transitions, footer and surface recipes (26–36)

Recipes 26–36: page transitions, elastic footer, bento glow, tilt cards, scroll progress, theme toggle, section colour shift and form micro-interactions. Open before building any of these; universal rules, easing and durations are in [motion-recipes.md](motion-recipes.md). Labels: [MEASURED — Two26] exact teardown values, [OBSERVED — Ayzz/Figma] demo pacing (usually shorten), [RECOMMENDED] tunable starting spec. Code is `// sketch:` — adapt selectors, guard missing elements, clean up listeners.

### 26. Page transition — curtain wipe

- **Purpose:** navigation feels like one continuous brand space. **Trigger:** internal link click.
- **Timing [RECOMMENDED]:** brand panel(s) cover 0.45s `power3.inOut`, swap content, reveal 0.5s, headline mask 0.6s overlapping; total ≤1.1s. Stagger multi-panel 0.06s.
- **GSAP sketch:**
```js
// sketch: cover, swap (router), reveal — preserve back button/focus
gsap.timeline()
  .set(curtain, { transformOrigin: 'bottom' })
  .to(curtain, { scaleY: 1, duration: 0.45, ease: 'power3.inOut' })
  .add(() => swapPage())
  .set(curtain, { transformOrigin: 'top' })
  .to(curtain, { scaleY: 0, duration: 0.5, ease: 'power3.inOut' }, '+=0.05');
```
- **CSS-only:** View Transitions API fade (recipe 27) is the CSS-native route.
- **Figma:** overlay frame sliding over, Smart Animate 450ms.
- **Mobile:** single panel, total ≤0.8s. **Reduced motion:** instant navigation.
- **Performance:** curtain transform-only; move focus to main heading, announce page change, fire analytics pageview, restore scroll expectations. **Not when:** multi-step forms/checkout, anchor-heavy docs, or transition would delay LCP on slow networks.

### 27. Page transition — fade / shared element

- **Purpose:** continuity: a thumbnail grows into the hero image; or a quiet crossfade for luxury. **Trigger:** navigation.
- **Timing [RECOMMENDED]:** shared element morph 0.5–0.7s `power3.inOut`; rest crossfade 0.3s; luxury fade-only 0.4s `power2.out` in / 0.25s out. Stagger/delay: shared element leads; surrounding content fades with 0.05–0.1s delay.
- **GSAP sketch:**
```js
// sketch: FLIP-style shared element (measure, invert, play)
const first = thumb.getBoundingClientRect();
// after route swap: const last = hero.getBoundingClientRect();
// gsap.fromTo(hero, { x: first.left-last.left, y: first.top-last.top,
//   scaleX: first.width/last.width, scaleY: first.height/last.height },
//   { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.6, ease: 'power3.inOut' });
```
- **CSS-only:** View Transitions API with `view-transition-name` on shared element — preferred where supported, progressive enhancement.
- **Figma:** Smart Animate between frames with matching layer names — this is its home turf [OBSERVED method].
- **Mobile:** fade only (morph geometry often differs). **Reduced motion:** instant.
- **Performance:** one shared element; avoid morphing text. **Not when:** source/destination aspect ratios differ wildly, or framework routing makes state fragile.

### 28. Elastic footer (giant name stretch)

- **Purpose:** sign-off moment; the name is a toy the scroll plays with. **Trigger:** scroll into footer; link hover.
- **Timing [MEASURED Two26]:** name scaleY 0.15 → stretches with progress + velocity to max 1.4 (0.1s tweens while scrubbing), release at 90% settles 1.4s `elastic.out(1.2, 0.35)`, reset 0.25s; link letters jump scale 1.14, random tilt −7° to 7°, stagger 0.035s, 0.38s `back.out(1.8)`, return 0.5s. Simpler variant: per-letter y-mask reveal 600–800ms [OBSERVED Figma].
- **GSAP sketch:**
```js
// sketch: velocity-aware stretch, elastic settle on release
ScrollTrigger.create({ trigger: footer, start: 'top bottom', end: 'bottom bottom',
  onUpdate: self => gsap.to(name, { scaleY: Math.min(1.4,
    0.15 + self.progress * 1.15 + Math.abs(self.getVelocity()) / 1500), duration: 0.1 }) });
```
- **CSS-only:** scroll-driven scaleY keyframes (no velocity, no elastic) — acceptable simplification.
- **Figma:** letters as layers between illustration layers, Smart Animate 600–800ms custom bezier [OBSERVED].
- **Mobile:** mask reveal variant; velocity stretch can feel broken on touch. **Reduced motion:** static giant name.
- **Performance:** transform-origin bottom; reserve layout height so stretch causes no shift. **Not when:** footer holds dense legal/nav content, brand is luxury/corporate, name is very long.

### 29. Bento hover glow (spotlight)

- **Purpose:** bento grid feels alive; light follows pointer across cards. **Trigger:** pointer move over grid; per-card hover.
- **Timing [RECOMMENDED]:** radial-gradient spotlight position follows with lerp 0.12; glow opacity 0→1 0.35s; card border highlight 0.25s; icon micro-move 0.3s `power2.out`. Stagger: entrance per recipe 16 in [motion-recipes-scroll-components.md](motion-recipes-scroll-components.md).
- **GSAP sketch:**
```js
// sketch: CSS variables drive gradient; GSAP lerps them
grid.addEventListener('pointermove', e => {
  grid.querySelectorAll('.bento-card').forEach(card => {
    const r = card.getBoundingClientRect();
    gsap.to(card, { '--mx': ((e.clientX - r.left) / r.width * 100) + '%',
      '--my': ((e.clientY - r.top) / r.height * 100) + '%', duration: 0.4 }); }); });
```
- **CSS-only:** set `--mx/--my` directly in JS, gradient uses variables, opacity transition — GSAP optional; pure CSS hover glow (fixed position) also works.
- **Figma:** hover variant with radial gradient layer, Smart Animate fade.
- **Mobile:** no glow; cards static with entrance stagger. **Reduced motion:** static cards, no tracking.
- **Performance:** gradient repaint per card is the cost — limit to visible cards, small radius, avoid blur filters. **Not when:** grid is information-dense dashboard, or glow colour fails contrast over text.

### 30. Tilt cards (3D)

- **Purpose:** product/feature cards respond like physical objects. **Trigger:** pointer over card.
- **Timing [RECOMMENDED]:** rotateX/rotateY max ±6–10°, follow lerp 0.12 (quickTo 0.4s `power3.out`), glare gradient shifts opposite; leave returns 0.6s `power3.out` (playful: `elastic.out(1, 0.5)` 0.8s); inner layers translateZ 20–40px for depth. Stagger/delay: inner layers lag the card slightly (longer quickTo) for depth; no entrance stagger.
- **GSAP sketch:**
```js
// sketch: tilt from pointer offset, perspective on parent
card.addEventListener('pointermove', e => { const r = card.getBoundingClientRect();
  gsap.to(card, { rotateY: ((e.clientX - r.left) / r.width - 0.5) * 14,
    rotateX: -((e.clientY - r.top) / r.height - 0.5) * 14,
    duration: 0.4, ease: 'power3.out' }); });
```
- **CSS-only:** `:hover` fixed tilt only; true tracking needs JS variables.
- **Figma:** hover variant with slight rotation + shadow shift, Smart Animate.
- **Mobile:** disabled; tap feedback scale 0.98. **Reduced motion:** flat cards.
- **Performance:** `transform-style: preserve-3d` layers are GPU-costly — ≤4 tilting cards visible. **Not when:** card contains long text/forms, grid is large, or tilt would make text unreadable at extremes.

### 31. Scroll progress

- **Purpose:** orientation on long pages/articles; or section progress for pinned sequences. **Trigger:** scroll.
- **Timing [RECOMMENDED]:** bar scaleX 0→1 linear scrub, ease none; or circular ring stroke-dashoffset; back-to-top button fades in after 600px, 0.3s. Delay n/a.
- **GSAP sketch:**
```js
// sketch: progress bar scrubbed to document
gsap.to('.progress', { scaleX: 1, ease: 'none',
  scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
```
- **CSS-only:** scroll-driven animation `animation-timeline: scroll()` scaleX keyframes — clean where supported.
- **Figma:** fixed bar layer width variants per frame.
- **Mobile:** thin 2–3px bar; don't compete with browser UI. **Reduced motion:** bar may stay (it's information, not decoration) but remove smoothing.
- **Performance:** transform-origin left; scaleX only. **Not when:** page is short (<2 viewports), or progress implies completion of a task it doesn't measure.

### 32. Theme toggle (dark/light)

- **Purpose:** mode switch as a designed moment, not a flash. **Trigger:** toggle click.
- **Timing [RECOMMENDED]:** circular reveal from toggle point (clip-path circle) 0.6–0.8s `power3.inOut`, or crossfade colours 0.4s; icon sun/moon morph rotate 0.45s `back.out(1.7)` playful / `power2.out` calm. Respect stored + system preference first. Stagger/delay: none — single reveal from toggle point.
- **GSAP sketch:**
```js
// sketch: clip circle expand from button (View Transitions alternative)
gsap.fromTo(overlay, { clipPath: `circle(0% at ${x}px ${y}px)` },
  { clipPath: `circle(150% at ${x}px ${y}px)`, duration: 0.7, ease: 'power3.inOut' });
```
- **CSS-only:** colour transitions on variables (`transition: background-color .4s`) — simple, robust; circular reveal needs View Transitions API + CSS.
- **Figma:** mode variants + Smart Animate; icon component states.
- **Mobile:** same; ensure toggle reachable, 44px target. **Reduced motion:** instant swap.
- **Performance:** transitioning many elements' colours causes paint — scope to surfaces, or use the clip overlay. **Not when:** brand has no true dark palette (don't auto-invert), or images/charts break in one mode.

### 33. Section colour shift on scroll

- **Purpose:** background morphs between section themes; page feels like one continuous space. **Trigger:** section entering viewport centre, scrubbed or toggled.
- **Timing [RECOMMENDED]:** background colour interpolate over scroll range `top 70% → top 30%`, ease none scrub; or class toggle with 0.8s CSS colour transition. Text colour must crossfade in sync and stay readable at midpoint. Stagger/delay: text colour crossfades in sync with background; no stagger.
- **GSAP sketch:**
```js
// sketch: scrub body/section background between themes
gsap.to('body', { backgroundColor: '#101014', ease: 'none',
  scrollTrigger: { trigger: darkSection, start: 'top 70%', end: 'top 30%', scrub: true } });
```
- **CSS-only:** IntersectionObserver toggles class; `transition: background-color .8s` on body/sections.
- **Figma:** frames per theme, Smart Animate dissolve between scroll states.
- **Mobile:** same; watch contrast mid-transition. **Reduced motion:** instant colour change at boundary (still fine) or static sections.
- **Performance:** background-color paint on large area — acceptable scrubbed, avoid also animating many child colours. **Not when:** sections contain fixed-brand-colour blocks, or midpoint contrast fails WCAG.

### 34. Form micro-interactions — focus

- **Purpose:** fields acknowledge attention; labels float, borders draw. **Trigger:** focus/blur, input.
- **Timing [RECOMMENDED]:** floating label y −18px + scale 0.8, 0.25s `power2.out`; underline/border draw scaleX 0→1 0.35s `power3.out`; helper text fade 0.2s. Stagger on form entrance: fields 0.05s.
- **GSAP sketch:**
```js
// sketch: usually CSS; GSAP only if sequencing with other motion
field.addEventListener('focus', () =>
  gsap.to(label, { y: -18, scale: 0.8, duration: 0.25, ease: 'power2.out' }));
```
- **CSS-only:** `:focus-within` + `:not(:placeholder-shown)` label float, border transition — preferred, no JS needed.
- **Figma:** component states default/focus/filled, Smart Animate 250ms.
- **Mobile:** label must not shrink below readable size; avoid zoom-on-focus (input font ≥16px). **Reduced motion:** instant label/border change.
- **Performance:** transform label; border via box-shadow inset or scaleX underline to avoid layout. **Not when:** form is long/enterprise (static top labels scan faster), or placeholder is the only label (never).

### 35. Form micro-interactions — error shake

- **Purpose:** invalid field protests without shouting. **Trigger:** submit/blur validation failure.
- **Timing [RECOMMENDED]:** x keyframes −8, 8, −5, 5, 0 over 0.4s `power1.inOut`; border/icon colour to error 0.2s; message slide/fade 0.25s. One shake per submit, not per keystroke. Stagger/delay: message follows shake start by 0.05s.
- **GSAP sketch:**
```js
// sketch: decaying shake + message reveal
gsap.fromTo(field, { x: 0 }, { keyframes: [{x:-8},{x:8},{x:-5},{x:5},{x:0}],
  duration: 0.4, ease: 'power1.inOut' });
```
- **CSS-only:** `@keyframes shake` class toggle — fully feasible, preferred.
- **Figma:** error variant offset states; annotate shake (Smart Animate can't loop keyframes well).
- **Mobile:** same; scroll field into view, focus it, announce error. **Reduced motion:** no shake; colour + message + icon only.
- **Performance:** transform only. **Not when:** error is server-side/ambiguous (explain instead), or shaking would move a field the user is typing in.

### 36. Form micro-interactions — success

- **Purpose:** confirmation that feels earned: check draws, button morphs. **Trigger:** valid submit / async success.
- **Timing [RECOMMENDED]:** button label fade 0.15s, spinner (if async) minimum 0.5s to avoid flash, check stroke draw 0.45s `power2.out` delay 0.1s, success panel y 16px fade 0.4s; confetti only for genuinely celebratory brands, ≤1.2s, once.
- **GSAP sketch:**
```js
// sketch: check draw via dashoffset
const check = document.querySelector('.check-path');
const L = check.getTotalLength();
gsap.fromTo(check, { strokeDasharray: L, strokeDashoffset: L },
  { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out', delay: 0.1 });
```
- **CSS-only:** dashoffset keyframes + label crossfade classes — feasible.
- **Figma:** button component states idle/loading/success, Smart Animate.
- **Mobile:** keep success message in viewport; don't auto-dismiss. **Reduced motion:** static check + message.
- **Performance:** prevent double-submit during animation; success state persists for screen readers (`role="status"`). **Not when:** success is routine (settings save — use toast), or animation delays a needed next step.

## Detail Files

- `references/motion-recipes.md` — universal rules, easing/duration/stagger, Two26 measured timings, budget/60fps, Lenis and reduced-motion patterns, recipe index and checklist; open with `muse.read` before choosing any animation.
- `references/motion-recipes-load-type-pointer.md` — full recipes 1–14; open with `muse.read` before building smooth scroll, preloaders, type reveals, marquees, magnetic, cursor or hover list.
- `references/motion-recipes-scroll-components.md` — full recipes 15–25; open with `muse.read` before building image clip, section reveal, accordion/FAQ, tabs, slider, deck, pin, horizontal, parallax or counters.
- `references/motion-recipes-transitions-surfaces.md` — full recipes 26–36; open with `muse.read` before building page transitions, elastic footer, bento glow, tilt, progress, theme, colour shift or form micro-interactions.
- `references/motion-recipes-overlays-product-drag.md` — full recipes 37–47; open with `muse.read` before building menu, modal, lightbox, product, stacking cards, SVG draw, gradient/shader, 404, toast, skeleton or drag.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
