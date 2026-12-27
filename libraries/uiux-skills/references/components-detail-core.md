# Components detail — navigation, hero, buttons and cards (1–7)

Full anatomy, variants, states, responsive behaviour, motion, accessibility, content rules and pitfalls for 1–7. Open this when building navigation, a hero, buttons, or project, product, blog or team cards. The condensed index and universal rules are in [components-library.md](components-library.md); motion durations and easings are in [motion-recipes.md](motion-recipes.md). Values marked **Recommended spec** are starting points to tune per brand, not measurements.

## 1. Navigation / header

- Anatomy: logo or wordmark, 3–6 primary links, one primary CTA, optional secondary action (sign in, phone, search, cart), mobile menu trigger.
- Variants: **minimal** (logo left, links centre or right, CTA pill; best default); **mega menu** (full-width panel with grouped links, featured card and image; for catalogues with 15+ destinations); **floating pill** (detached rounded bar inset from edges, glass or solid, shrinks on scroll; playful and product brands); **side nav** (fixed left rail with vertical links and progress; portfolios, docs, long case studies); **split nav** (links either side of centred logo; fashion and hospitality); **transparent-over-hero** that solidifies after the hero.
- States: link hover underline draw or pill fill, current-page indicator that is not colour alone, CTA hover fill sweep, scrolled state with reduced height and border or shadow, menu trigger open/closed, focus-visible ring on every link.
- Responsive: below tablet, collapse to logo + CTA + menu trigger; never shrink links to unreadable size or hide the CTA inside the menu when conversion matters. Side nav becomes top bar plus overlay.
- Motion: hide on scroll down, reveal on scroll up is optional and must not fight anchor jumps; height and background transition 0.3–0.45s power2.out. Mega panel fades and rises 8–16px in 0.35s. See motion-recipes: section reveal, magnetic button for the CTA only.
- Accessibility: semantic header and nav landmarks, aria-label distinguishing primary from footer nav, aria-expanded and aria-controls on menu triggers, skip-to-content link before the nav, keyboard order matches visual order, mega menu opens on focus as well as hover and closes on Escape returning focus to trigger.
- Content rules: link labels are destinations, not slogans (Work, Pricing, About). One CTA verb repeated site-wide. Phone numbers are tappable links.
- Pitfalls: two competing CTAs, transparent nav over busy imagery with no scrim, mega menu with 40 equal links, sticky nav eating 20% of a small viewport, logo linking nowhere.

## 2. Hero

- Anatomy: micro-label or proof badge, headline, supporting line, primary CTA, quiet secondary action, proof strip or visual, scroll cue only if the next section is not obvious.
- Headline formula: outcome plus fear removal plus proof, in the audience's words. Recommended spec: display type fluid between roughly 40px mobile and 96–160px desktop, line-height 0.95–1.05, measure under about 14 words.
- Variants, pick one primary and do not stack two:
  - **a. Split:** copy left, product or portrait right, proof under copy. Safest for SaaS, services, booking. Risk: generic if the visual is stock.
  - **b. Centred type:** giant centred headline, CTA below, visual peeking from the bottom edge. Confident, minimal, needs a strong claim.
  - **c. Full-bleed image:** photography fills the viewport, type over a scrim or in a solid panel. Hospitality, real estate, fashion. Check contrast at every crop.
  - **d. Video hero:** muted loop or product film with poster frame, headline over or beside. Pause off-screen, respect reduced motion, never autoplay sound.
  - **e. 3D object:** product or abstract object as focal point, type around it, optional drag to orbit. Only when orbiting or configuring is the point; fake with cut-outs first.
  - **f. Editorial:** oversized serif or condensed type, index numbers, hairlines, asymmetric image collage. Studios, magazines, portfolios.
  - **g. Product float:** cut-out product over a giant word, floating ingredient or feature cards at three depths, anchored shadow. Commerce and food and beauty.
  - **h. Marquee hero:** headline plus a moving ribbon of services, claims or place names crossing the hero. Energy without more copy; ribbon content must be real.
  - **i. Bento hero:** headline cell plus proof, image, stat and CTA cells in one grid. Product and platform stories with many small proofs.
  - **j. Minimal luxury:** one word or short line, one image, vast negative space, quiet CTA. Restraint is the flex; prices and actions still findable.
  - **k. Name hero (bonus):** person's name at 12–18vw with portrait layered between type lines. Portfolios and personal brands.
- States: CTA hover/focus/active, secondary link underline, video play-pause control visible, badge is not a fake link, loading state shows poster and headline before video.
- Responsive: single column, headline first, CTA full-width or thumb-reachable, visual below or behind with scrim; remove parallax layers, keep device, proof and CTA. Never let the visual push the CTA below two viewport heights on mobile.
- Motion: one hero moment only — headline line-mask reveal (motion-recipes: headline line-mask reveal, 0.7–0.95s, stagger 0.08–0.14s), then badge pop, then visual settle. Total intro under about 2 seconds. No bounce on prices or body copy.
- Accessibility: one h1, headline is real text not baked into image, alt text describes the visual's job, video has pause control and no essential information only in motion, CTA labels say what happens next.
- Content rules: specific over clever; name the audience or outcome; proof near the CTA with names or labelled numbers; reassurance line only if true.
- Pitfalls: headline that could belong to any competitor, two equal CTAs, stock hero image, type over faces, 10MB video, scroll cue pointing at nothing, clever wordplay with no offer.

