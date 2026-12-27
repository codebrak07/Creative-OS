# Components detail — bento, pricing, proof, FAQ, forms and footer (8–14)

Full anatomy, variants, states, responsive behaviour, motion, accessibility, content rules and pitfalls for 8–14. Open this when building a bento grid, pricing, testimonials, an FAQ, contact/newsletter or multi-step/booking forms, or a footer. The condensed index and universal rules are in [components-library.md](components-library.md); motion durations and easings are in [motion-recipes.md](motion-recipes.md). Values marked **Recommended spec** are starting points to tune per brand, not measurements.

## 8. Bento grid

- Anatomy: one large anchor cell (headline, product UI or image), supporting cells for features, metrics, integrations, testimonial snippet and CTA cell.
- Variants: feature bento; proof bento mixing stats and logos; product bento with UI crops; mixed-media bento with one video cell.
- States: cell hover lift or border glow only where clickable, clickable cells fully focusable, video cell has pause control.
- Responsive: collapse to single column in reading order — anchor, strongest proof, features, CTA. Do not preserve the desktop mosaic at the cost of order. Recommended spec: cells keep minimum height so text never clips.
- Motion: child stagger 0.06–0.1s on scroll (motion-recipes: section reveal); counters inside cells animate once; no continuous motion in more than one cell.
- Accessibility: DOM order equals reading order, headings inside cells, decorative UI crops marked decorative when the text already says it.
- Content rules: one idea per cell, headline plus one supporting line maximum, numbers labelled with what they measure and over what period.
- Pitfalls: bento as a dumping ground, tiny unreadable UI screenshots, five cells all shouting, empty filler cells with abstract gradients.

## 9. Pricing

- Anatomy: section headline, billing toggle, tier cards (name, price, period, who it is for, feature list, CTA), reassurance line, comparison link or table, FAQ pointer.
- Variants: **three tiers with middle highlighted** (scale, colour field or badge); **single price with scope list** for services; **toggle monthly/annual** with honest saving; **usage or seat calculator** when price truly varies; **comparison table** under tiers for detail seekers.
- States: toggle selected state not colour alone, price change animates by counting or crossfade without layout jump, highlighted tier CTA is the primary button, disabled tier explained (sold out, waitlist), loading state if prices fetch live.
- Responsive: tiers stack with recommended tier first or clearly badged, toggle stays visible, comparison table becomes per-tier accordions or a scrollable region with sticky first column.
- Motion: toggle knob 0.3s power2.out, price crossfade 0.35s, cards reveal stagger. Never bounce prices (motion-recipes universal rules).
- Accessibility: toggle is a real switch or radio group with aria-checked, price change announced politely, feature lists are lists, checkmarks decorative with text carrying meaning, taxes and currency stated.
- Content rules: who each tier is for in one line; features written as outcomes; annual saving computed honestly; cancellation and refund terms near the CTA if they are selling points.
- Pitfalls: hiding price behind a call for a self-serve product, fake strikethrough, feature list where tiers differ only by vague adjectives, toggle that changes features silently.

## 10. Testimonials

- Anatomy: quote, name, role and company or context, photo or avatar, optional result metric, optional star rating.
- Variants: **deck** (stacked cards advanced by click, drag or buttons; playful brands); **marquee** (two rows drifting opposite directions; many short quotes); **big quote** (one editorial quote at display size with portrait); **grid wall**; **video testimonial** with poster and transcript; **logo-plus-quote** pairing.
- States: deck controls prev/next with position indicator, marquee pauses on hover and focus, video play/pause, loading poster first.
- Responsive: deck becomes swipeable single card with buttons still present; marquee rows slow or become a static grid; big quote scales down but stays larger than body.
- Motion: deck card flight with rotation 0.5–0.7s back.out on playful brands, power3 elsewhere (motion-recipes: testimonial deck pattern via section reveal and badge pop timings); marquee linear loop 20–40s, duplicate content aria-hidden.
- Accessibility: quotes are blockquotes with attribution, deck is keyboard operable with aria-live for the current quote or all quotes reachable in DOM, marquee duplicate hidden from assistive tech, ratings have text equivalents.
- Content rules: real names, roles and specifics; edit for length without changing meaning; result claims match what the client actually said; permission on file.
- Pitfalls: invented or anonymised-into-uselessness quotes, five identical superlatives, auto-rotating quotes that vanish while reading, stock headshots.

## 11. FAQ

