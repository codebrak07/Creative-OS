# Components detail — interaction and commerce (15–28)

Full anatomy, variants, states, responsive behaviour, motion, accessibility, content rules and pitfalls for components 15–28. Open this when building a modal, menu overlay, slider, gallery, stats, logo cloud, process steps, CTA or announcement bar, toast, search, cart, product page or comparison table. The condensed index and universal rules are in [components-library.md](components-library.md); motion durations and easings are in [motion-recipes.md](motion-recipes.md). Values marked **Recommended spec** are starting points to tune per brand, not measurements.

## 15. Modal / dialog

- Anatomy: overlay scrim, panel with heading, content, primary and cancel actions, close button.
- Variants: **confirmation** (destructive or committing action); **quick view** (product or project preview); **lead capture** (only after user intent, never timed ambush); **media modal** (video or image); **sheet** sliding from bottom on mobile.
- States: open and closing transitions, loading content, error inside modal without losing context, focus trapped while open.
- Responsive: full-screen or bottom sheet on small screens, panel max-height with internal scroll, actions sticky at panel bottom.
- Motion: scrim fade 0.3s, panel rise and scale 0.98 to 1 in 0.35–0.45s power3.out; close reverses faster. Stop background smooth scroll while open.
- Accessibility: dialog role with aria-modal, labelled by heading, focus moves in on open and returns to trigger on close, Escape closes, background inert.
- Content rules: heading states the decision, primary button repeats the action verb, cancel is a real option with equal clarity.
- Pitfalls: modal on page load, modal inside modal, close button as the only exit with no Escape, form data lost on accidental scrim click.

## 16. Menu overlay (full-screen navigation)

- Anatomy: oversized link list, secondary links, contact or CTA block, close control, optional image or device artwork.
- Variants: **full-screen takeover** with staggered giant links; **side drawer**; **split overlay** with image panel changing per link hover; **bottom sheet menu** on mobile apps-style sites.
- States: link hover shifts or fills, current page marked, trigger toggles to close icon, focus trapped while open.
- Responsive: links sized to fit without scroll on common phones, CTA and contact visible without scrolling where possible.
- Motion: panel clip or slide 0.5–0.7s expo.out, links stagger 0.05–0.08s line-mask style (motion-recipes: headline line-mask reveal). Reduced motion: fade.
- Accessibility: same dialog rules as modal, aria-expanded on trigger, Escape closes and returns focus, background content inert and not scrollable.
- Content rules: same labels as desktop nav, one CTA, contact shortcut included; overlay is not a second sitemap with different names.
- Pitfalls: menu that only works with hover imagery, links animating so long the menu feels locked, scroll bleed behind overlay.

## 17. Slider / carousel

- Anatomy: viewport track, slides, prev/next controls, position indicator, optional caption and progress.
- Variants: **hero slider** (use sparingly, one message usually wins); **work or product rail** with partial next slide visible; **testimonial slider**; **logo or image strip**; **drag gallery** with cursor label teaching drag.
- States: dragging with grab cursor, disabled ends when not looping, autoplay paused on hover, focus and interaction, loading placeholders with fixed aspect ratio.
- Responsive: swipe native-feeling, one slide plus peek on mobile, controls at least 44px and not overlapping slide CTAs.
- Motion: slide transition 0.6–0.9s expo.out or drag with momentum and snap; autoplay interval at least 5s with pause control. Reduced motion: no autoplay.
- Accessibility: region with aria-roledescription carousel, slides grouped and labelled (2 of 5), controls labelled, keyboard arrows work when slider focused, off-screen slides not focusable, autoplay pausable.
- Content rules: first slide carries the main message alone; every slide earns its place; captions name what is shown.
- Pitfalls: auto-rotating hero hiding the offer, dots as the only navigation, slider for content users need to compare side by side, infinite loop with no sense of position.

## 18. Gallery and lightbox