## 3. Buttons and links

- Anatomy: label, optional icon or arrow, optional reassurance microcopy beneath primary buttons in hero and pricing.
- Variants: **magnetic pill** (desktop pointer attraction, label moves less than shell; playful and agency brands); **arrow slide** (arrow translates or swaps on hover, label shifts); **fill sweep** (background fills from one edge or a circle scales up, text colour flips); **outline to solid**; **text link with underline draw**; **icon button** (search, cart, close, play) always with an accessible name; **split button** only for genuine dual actions.
- States: hover, focus-visible matching hover, active pressed scale 0.97–0.99, disabled with reduced opacity plus not-allowed cursor and a reason nearby when it matters, loading with spinner and label change (Sending, Adding) while keeping width stable, success confirmation state before resetting.
- Responsive: full-width primary buttons in mobile hero, forms and sticky bars; magnetic and cursor effects off on touch.
- Motion: Recommended spec hover transition 0.25–0.4s power2.out; magnetic follow capped at 12–20px translation, return with elastic only on playful brands (motion-recipes: magnetic button). Arrow slide 0.3s.
- Accessibility: real button element for actions, link element for navigation; aria-disabled pattern only when the reason must be discoverable; loading state announced with aria-live or aria-busy; icon-only buttons labelled.
- Content rules: verb plus object (Book a call, Add to cart, See pricing). Never Click here or Submit when a specific verb exists. One primary style per page section.
- Pitfalls: whole card and button both competing, disabled button with no explanation, loading state that allows double submit, hover-only arrow meaning.

## 4. Project / case-study card

- Anatomy: image or video thumb, index number, title, category or sector, one result line, year, arrow affordance.
- Variants: large editorial card with image mask reveal; list row with hover image preview following cursor (desktop enhancement only); alternating offset grid; horizontal scroll strip; polaroid or taped card for playful studios.
- States: hover image scale 1.05–1.1 inside mask or second image wipe, title underline, arrow pill pops; focus-visible shows the same; loading uses aspect-ratio box so layout does not jump.
- Responsive: title, category and result always visible without hover; list rows become stacked cards; hover preview disabled on touch.
- Motion: image mask reveal 0.9–1.2s expo.out with inner scale settling from 1.25 (motion-recipes: image mask reveal); stagger cards 0.06–0.1s.
- Accessibility: whole card link with one accessible name combining title and category, image alt describes the work, result numbers are text not image-only.
- Content rules: result or scope line on every card (revenue, time saved, units sold, or honest scope). Four strong projects beat ten weak ones. Label concept work.
- Pitfalls: pretty screens with no context, hover-only titles, identical card sizes for flagship and minor work, linking to a dead or empty case page.

## 5. Product card

- Anatomy: product image, badge slot, name, variant or size hint, rating, price with compare-at price if genuine, quick-add action.
- Variants: grid card; editorial card with giant flavour or colour word behind product; list row for replenishment; bundle card with contents list; sold-out and coming-soon states as designed variants.
- States: hover second angle or colourway preview, quick-add reveals on hover but is always reachable by focus and visible on touch, selected variant ring, out-of-stock disabled with notify option, loading skeleton matching card shape.
- Responsive: two columns minimum on most phones for commerce, price and name never truncated into meaninglessness, quick-add becomes a clear button not a tiny icon.
- Motion: mask reveal on scroll, hover scale subtle 1.03–1.06, variant colour transition 0.6–0.9s when the whole card recolours. No bounce on price.
- Accessibility: price announced with currency, rating has text equivalent, quick-add label names the product, colour variants named not just swatched.
- Content rules: price visible without interaction; discount only against a real previous price; reviews count shown with rating.
- Pitfalls: lifestyle photo hiding the product, fake compare-at prices, hover-only add button, variant change breaking text contrast.

## 6. Blog / article card

- Anatomy: cover image, category micro-label, title, one-line summary, author or date, read time.
- Variants: featured wide card; standard grid card; text-only index row with hairlines; numbered list for series.
- States: hover image scale and title underline, focus-visible parity, visited state optional for resource hubs.
- Responsive: summary may drop on small screens, title and category never do.
- Motion: section reveal stagger; image inner scale on hover 0.5–0.7s.
- Accessibility: heading level fits page outline, date in a time element, whole-card link named by title.
- Content rules: title states the takeaway, summary adds information rather than repeating the title, dates honest and updated dates labelled.
- Pitfalls: stock covers unrelated to content, clickbait titles the article does not pay off, hiding author and date on advice content.

## 7. Team / person card

- Anatomy: portrait, name, role, one proof line (specialism, years, notable work), optional social or contact link.
- Variants: grid card; editorial list with portrait reveal on hover; founder feature card larger than the rest; advisor row with logos of affiliations only if true.
- States: hover second portrait or colour-to-mono flip, focus parity, link states on contact actions.
- Responsive: name and role always visible; hover portraits never required to identify someone.
- Motion: mask reveal, gentle parallax inside portrait, no bounce on names.
- Accessibility: alt text names the person and role, links labelled with the person's name.
- Content rules: real people, current roles, consent for photos; proof line specific instead of passionate-about filler.
- Pitfalls: stock team photos, departed staff still listed, roles inflated, every card identical weight when leadership should lead.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