- Anatomy: section headline, question list, answers, escape hatch link (talk to a human) after the list.
- Variants: **accordion** (one or many open); **chat-style** (questions as bubbles, answers appear as replies with avatar; agency and playful brands); **two-column** with sticky headline; **searchable FAQ** for large help centres; **grouped by topic** with jump links.
- States: expanded and collapsed with icon rotation, hover on question row, focus-visible ring, chat answer typing indicator only if brief and skippable.
- Responsive: single column, questions full-width tap targets, chat bubbles max-width about 85%.
- Motion: accordion height animation 0.35–0.5s power2.inOut with content fade; chat bubbles pop with badge-pop timing (motion-recipes: badge and pill pop). Respect reduced motion with instant open.
- Accessibility: button inside heading per question, aria-expanded and aria-controls, region labelled by the question, keyboard operable, answers reachable when scripts fail (progressive enhancement: content in DOM).
- Content rules: answer the money, time, risk and fit questions honestly, including scope-based pricing where there is no list price. Short answers first, detail after. 5–8 questions for a landing page.
- Pitfalls: FAQ that dodges price and timeline, answers longer than the sales page, accordion that closes the answer being read when another opens without warning.

## 12. Forms — contact and newsletter

- Anatomy: headline stating what happens next, labelled fields, one submit button, privacy or reassurance line, success state replacing or confirming the form.
- Variants: **contact form** (name, email, project or need, budget or timeline optional); **newsletter** (single email field plus benefit line); **lead magnet** (email plus what arrives and when); **callback request** (name, phone, preferred time); **inline footer signup** as a quiet variant.
- States: field focus ring and label emphasis, filled state, error with message beside the field plus summary for long forms, disabled submit only with explanation, loading on submit, success with next-step detail, duplicate-signup handled kindly.
- Responsive: single column, correct input types and autocomplete attributes for mobile keyboards, submit thumb-reachable, never two fields side by side below about 480px unless short (city/postcode).
- Motion: error shake is discouraged; use border colour plus message fade 0.25s. Success check draws once (motion-recipes: stroke and line draw, shortened). No bounce on fields.
- Accessibility: visible labels always (placeholder is not a label), errors linked with aria-describedby and aria-invalid, required marked in text, focus moves to error summary or first error on failed submit, success announced with role status.
- Content rules: ask only what the next step needs; explain why sensitive fields are needed; state response time only if honoured; newsletter promises frequency honestly.
- Pitfalls: ten fields to book a call, placeholder-only labels, error shown only by red border, success message with no next step, pre-ticked consent boxes.

## 13. Forms — multi-step and booking

- Anatomy: progress indicator, one question group per step, back and continue actions, summary before submit, confirmation with reference details the user can keep.
- Variants: **multi-step quote or intake** (service, scope, timeline, contact last); **booking flow** (date, time, party or practitioner, details, payment or deposit); **reservation widget** embedded; **application form** with save-and-resume.
- States: current, completed and upcoming steps distinguished beyond colour; per-step validation; unavailable times disabled with reason; loading availability; error recovery without losing entered data; timeout warning for held slots.
- Responsive: one decision per screen on mobile, sticky continue button, date picker usable by touch and keyboard, summary collapsible.
- Motion: step transition slide or fade 0.35–0.45s power2.out in the direction of travel; progress bar fills smoothly; no parallax inside forms.
- Accessibility: step headings receive focus on change, progress announced (step 2 of 5), date and time controls keyboard operable with text alternatives, errors summarised, session timeout warned and extendable.
- Content rules: contact details asked last after value is established, price or deposit shown before payment step, cancellation policy before confirmation, confirmation repeats date, time, place and what to bring.
- Pitfalls: progress bar that lies about length, back button erasing answers, availability shown then snatched at payment, booking with no confirmation copy for the user.

## 14. Footer

- Anatomy: final CTA zone or link columns, contact details, social links, legal line, back-to-top where useful.
- Variants: **giant name footer** (brand name at viewport width, possibly stretchy on scroll for playful brands); **elastic footer** (revealed as page lifts, or name scales with scroll); **minimal footer** (one line, hairline border; luxury); **mega footer** (sitemap columns for large sites); **CTA footer** (headline plus button above link columns).
- States: link hover underline, social icon hover fill, focus-visible on all links, giant name is decorative or a home link with a clear name — not both confusingly.
- Responsive: columns stack, giant name scales with viewport width without horizontal scroll, contact actions tappable.
- Motion: giant name rises or stretches once on entry (motion-recipes: section reveal; elastic return only playful). Footer reveal effects must not trap scroll or hide content from keyboard order.
- Accessibility: contentinfo landmark, footer nav labelled separately from primary nav, legal text readable size and contrast, decorative giant type aria-hidden when the brand name is already announced.
- Content rules: real address or service area where trust matters, current year, privacy and terms links that resolve, newsletter only if actually sent.
- Pitfalls: giant name pushing legal links off-screen on mobile, dead social links, footer as the only place contact details exist.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
