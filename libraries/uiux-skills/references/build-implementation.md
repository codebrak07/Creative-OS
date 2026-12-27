# Build and Implementation

> Labelling: **[OBS-Ayzz]** = observed Ayzz/ZzStudio stack or stance. **[REC]** = recommended implementation for this skill. Code is syntactically plausible starting code labelled by stack; verify versions, licences and APIs at build time. Do not claim [REC] code was used on his shipped sites unless marked [LIVE] in breakdown.

## 0. Principles

- Fake 3D first (cut-outs, masks, shadows, scale, rotation, colour change); real 3D only when user must orbit/configure or world is product. [OBS-Ayzz]
- Design finished frame first, animate backwards to before-states. [OBS-Ayzz]
- Final states in CSS so content visible if JS fails or motion reduced. [SKILL.md / REC]
- Load only animation plugins actually called; pause off-screen video/canvas/loops. [REC; Two26 loaded unused plugins per teardown — do not copy]
- One hero moment + one scroll signature; micro-interactions quiet. [SKILL.md]
- Performance with judgement: Ayzz stance is developers aim Lighthouse performance >80, ~70 acceptable, perceived speed/media over raw score. [OBS-Ayzz self-reported stance — label his, not a universal pass mark]

## 1. Stack decision tree [OBS-Ayzz platform rule + REC]

Ask first: Who edits after launch? Commerce? Custom interaction? Content volume? Team skills? Budget/maintenance owner?

### 1.1 Muse artifact space [REC, this environment]
- Use when: Aalekh/user asks for website/space/landing/portfolio in chat, wants preview/share, no client CMS/commerce backend specified.
- Build with artifact tools, apply this skill inside build; hand-code HTML/CSS/JS inside artifact where allowed.
- Limits to state: not a client-owned CMS, not production e-commerce checkout, forms/analytics need explicit wiring; export/hand-off path if client needs own hosting.
- Default for concept, portfolio, campaign, award-style one-pager, redesign demo.

### 1.2 Hand-coded HTML/CSS/JS [REC]
- Use when: single/few pages, maximum motion control, no CMS, performance critical, developer maintains.
- Stack: semantic HTML + CSS tokens/custom properties + vanilla JS modules + GSAP/ScrollTrigger + Lenis. Optional Vite for bundling.
- Avoid when: client must edit weekly, many pages/blog, commerce inventory.

### 1.3 Next.js / React (or Astro) [OBS-Ayzz: custom React/Node for complex animation/interaction + content control]
- Use Next/React when: app-like interaction, configurator, dashboard marketing + product, i18n, API/CRM, component reuse, R3F.
- Use Astro [REC] when: content/marketing site, islands of motion, SEO/performance priority, less client JS.
- Add headless CMS only if editing need proven; otherwise MDX/content files.
- Costs: hosting, dependency maintenance, CMS training, build pipeline ownership.

### 1.4 Webflow [OBS-Ayzz: most agency sites, ~90% claimed by him; GSAP layer on top]
- Use when: marketing site + CMS (work/blog), client editing, many animations/functionality, visual responsive control.
- Pattern: Webflow structure/CMS + custom code embeds for GSAP ScrollTrigger/SplitText-style masks/DrawSVG/Lenis/Barba transitions. [OBS/LIVE Two26 pattern]
- Watch: custom-code organisation per section, page weight, plugin licensing, export limits, form/CRM integrations, accessibility of interactions.
- Keep client editing intact: do not hard-code CMS content in embeds.

### 1.5 Framer [OBS-Ayzz: landing pages where client wants full control]
- Use when: landing page/portfolio, fast publish, client full control, built-in reveals sufficient + one custom moment.
- Avoid forcing award choreography tool fights; simplify motion hierarchy.

### 1.6 Shopify [OBS-Ayzz: e-commerce]
- Use when: real catalogue, checkout, payments, inventory, variants.
- Pattern: theme sections for product theatre, variant colour change, sticky purchase, reviews/FAQ; custom JS only where theme allows safely.
- Never fake checkout in artifact/hand-coded demo for real selling; label concept store.

### 1.7 WordPress [REC — not in Ayzz evidence; WordPress mentions 0 in deepening notes]
- Use when: client already on WP, editorial/blog heavy, plugin ecosystem required (membership, LMS, local SEO), host/maintenance in place.
- Pattern: block theme / page builder restrained + custom CSS/JS for motion; strict plugin budget, updates, security, backups.
- Avoid recommending WP as "Ayzz stack"; it is a client-constraint choice.

