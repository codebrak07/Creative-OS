# Load, type and pointer recipes (1–14)

Recipes 1–14: smooth scroll, preloaders, headline/type reveals, pills, scramble, marquees, magnetic button, cursor and hover image list. Open before building any of these; universal rules, easing and durations are in [motion-recipes.md](motion-recipes.md). Labels: [MEASURED — Two26] exact teardown values, [OBSERVED — Ayzz/Figma] demo pacing (usually shorten), [RECOMMENDED] tunable starting spec. Code is `// sketch:` — adapt selectors, guard missing elements, clean up listeners.

### 1. Smooth scroll foundation (Lenis)

- **Purpose:** cinematic glide that makes scrubbed motion feel tied to the hand. **Trigger:** whole page, wheel/trackpad.
- **Timing [MEASURED Two26 / RECOMMENDED]:** Lenis duration 1.7s, touch 1.1s, wheel ×0.9 (heavy/floaty); recommended 1.2s / ×0.95 for commerce and content-heavy sites. Easing: Lenis default exponential. Stagger/delay: n/a.
- **GSAP sketch:** Lenis/ScrollTrigger sync pattern in [motion-recipes.md](motion-recipes.md); `lenis.stop()` for overlays, `lenis.scrollTo()` for anchors.
- **CSS-only:** `html { scroll-behavior: smooth; }` for anchor jumps only — no wheel smoothing equivalent.
- **Figma:** no equivalent; prototype scroll is native. Note intended duration in handoff.
- **Mobile:** lighter duration or native; test pinning + address-bar resize. **Reduced motion:** disable entirely.
- **Performance:** one rAF via GSAP ticker; never run a second rAF loop. **Not when:** app-like dashboards, long legal/docs pages, or when users must find-in-page/jump precisely.

### 2. Preloader — counter

- **Purpose:** portfolio-grade anticipation; signals craft before content. **Trigger:** page load, real asset readiness.
- **Timing [RECOMMENDED]:** count 0→100 over 0.9–1.4s max, `power2.inOut` with eased increments (fast-slow-fast); exit wipe 0.5s `power3.inOut`; hero starts as counter exits. Stagger: digits tabular, no per-digit stagger.
- **GSAP sketch:**
```js
// sketch: counter tied to a tween, exit onComplete — cap total time
const o = { v: 0 };
gsap.to(o, { v: 100, duration: 1.1, ease: 'power2.inOut',
  onUpdate: () => el.textContent = Math.round(o.v),
  onComplete: exitPreloader });
```
- **CSS-only:** not honestly possible for a true counter; a CSS progress bar is the honest fallback.
- **Figma:** component variants 0/50/100 with Smart Animate 600ms between states [OBSERVED pacing].
- **Mobile:** shorten to ≤0.8s or skip. **Reduced motion:** skip; show content immediately.
- **Performance:** never block first paint of real content behind a fake percentage; hard timeout 2s regardless of load state. **Not when:** commerce, SaaS, SEO landing pages, repeat visits (sessionStorage-gate it), slow connections.

### 3. Preloader — curtain / brand panels

- **Purpose:** brand-colour reveal; the loader itself is the identity moment. **Trigger:** page load.
- **Timing [OBSERVED Figma / RECOMMENDED production]:** 4–6 vertical brand panels, hairline strokes between, logo centred; hold ~1300ms in Figma demo, 300–600ms in production; panels slide up stagger 0.06–0.10s, 0.7–0.9s `power3.inOut`/`expo.inOut`; total 0.9–1.6s.
- **GSAP sketch:**
```js
// sketch: panels exit upward, hero timeline overlaps the last panels
gsap.timeline()
  .to('.panel', { yPercent: -100, duration: 0.8, ease: 'power3.inOut', stagger: 0.07 }, 0.4)
  .add(heroIntro(), '-=0.45');
```
- **CSS-only:** keyframes per panel with `animation-delay` steps; logo fade. Feasible and robust.
- **Figma:** duplicate frame, panels moved up off-frame, Smart Animate custom bezier [OBSERVED].
- **Mobile:** 3 panels, faster exit. **Reduced motion:** no panels; content instant.
- **Performance:** panels are transform-only; remove from DOM after exit. **Not when:** content must be readable instantly, or brand has no strong colour system to show off.

### 4. Preloader — logo draw