- Anatomy: thumbnail grid or masonry, captions, lightbox with large image, prev/next, close, counter and caption.
- Variants: **editorial masonry**; **uniform grid** for products or rooms; **before/after pair** ([38](components-detail-utility.md#38-before--after-slider)); **video gallery** with posters; **360 or orbit viewer** only when inspection matters.
- States: thumbnail hover zoom or caption reveal, lightbox loading spinner with previous image kept, keyboard navigation, swipe in lightbox.
- Responsive: fewer columns, captions below images, lightbox full-screen with thumb-reachable controls.
- Motion: grid mask reveals stagger; lightbox image scales from thumbnail position where feasible, otherwise fade and scale 0.4s. Inner parallax subtle.
- Accessibility: thumbnails are buttons with descriptive names, lightbox follows dialog rules, arrow keys navigate, alt text written per image, captions are text.
- Content rules: images show real work, rooms or products; order tells a story; captions add context (location, material, year).
- Pitfalls: lightbox with no keyboard exit, huge uncompressed images, gallery of near-duplicates, captions only inside image files.

## 19. Stats / counters

- Anatomy: number, unit, label explaining what was measured, optional source or period, optional icon or device mark.
- Variants: **stat band** across a section; **hero proof row** under CTA; **bento stat cells**; **inline stat** inside copy or cards; **animated counter** counting up once on view.
- States: counting then settled final value, no hover state unless linked to evidence.
- Responsive: two-by-two grid on mobile, numbers stay large, labels wrap without clipping.
- Motion: count up 1.2–2s power2.out once, tabular numbers to avoid width jitter; reduced motion shows final value immediately.
- Accessibility: final value is the accessible text; counting animation aria-hidden or aria-live off so screen readers hear the result once, not every increment.
- Content rules: every number labelled with metric, scope and period; round honestly; no invented precision; source named when the claim is surprising.
- Pitfalls: naked numbers (500+ of what?), counting to a number then changing, stats contradicting testimonial claims elsewhere.

## 20. Logo cloud

- Anatomy: micro-label (Trusted by, As featured in), row or grid of client or press logos, optional link to case studies.
- Variants: **static row**; **marquee** of logos; **grid wall** with hairline cells; **press strip** with publication names in text where logos are not licensed.
- States: logos monochrome at rest, colour on hover only if linked; marquee pauses on hover and focus.
- Responsive: wrap to two or three per row or continue marquee at readable size; never shrink logos to illegibility.
- Motion: marquee linear 25–45s loop, duplicate aria-hidden (motion-recipes: marquee and ribbon). Static row reveals with stagger.
- Accessibility: list semantics, each logo alt names the company, decorative duplicates hidden, label text explains the relationship honestly.
- Content rules: only real clients or features with permission; distinguish clients from tools used and press mentions; keep logos current.
- Pitfalls: fake or aspirational logos, mixed logo styles at random sizes, marquee so fast nothing registers.

## 21. Process steps

- Anatomy: numbered steps, step title, one or two lines of detail, optional duration or deliverable per step, connecting line or device stroke.
- Variants: **horizontal timeline**; **vertical line with scroll-drawn stroke**; **sticky visual changing per step**; **numbered accordion** for detail-heavy processes; **cards with arrows** for three-step simplicity.
- States: current step highlighted during scroll where pinned, completed steps marked, accordion states if used.
- Responsive: vertical stack with line on the left, step numbers prominent, sticky visual becomes inline image per step.
- Motion: line draws scrubbed with scroll (motion-recipes: stroke and line draw); steps reveal stagger; pinned visual crossfades 0.5s per step. Reduced motion: static line, all steps visible.
- Accessibility: ordered list semantics, step numbers in text, pinned visuals decorative when text carries the meaning, no information only in scroll position.
- Content rules: 3–5 steps, each named by outcome or deliverable, durations honest, first step low-friction (call, audit, sample).
- Pitfalls: seven steps that are really three, process describing internal chores instead of client experience, line animation that never completes on mobile.

## 22. CTA banner

- Anatomy: headline, one supporting line, primary button, optional reassurance or proof element, device artwork or colour field.
- Variants: **full-bleed colour field**; **contained rounded panel**; **split with image**; **marquee-backed CTA**; **sticky bottom bar** variant for long commerce or booking pages (see also [layout-sections](layout-sections.md) sticky rules).
- States: button states as [3](components-detail-core.md#3-buttons-and-links); sticky bar dismissible where it is promotional, never dismissible where it carries price and buy action without an alternative.
- Responsive: headline scales, button full-width, sticky bar respects safe-area insets and does not cover footer legal links at page end.
- Motion: reveal on scroll, device artwork slow drift or marquee behind; button magnetic only desktop playful. No pulsing buttons.
- Accessibility: heading level fits outline, contrast over colour field checked, sticky bar reachable in tab order without trapping.
- Content rules: repeats the page's one conversion with a new reason or proof, not a new offer; urgency only if real.
- Pitfalls: CTA banner every other section, countdown timers that reset, sticky bar covering form fields on mobile.

## 23. Announcement bar

- Anatomy: one-line message, optional link, dismiss control.
- Variants: **top bar** above nav; **inline ribbon** between sections; **countdown bar** only for genuine deadlines; **shipping or returns promise bar** for commerce.
- States: dismiss persists for the session or longer, link hover underline, bar collapses smoothly without layout jump for content below the fold.
- Responsive: message wraps to two lines maximum or truncates with the link still tappable; dismiss target 44px.
- Motion: slide down on load only if it does not push the hero CTA out of view; otherwise static. Dismiss collapses 0.3s.
- Accessibility: region with label, dismiss button named, message not conveyed by colour alone, screen readers not forced to hear it on every page after dismissal.
- Content rules: one message, specific and true (dates, thresholds, places). No stacked announcements.
- Pitfalls: permanent sale bar, bar plus modal plus sticky CTA all competing, announcement pushing nav into awkward overlap.

## 24. Toast / notification

- Anatomy: short message, optional action (Undo, View cart), close control, optional icon.
- Variants: **success confirmation**; **undo toast** after destructive action; **added-to-cart mini confirmation**; **error toast** only for transient failures, with persistent errors shown inline instead.
- States: entering, resting, auto-dismissing with pause on hover or focus, action taken state.
- Responsive: bottom full-width sheet style on mobile above sticky bars, top or bottom corner on desktop without covering CTAs.
- Motion: slide and fade 0.35s power3.out, exit faster; stacked toasts offset, maximum two visible. Reduced motion: fade.
- Accessibility: role status for success, role alert sparingly for errors, focus never stolen, action reachable by keyboard before dismissal, dismissal time at least 5s and longer when an action is offered.
- Content rules: message states what happened and what next (Added — view cart). No toast for information the user must keep; that belongs on the page.
- Pitfalls: toast as the only error explanation, toasts covering the button just pressed, five toasts queueing.

## 25. Search overlay

- Anatomy: large input, suggested or popular queries, results list with thumbnails and categories, empty and no-results states, close control.
- Variants: **full-screen search**; **dropdown panel under nav**; **faceted search** with filters for catalogues; **command-palette style** for product and docs sites.
- States: typing with debounced results, loading indicator, highlighted result for keyboard, no-results with suggestions and contact escape hatch, recent searches where privacy allows.
- Responsive: full-screen on mobile with input focused carefully (keyboard opening is user-initiated), results scroll internally.
- Motion: overlay fade and rise 0.35s, results stagger lightly or crossfade; no animation delaying typing feedback.
- Accessibility: dialog rules, combobox pattern with aria-expanded and active descendant or listbox semantics, results count announced, Escape closes and returns focus.
- Content rules: suggestions are real popular destinations; result titles match destination titles; no-results state offers categories and human help.
- Pitfalls: search that only matches exact titles, overlay trapping mobile keyboard, results with no category context.

## 26. Cart drawer

- Anatomy: item list with thumbnails, variant and quantity controls, remove action, subtotal, shipping or tax note, checkout button, continue-shopping link, empty state.
- Variants: **slide-in drawer** from right; **mini cart dropdown** for small catalogues; **full cart page** for complex orders; **free-shipping progress bar** inside drawer when the threshold is real.
- States: quantity updating with loading on the row, item removed with undo toast, out-of-stock change flagged, checkout button loading, empty state with collection link.
- Responsive: full-width drawer on mobile, checkout sticky at drawer bottom, quantity controls 44px.
- Motion: drawer slide 0.45s expo.out, scrim fade, item removal collapses height 0.3s. Background scroll locked.
- Accessibility: dialog rules, quantity controls labelled per product, subtotal changes announced, focus returns to cart trigger on close.
- Content rules: prices, discounts and shipping logic match checkout exactly; taxes stated as included or calculated; no surprise fees introduced later.
- Pitfalls: drawer totals disagreeing with checkout, remove with no undo or confirmation, upsells crowding out the checkout button.

## 27. Product page blocks

- Anatomy: breadcrumb, gallery, title, rating and review count, price, variant selectors, quantity, add-to-cart, delivery and returns promises, description, specifications, reviews, related products.
- Variants: **gallery left, buy panel right**; **full-bleed product theatre** with scroll story then buy panel; **sticky buy bar** appearing after the main panel scrolls away; **variant colourway recolouring the page**; **bundle builder**; **subscription toggle** with honest per-unit pricing.
- States: variant selected ring plus name, unavailable variant disabled with notify option, image zoom or lightbox, add-to-cart loading then success opening cart drawer, low-stock note only when true, sticky bar mirrors selected variant and price.
- Responsive: gallery swipeable with indicators, buy panel below gallery, sticky buy bar with price and button thumb-reachable, specifications as accordion.
- Motion: variant change crossfade or colour transition 0.6–0.9s, gallery mask reveal, sticky bar slides in 0.35s after threshold. No bounce on price or buy button.
- Accessibility: variant selectors are radio groups with names, price updates announced, gallery follows [18](#18-gallery-and-lightbox) rules, sticky bar does not duplicate tab stops confusingly — one buy action reachable at a time or clearly labelled.
- Content rules: price, rating, delivery promise and returns near the button; description leads with benefit then specification; reviews named and dated.
- Pitfalls: variant change resetting quantity or scroll, sticky bar covering reviews or footer, theatre sections delaying the buy panel on mobile, fake scarcity.

## 28. Table / comparison

- Anatomy: row and column headers, values, highlighted column or row, footnotes, optional sticky header.
- Variants: **feature comparison** across tiers; **specification table**; **versus table** against alternatives (only with fair, sourced claims); **pricing matrix**; **schedule or menu table** with aligned prices.
- States: row hover highlight, highlighted column distinct beyond colour (badge or border), sortable headers with direction indicator where sorting exists.
- Responsive: horizontal scroll region with sticky first column and scroll hint, or transform to stacked cards per column on small screens; never shrink text below readability.
- Motion: reveal rows stagger lightly; no animation on values while reading. Sticky header shadow appears on scroll.
- Accessibility: real table semantics with header scope, caption describing the table, check and cross icons paired with text (Included, Not included), sortable headers are buttons with aria-sort.
- Content rules: compare like with like, units consistent, footnotes explain asterisks, competitor claims dated and sourced.
- Pitfalls: table as image, checkmarks with no text alternative, comparison rigged with irrelevant rows, mobile table clipped with no scroll cue.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