Decision shortcut:
```text
Selling real products? -> Shopify (or existing commerce)
Client edits CMS weekly + rich motion? -> Webflow
Landing/portfolio + client control, light motion? -> Framer
Complex interaction/app/configurator? -> Next/React (+R3F if 3D passes tree)
Content site, perf/SEO, dev maintained? -> Astro or hand-coded
Chat preview/concept/one-pager for user? -> Muse artifact space
Existing WP estate/editorial plugins? -> WordPress with maintenance plan
```

## 2. GSAP + Lenis setup [REC code, hand-coded / Webflow embed / Next client component]

Check current GSAP licence/plugins before commercial use; SplitText/DrawSVG availability has changed historically — verify, or use manual line wrappers / stroke-dashoffset fallback. [REC caution from breakdown]

### 2.1 Hand-coded HTML
```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
```
Versions illustrative; pin exact versions tested, add SRI where CDN supports it, self-host for production if policy requires.

```js
// main.js — hand-coded stack
gsap.registerPlugin(ScrollTrigger);
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let lenis = null;
if (!reduced && window.Lenis) {
  lenis = new Lenis({ duration: 1.35, wheelMultiplier: 0.95, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}
// Anchor links must work with/without Lenis
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -80 });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true });
  });
});
```
Ayzz live reference: Two26 Lenis duration 1.7s, touch 1.1s, wheel ×0.9 [LIVE/teardown] — heavy/floaty; [REC] start 1.2–1.4 and test anchors/modals/mobile Safari.

Modal/menu scroll lock:
```js
function lockScroll(lock) {
  if (lenis) lock ? lenis.stop() : lenis.start();
  document.documentElement.classList.toggle('is-locked', lock);
}
```

### 2.2 Next/React
```jsx
'use client';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.35 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); ScrollTrigger.getAll().forEach(s => s.kill()); };
  }, []);
  return null;
}
```
Use `gsap.context()` / `useGSAP` per component and revert on unmount; never run ScrollTrigger during SSR.

## 3. ScrollTrigger patterns [REC]

### 3.1 Section reveal once
```js
gsap.utils.toArray('[data-reveal]').forEach((el) => {
  if (reduced) return;
  gsap.fromTo(el, { y: 40, opacity: 0 }, {
    y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 82%', once: true }
  });
});
```
CSS final state visible; JS sets from-state only after confirming it can animate. Stagger children 0.06–0.1s.

### 3.2 Headline line-mask (manual, no SplitText dependency)
```html
<h1 class="lines"><span class="line"><span>Outcome without</span></span>
<span class="line"><span>the feared thing.</span></span></h1>
```
```css
.line{display:block;overflow:hidden}
.line>span{display:block;will-change:transform}
```
```js
if (!reduced) gsap.from('.line > span', { yPercent: 115, duration: 0.85,
  ease: 'back.out(1.4)', stagger: 0.12, delay: 0.15 });
```
Playful: back.out(1.2–1.7); luxury/finance/health/corporate: expo.out/power3.out. Keep accessible name intact; do not split body copy into chars.

### 3.3 Drawn brand line scrub (SVG stroke fallback)
```js
document.querySelectorAll('.brand-line path').forEach((path) => {
  const len = path.getTotalLength();
  gsap.set(path, { strokeDasharray: len, strokeDashoffset: reduced ? 0 : len });
  if (reduced) return;
  gsap.to(path, { strokeDashoffset: 0, ease: 'none',
    scrollTrigger: { trigger: path.closest('section'), start: 'top 70%', end: 'bottom 60%', scrub: 1.2 } });
});
```
Two26 services line scrub 1.2 from 70% viewport [LIVE]; generalise, do not copy stroke artwork.

### 3.4 Image clip reveal + inner scale, parallax
```js
gsap.utils.toArray('.media-reveal').forEach((wrap) => {
  const img = wrap.querySelector('img');
  if (reduced) return;
  gsap.fromTo(wrap, { clipPath: 'inset(100% 0 0 0)' },
    { clipPath: 'inset(0% 0 0 0)', duration: 1.05, ease: 'expo.out',
      scrollTrigger: { trigger: wrap, start: 'top 85%', once: true } });
  gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.05, ease: 'expo.out',
    scrollTrigger: { trigger: wrap, start: 'top 85%', once: true } });
});
```
Parallax max 3 speeds/section; scrub only lines/masks/image scale/footer; pinning: one section max, progress+skip, disable pin on mobile [REC].