- **Purpose:** mark-as-signature; stroke draws itself, then hands off to hero. **Trigger:** page load.
- **Timing [RECOMMENDED]:** stroke draw 0.8–1.2s `power2.inOut`, fill fade 0.3s, hold 0.15s, container fade/slide exit 0.45s `power3.inOut`. Stagger: multi-path marks 0.08s per path.
- **GSAP sketch:**
```js
// sketch: dashoffset draw without a plugin
paths.forEach(p => { const L = p.getTotalLength();
  gsap.fromTo(p, { strokeDasharray: L, strokeDashoffset: L },
    { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }); });
```
- **CSS-only:** same dashoffset technique with keyframes; needs path lengths precomputed.
- **Figma:** vector paths with trim-path keyframes (Figma Motion) or Smart Animate on a masked copy.
- **Mobile:** same, ≤0.9s total. **Reduced motion:** static logo, instant content.
- **Performance:** few paths only; complex logos become mud — simplify to outline paths. **Not when:** logo is a filled wordmark with no drawable stroke, or load is already fast (<400ms) — don't manufacture waiting.

### 5. Hero headline line-mask reveal

- **Purpose:** the signature entrance; type rises out of invisible masks line by line. **Trigger:** load (hero) / scroll at `top 80%` (sections).
- **Timing [MEASURED Two26]:** lines yPercent 115 → 0, 0.85s, `back.out(1.4)`, stagger 0.12s, sequence timeScale 0.75. [RECOMMENDED] range 0.7–0.95s playful; luxury 0.9–1.2s `expo.out`/`power3.out`, stagger 0.08–0.14s.
- **GSAP sketch:**
```js
// sketch: each line wrapped in .line-mask{overflow:hidden} > .line
gsap.from('.hero .line', { yPercent: 115, duration: 0.85,
  ease: 'back.out(1.4)', stagger: 0.12 });
```
- **CSS-only:** keyframes translateY(115%→0) with per-line `animation-delay`; needs manual line wrappers.
- **Figma:** duplicate frame, text moved down + opacity 0 inside mask, Smart Animate back [OBSERVED].
- **Mobile:** same, stagger 0.08s (fewer, shorter lines). **Reduced motion:** fade 150ms or instant.
- **Performance:** transform only; ensure descenders (g, y) aren't clipped at rest — mask padding-bottom + negative margin trick. **Not when:** headline wraps unpredictably across breakpoints without re-splitting, or text must be selectable/copyable mid-animation.

### 6. Character-split headline

- **Purpose:** playful per-letter cascade for short display words. **Trigger:** load or scroll into view, once.
- **Timing [RECOMMENDED]:** chars yPercent 110 → 0 + rotate 4° → 0 inside masks, 0.6–0.8s `back.out(1.7)`, stagger 0.025–0.04s. Delay: after eyebrow, before subcopy.
- **GSAP sketch:**
```js
// sketch: split manually or with a splitter; keep aria-label on parent
gsap.from('.char', { yPercent: 110, rotate: 4, duration: 0.7,
  ease: 'back.out(1.7)', stagger: 0.03 });
```
- **CSS-only:** spans + keyframes with `--i` custom property delays: `animation-delay: calc(var(--i) * 30ms)`.
- **Figma:** letters as separate layers, Smart Animate with stagger via delayed variants — laborious beyond ~12 chars.
- **Mobile:** cap at one short word; long headlines use line-mask instead. **Reduced motion:** whole-word fade.
- **Performance:** ≤40 char elements; restore original text after animation for selection/SEO. **Not when:** headline >~30 chars, body copy (never), screen-reader name can't be preserved (`aria-label` + `aria-hidden` on split).

### 7. Word stagger (manifesto reveal)

- **Purpose:** statement text materialises word by word; reading pace = animation pace. **Trigger:** scroll, `top 75%`, once; or scrubbed for scroll-paced reading.
- **Timing [RECOMMENDED]:** words opacity 0.12 → 1 (dim-to-full, no movement) or y 12px → 0 + opacity, 0.5s `power2.out`, stagger 0.04–0.08s; scrub variant: stagger amount mapped to scroll distance.
- **GSAP sketch:**
```js
// sketch: scrubbed dim-to-full manifesto
gsap.fromTo('.word', { opacity: 0.12 }, { opacity: 1, stagger: 0.05,
  scrollTrigger: { trigger: '.manifesto', start: 'top 80%', end: 'bottom 55%', scrub: true } });
```
- **CSS-only:** scroll-driven animations (`animation-timeline: view()`) where supported, with static fallback.
- **Figma:** words as layers, Smart Animate opacity steps — prototype only the first line to sell the idea.
- **Mobile:** scrub still works; ensure text fully opaque before it reaches reading position. **Reduced motion:** full opacity always.
- **Performance:** opacity only; split ≤120 words. **Not when:** text contains links/prices that must be scannable immediately, or legal copy.

### 8. Badge / pill pop