### 3.5 Marquee, magnetic button, deck/FAQ
- Marquee: duplicated track, duplicate `aria-hidden="true"`, linear xPercent −50 loop, pause on hover if links, stop reduced-motion.
- Magnetic: desktop pointer only, pill follows ~35% distance / label ~15% [LIVE Two26 values], max 12–20px, elastic return, focus = hover state, never touch.
- Deck/FAQ: keyboard arrows/buttons, swipe, indicators clickable, aria-expanded/controls, text in DOM, reduced-motion fade. Improve on Two26 stumbles flagged in teardown.

## 4. Three.js / React Three Fiber minimal + fallback [REC]

Use only after 3D decision tree: orbit/configure, or world is product. Otherwise fake 2D / pre-rendered video.

### 4.1 Vanilla Three.js hero (hand-coded)
```html
<div class="hero-3d" data-3d>
  <img src="/hero-poster.avif" alt="[Product] hero" width="1600" height="1000">
  <canvas aria-hidden="true"></canvas>
</div>
```
```js
import * as THREE from 'three';
const wrap = document.querySelector('[data-3d]');
const canvas = wrap.querySelector('canvas');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced && window.WebGLRenderingContext) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100); camera.position.z = 6;
  const mesh = new THREE.Mesh(new THREE.TorusKnotGeometry(1.2, 0.36, 160, 24),
    new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.1 }));
  scene.add(mesh, new THREE.AmbientLight(0xffffff, 1.2));
  const key = new THREE.DirectionalLight(0xffffff, 2); key.position.set(3, 4, 5); scene.add(key);
  let visible = true;
  new IntersectionObserver(([e]) => visible = e.isIntersecting).observe(wrap);
  function resize(){ const r = wrap.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();
  renderer.setAnimationLoop((t) => { if (!visible) return;
    mesh.rotation.y = t * 0.00025; mesh.rotation.x = Math.sin(t * 0.0004) * 0.18;
    renderer.render(scene, camera); });
  wrap.classList.add('is-3d-ready'); // CSS fades poster out only now
}
```
Fallback rules: poster image is LCP/SEO/a11y content; canvas aria-hidden unless interactive controls labelled; pause off-screen; DPR cap 1.5–2; mobile simplify geometry/textures; handle context loss by showing poster; dispose geometries/materials/renderer on route change.

### 4.2 R3F sketch (Next/React)
```jsx
'use client';
import { Canvas } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import { Suspense } from 'react';
export function Hero3D(){ return (
  <div className="hero-3d">
    <img src="/hero-poster.avif" alt="[Product] hero" />
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0, 6], fov: 40 }} aria-hidden="true">
      <Suspense fallback={null}><Float speed={1.4} rotationIntensity={0.35}>
        <mesh><torusKnotGeometry args={[1.2, 0.36, 160, 24]} />
        <meshStandardMaterial roughness={0.35} /></mesh></Float>
      <Environment preset="city" /></Suspense>
    </Canvas></div>); }
```
Dynamic-import with `ssr:false`, poster first; do not block headline/CTA on model load. GLB: compress (Draco/meshopt where supported), texture ≤2048 hero, preload only if hero-critical.

AI-generated 3D note: Ayzz promoted image-to-3D (Tripo) workflow in 2026 [OBS]; still clean mesh/materials, check rights/licence, fallback poster, performance budget.

## 5. Spline embed rules [REC; Spline in Ayzz recommended toolbox OBS]

- Use for: designer-built 3D scene, orbit object, quick prototype-to-production where code 3D is overkill.
- Embed via official viewer/iframe or `@splinetool/runtime`; lazy-load below fold / on idle for hero-adjacent, poster behind.
- Rules: fixed aspect container (no CLS), `title` on iframe, pointer events only where interaction intended (do not trap scroll on mobile), pause/hide off-screen where API allows, reduced-motion = poster/static.
- Performance: scene file + runtime count toward budget; test mid Android; if LCP suffers, replace with video sequence/poster.
- Rights: confirm asset/font/model licences inside scene; remove Spline watermark only per plan terms.

## 6. Image and video optimization [REC; Evermark AVIF/MP4 observed LIVE]