- **Purpose:** personality accents land with a spring after the headline. **Trigger:** sequenced after headline lines.
- **Timing [MEASURED Two26]:** scale 0.4 + y+20 → rest (often tilted −5° to 5°), 0.55s, `back.out(2.5)`; small badges `back.out(2–3.5)`. Stagger 0.08s between pills.
- **GSAP sketch:**
```js
// sketch: pop with deliberate resting tilt
gsap.from('.pill', { scale: 0.4, y: 20, duration: 0.55,
  ease: 'back.out(2.5)', stagger: 0.08 });
```
- **CSS-only:** keyframes scale with `cubic-bezier(.34,1.8,.64,1)` overshoot approximation.
- **Figma:** component scale 40% → 100% Smart Animate custom curve [OBSERVED].
- **Mobile:** fewer pills; ensure they don't overlap CTA. **Reduced motion:** fade.
- **Performance:** trivial; transform-origin centre. **Not when:** badge carries critical info (price, warning) that must be read instantly, or luxury brand.

### 9. Text scramble / decode

- **Purpose:** techy decode effect for labels, nav, section eyebrows. **Trigger:** hover or scroll into view, once per element.
- **Timing [RECOMMENDED]:** total 0.5–0.9s; characters resolve left-to-right, each cycling random glyphs every 30–50ms; easing n/a (stepped). Delay: none; stagger across a nav list 0.05s. Glyph cycling is the rhythm.
- **GSAP sketch:**
```js
// sketch: manual scramble (no plugin assumed)
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&@$';
function scramble(el){ const target = el.dataset.text; let frame = 0;
  const id = setInterval(() => { frame++;
    el.textContent = [...target].map((c,i) =>
      i < frame/2 ? c : glyphs[Math.random()*glyphs.length|0]).join('');
    if (frame/2 >= target.length){ clearInterval(id); el.textContent = target; } }, 40); }
```
- **CSS-only:** not possible; fallback is plain text (fine).
- **Figma:** no equivalent; show final state, annotate behaviour.
- **Mobile:** scroll-trigger once; no hover version. **Reduced motion:** final text only.
- **Performance:** monospace or fixed-width container to avoid layout jitter; clear intervals on leave. **Not when:** brand is warm/human/luxury, text is long, or user might copy the label mid-scramble.

### 10. Marquee — text ribbon

- **Purpose:** kinetic brand strip: services, claims, place names, tour dates. Never filler. **Trigger:** always looping; pause off-screen and on hover if it contains links.
- **Timing [RECOMMENDED]:** duplicated track, `xPercent: -50`, linear, 20–40s per loop by type size (giant type slower). Curved variant: SVG textPath. Stagger/delay n/a.
- **GSAP sketch:**
```js
// sketch: seamless loop, speed tied to track width
gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 28, repeat: -1 });
```
- **CSS-only:** `@keyframes marquee { to { transform: translateX(-50%); } }` with duplicated content — fully feasible, prefer CSS.
- **Figma:** two frames offset by one repeat width, Smart Animate linear, loop in prototype settings.
- **Mobile:** same loop, smaller type, ensure it doesn't cause horizontal overflow. **Reduced motion:** static strip (show one copy, wrap if needed).
- **Performance:** transform only; `aria-hidden` on duplicate; pause via IntersectionObserver. **Not when:** content is essential reading, links inside can't be paused, or page already has an ambient loop in the same viewport.

### 11. Marquee — logo / image strip

- **Purpose:** social proof or visual rhythm without a static logo wall. **Trigger:** loop, pause on hover.
- **Timing [RECOMMENDED]:** 30–50s per loop (logos need reading time), linear; grayscale → colour on hover 0.3s. Direction can reverse per row if two rows. Stagger/delay: none — continuous loop; duplicate track offset exactly 50%.
- **GSAP sketch:**
```js
// sketch: same loop as text marquee; hover slows via timeScale
const tween = gsap.to('.logo-track', { xPercent: -50, ease: 'none', duration: 40, repeat: -1 });
track.addEventListener('mouseenter', () => gsap.to(tween, { timeScale: 0.2, duration: 0.4 }));
```
- **CSS-only:** keyframes translateX(-50%); hover `animation-play-state: paused` (abrupt stop — acceptable) or transition on a wrapper.
- **Figma:** offset frames + Smart Animate linear loop.
- **Mobile:** keep loop; logos ≥80px wide to stay legible. **Reduced motion:** static wrapped grid.
- **Performance:** optimised logo files, fixed heights to prevent shift; duplicate `aria-hidden`. **Not when:** logos are contractual proof needing equal prominence, or fewer than 5 logos (use a static row).

### 12. Magnetic button