- Formats: AVIF first, WebP fallback, JPEG/PNG only where needed; SVG for icons/strokes/logos.
- Responsive: `srcset`/`sizes`, width/height or aspect-ratio on every media (CLS), hero preload + `fetchpriority="high"`, below-fold `loading="lazy"` + `decoding="async"`.
```html
<picture>
  <source type="image/avif" srcset="/hero-800.avif 800w, /hero-1600.avif 1600w" sizes="100vw">
  <source type="image/webp" srcset="/hero-800.webp 800w, /hero-1600.webp 1600w" sizes="100vw">
  <img src="/hero-1600.jpg" alt="[Specific alt]" width="1600" height="1000" fetchpriority="high">
</picture>
```
- Budgets [REC starting points]: hero image ≤300KB, initial page ≤2.5MB, video loop ≤3MB with poster, fonts ≤150KB subset. Two26 ~10.7MB page criticised [LIVE teardown] — copy look, not weight.
- Video: muted, playsinline, loop, poster frame, WebM+MP4, no audio autoplay, pause off-screen/reduced-motion/data-saver, captions/transcript if speech.
- Expand one strong product image into colourways/scenes/loops when assets thin [OBS-Ayzz]; check AI asset rights, hands/text artefacts, brand accuracy.
- Art direction mobile crop separate from desktop; do not shrink giant type into illegibility.

## 7. Font loading [REC]

- Pair display + neutral workhorse + tracked micro-label [OBS-Ayzz roles]; subset, variable font where useful, max 2 families / needed weights.
```css
@font-face{font-family:'Display';src:url('/fonts/display-var.woff2') format('woff2');
  font-weight:500 800;font-display:swap;font-style:normal}
```
```html
<link rel="preload" href="/fonts/display-var.woff2" as="font" type="font/woff2" crossorigin>
```
- `font-display: swap` (or optional for non-critical), preload only hero-critical font, system fallback metric-matched (`size-adjust` where tuned) to limit CLS.
- Self-host where licence allows; Google/Fontshare etc. check privacy/performance; never load full family for one weight.
- Fluid type: hero `clamp(3.5rem,11vw,10rem)` lh 0.9–1.0; section `clamp(2.5rem,6vw,5.5rem)`; body 16–18px lh 1.5–1.65, measure ≤65ch. [OBS/INF breakdown]

## 8. Responsive breakpoints and fluid design [REC]

- Mobile-first CSS; breakpoints by content break, common starting points: 480 / 768 / 1024 / 1280 / 1440. Webflow/Framer breakpoints follow platform — test actual.
- Fluid: container `min(92vw, 1600px)`, margins 4–6vw, section padding clamp(64px,10vw,160px), grid gap clamp(16px,2.5vw,32px).
- Mobile edit: remove layers, keep device/proof/CTA; headline 13–15vw, object below CTAs, proof wraps, marquee remains. [OBS/INF]
- Touch targets ≥44×44px, no hover-only names/prices/results, sticky CTA does not cover content.
- Test 320px width, landscape phone, tablet, ultrawide; `100svh` hero with next-section peek; avoid `100vh` mobile jump.
- Container queries for cards/components reused in different columns where supported, with fallback.

## 9. Accessibility WCAG checklist implementation [REC]

Target WCAG 2.2 AA as recommended baseline; a11y minor theme in Ayzz evidence — good practice addition, not his central claim.
- [ ] Semantic landmarks header/nav/main/footer, one H1, heading order, skip link
- [ ] Contrast body ≥4.5:1, large ≥3:1, UI/focus ≥3:1; check every colour-variant/gradient state
- [ ] Keyboard: all interactive reachable/operable, visible focus, logical order, no trap, Esc closes modal/menu, focus returns
- [ ] Deck/carousel/accordion: buttons, aria-expanded/controls/selected, arrow keys where pattern expects, indicators labelled
- [ ] Alt text, decorative empty, SVG title/aria-hidden correctly, canvas fallback text
- [ ] Forms: labels, hints, errors describedby, required in text, autocomplete attributes
- [ ] Reduced motion: disable Lenis, loops, parallax, magnetic, bounce, stretch; fade/instant; autoplay video paused
- [ ] Motion safety: no flashing >3/sec, pause moving marquee/carousel, target size, dragging alternative (click/keyboard)
- [ ] Zoom 200–400% reflow, text spacing, orientation not locked
- [ ] Language attribute, page title unique, link purpose clear, status messages aria-live for form success
- Test with keyboard only, screen reader smoke test, axe/Lighthouse a11y as floor not proof.

## 10. Performance, Lighthouse, Core Web Vitals [REC + OBS-Ayzz stance]

- Ayzz stance labelled his: aim Lighthouse performance >80, ~70 acceptable for rich media, perceived speed over score. [OBS-Ayzz]
- [REC] Engineering targets (field/lab, verify current thresholds at build): LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile; lab Lighthouse Performance ≥85 mobile for marketing, ≥80 award-rich with documented trade-off, Accessibility/Best Practices/SEO ≥95.
- LCP: preload hero, compress, server response/CDN, font swap, no loader blocking paint, poster for 3D/video.
- CLS: dimensions/aspect-ratio, font fallback metrics, reserve marquee/deck height, no late banner injection.
- INP: break long JS tasks, defer non-critical, passive listeners, transform/opacity animation only, will-change sparingly.
- Measure: Lighthouse mobile+desktop, WebPageTest/field CrUX where available, slow 4G + mid Android, before/after asset changes. Report score with device/network/date; never claim score without run.