- **Purpose:** CTA leans toward the cursor; tactility and intent signalling. **Trigger:** pointer within ~1.5× button size, desktop fine-pointer only.
- **Timing [MEASURED Two26]:** pill follows 35% of pointer distance from centre, label/arrow 15%, fill circle scales ×10; leave returns `elastic.out(1.1, 0.4)`. [RECOMMENDED] cap translation 12–20px; follow via quickTo 0.3–0.4s `power3.out`. Stagger/delay: label lags pill by design (15% vs 35% follow); no entrance stagger.
- **GSAP sketch:**
```js
// sketch: quickTo follow, elastic release
const xTo = gsap.quickTo(btn, 'x', { duration: 0.4, ease: 'power3' });
btn.addEventListener('pointermove', e => { const r = btn.getBoundingClientRect();
  xTo(gsap.utils.clamp(-16, 16, (e.clientX - (r.left + r.width/2)) * 0.35)); });
btn.addEventListener('pointerleave', () =>
  gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1.1, 0.4)' }));
```
- **CSS-only:** not possible (needs pointer tracking); fallback fill-wipe hover.
- **Figma:** hover variant offset toward cursor is not prototypable; show fill state only.
- **Mobile:** disabled; plain tap state. **Reduced motion:** disabled; fill hover only.
- **Performance:** quickTo reuses tweens; one magnetic element per viewport. Focus-visible must match hover fill. **Not when:** button is in a form, toolbar, or dense UI; luxury restraint (≤6px or none); multiple adjacent CTAs competing.

### 13. Custom cursor variants

- **Purpose:** cursor that teaches — grows into a label ("Drag", "View", arrow) over interactive zones. **Trigger:** pointer over deck/gallery/list; global dot variant follows everywhere.
- **Timing [MEASURED Two26 deck cursor]:** follow quickTo 0.15s, grow 0.3s `back.out(2)`, flip 180° in 0.25s between halves, leave 0.2s. [RECOMMENDED] global dot: 8px → 64px labelled disc, lerp 0.15–0.2; blend-mode variant: `mix-blend-mode: difference` disc scaling 1→3 on links. Stagger/delay: none — follow lag (quickTo) replaces stagger.
- **GSAP sketch:**
```js
// sketch: labelled cursor following with lag
const xTo = gsap.quickTo(cursor, 'x', { duration: 0.15, ease: 'power3' });
const yTo = gsap.quickTo(cursor, 'y', { duration: 0.15, ease: 'power3' });
window.addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); });
```
- **CSS-only:** not possible for follow; `cursor: url(...)` custom image is the static alternative.
- **Figma:** static cursor mock in frames; annotate states.
- **Mobile:** none — restore native behaviour; hide custom element on coarse pointers. **Reduced motion:** no lag follow; native cursor only.
- **Performance:** transform-only, `pointer-events: none`; never hide native cursor globally without a clear replacement. **Not when:** form-heavy, dashboard, accessibility-critical, or cursor would obscure text being read.

### 14. Hover image reveal — list with floating preview

- **Purpose:** index/list rows (projects, services, menu items) reveal a floating image that follows the pointer. **Trigger:** row hover, desktop only.
- **Timing [RECOMMENDED]:** preview scale 0.85 + rotate −3° → 1/0°, opacity 0→1, 0.45s `power3.out`; follow lerp 0.1; image swap crossfade 0.25s; row title x-shift 12px 0.35s. Stagger n/a.
- **GSAP sketch:**
```js
// sketch: one preview element, swap image per row
const xTo = gsap.quickTo(preview, 'x', { duration: 0.5, ease: 'power3' });
rows.forEach(row => row.addEventListener('mouseenter', () => {
  previewImg.src = row.dataset.img;
  gsap.to(preview, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.45, ease: 'power3.out' }); }));
```
- **CSS-only:** per-row absolutely-positioned image shown on `:hover` with transition — no follow, still effective.
- **Figma:** hover variant per row with image layer visible, Smart Animate 300ms.
- **Mobile:** show thumbnail inline in each row; never hide names/prices behind hover. **Reduced motion:** static thumbnails.
- **Performance:** preload preview images; single element reused; transform-only follow. **Not when:** list is long/dense (preview becomes noise), images are low quality, or rows are primary navigation for keyboard users without focus equivalent.

## Detail Files

- `references/motion-recipes.md` — universal rules, easing/duration/stagger, Two26 measured timings, budget/60fps, Lenis and reduced-motion patterns, recipe index and checklist; open with `muse.read` before choosing any animation.
- `references/motion-recipes-load-type-pointer.md` — full recipes 1–14; open with `muse.read` before building smooth scroll, preloaders, type reveals, marquees, magnetic, cursor or hover list.
- `references/motion-recipes-scroll-components.md` — full recipes 15–25; open with `muse.read` before building image clip, section reveal, accordion/FAQ, tabs, slider, deck, pin, horizontal, parallax or counters.
- `references/motion-recipes-transitions-surfaces.md` — full recipes 26–36; open with `muse.read` before building page transitions, elastic footer, bento glow, tilt, progress, theme, colour shift or form micro-interactions.
- `references/motion-recipes-overlays-product-drag.md` — full recipes 37–47; open with `muse.read` before building menu, modal, lightbox, product, stacking cards, SVG draw, gradient/shader, 404, toast, skeleton or drag.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