## 11. Testing matrix [REC]

| Dimension | Minimum |
|---|---|
| Browsers | Chrome, Safari (macOS+iOS), Firefox, Edge; Samsung Internet if audience warrants |
| Devices | iPhone Safari, mid Android Chrome, tablet, laptop 1280, desktop 1440+, ultrawide |
| Input | Mouse, touch, keyboard only, reduced-motion, zoom 200% |
| Network | Fast, slow 4G throttle, offline/no-JS fallback, data-saver |
| States | Logged in/out if relevant, form error/success, empty search, 404, colour variants |
| Content | Long headline, missing image, CMS empty, translated/long words, price extremes |
- Visual regression screenshots hero/sections/footer per breakpoint; check Lenis anchors, modal lock, pinning, Safari address-bar resize.
- Analytics/SEO staging check; form delivers to CRM/inbox; spam protection does not block real leads.

## 12. Deployment and hosting [REC]

- Hand-coded/Astro/Next: static/SSR host with CDN, HTTPS, HTTP/2+, compression (Brotli/gzip), cache headers (immutable hashed assets, short HTML), preview deploys, rollback.
- Webflow/Framer/Shopify/WordPress: platform hosting, custom domain, SSL, redirects from old URLs, staging/password where available.
- DNS/email records untouched without owner approval; www/non-www canonical redirect; trailing-slash consistency.
- Env vars/secrets in host secret store, never repo/client JS; separate staging/production analytics and forms.
- Launch: sitemap submitted, Search Console, analytics verified, uptime/error monitoring, backups (WP/CMS), 404 logging.

## 13. Analytics and technical SEO [REC]

- Title/meta/OG/schema per copy file §13; canonical, robots, sitemap, hreflang if multilingual, structured data validated.
- Analytics consent mode where required; events per copy file §14; test in staging/debug view.
- Performance/SEO conflict rule: hero copy/proof in HTML text, not only image/canvas/video.
- Redirect map for redesign, internal links updated, image filenames/alt descriptive.

## 14. Security basics for forms [REC]

- HTTPS everywhere; server-side validation + sanitisation; output encoding (XSS); CSRF token for state-changing forms where framework requires.
- Spam: honeypot + rate limit + CAPTCHA/Turnstile only as needed (a11y/privacy trade-off); do not block assistive tech.
- File uploads: type/size limits, virus scan, private storage, random names; never execute uploads.
- Secrets/API keys server-side only; least-privilege CRM/webhook tokens; rotate if exposed.
- Privacy: collect minimum fields, retention stated, consent, data-subject contact, processor list in policy.
- Headers where host allows: CSP (test GSAP/fonts/analytics), X-Content-Type-Options, Referrer-Policy, Permissions-Policy; HSTS after HTTPS verified.
- Dependencies: pin, audit, update; WP/plugins/themes auto-update policy + backups.

## 15. Maintenance [REC]

- Monthly: uptime, form test, analytics check, CMS/plugin updates, broken links, Search Console issues.
- Quarterly: Lighthouse/CWV, a11y smoke, content/proof refresh (stats dates, testimonials consent), asset/link audit.
- Per campaign: OG image, landing copy, event tracking, A/B test cleanup (remove losing variant code).
- Ownership doc: domains, hosting, CMS, analytics, fonts/licences, GSAP/Spline/asset licences, who can edit, backup location.
- Hand-off: editing guide/video walkthrough [OBS-Ayzz async Loom pattern], design tokens, motion spec, placeholder list cleared.

## 16. Build QA gate [REC]

- [ ] Stack choice justified by editor/commerce/interaction, not habit
- [ ] No-JS and reduced-motion content visible and operable
- [ ] Hero LCP asset compressed/preloaded; total weight budgeted
- [ ] Only used GSAP plugins loaded; off-screen loops paused
- [ ] Keyboard, focus, contrast, labels, alt, heading order pass
- [ ] Mobile layers edited, CTA/proof/price not hover-only
- [ ] Forms deliver, errors recoverable, spam/security basics on
- [ ] Analytics, canonical, sitemap, OG, redirects verified staging
- [ ] Lighthouse/CWV measured and reported with conditions

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
