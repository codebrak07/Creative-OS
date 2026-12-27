# Components Library — Award-Level Websites

Pick by conversion job, dress in the site's one brand device; never decoration first. Index of 40 families; full specs in the detail files at the end — open the matching one before building. **Recommended spec** = tunable starting point. Motion values: [motion-recipes.md](motion-recipes.md).

## Universal rules

- **Recommended spec:** tap targets ≥44×44px; mobile body ≥16px; focus ring ≥2px with offset, never removed.
- Design all states (default/hover/focus-visible twin/active/disabled/loading/error/success/empty/selected); selected/current never colour alone. Hover never carries essential information — names, prices, ratings, actions visible without it.
- Animate transform/opacity; final states in CSS. Reduced motion: fade/instant replaces loops/parallax/magnetic/bounce. Autoplay/marquee/decorative video pause off-screen/hover/focus. No bounce on prices/names/fields/body.
- One primary action per component/screen; secondary quieter; destructive never loudest.
- Never invent testimonials/logos/stats/ratings/prices/stock/scarcity/deadlines; label concept work; proof needs real names/counts/scope/permission. Contrast checked every state/variant, incl. photo/gradient/colourway.
- Overlays (15, 16, 18, 25, 26, interactive 36): dialog rules (labelled, focus in/back, Escape, inert background). Loop duplicates (10, 20, 35) aria-hidden.

## Component selection shortcuts

- Lead gen: minimal/floating nav, split/centred hero, logo cloud, bento/services, process, deck/big-quote testimonials, pricing/scope, chat/accordion FAQ, CTA banner, giant footer.
- Commerce: announcement bar, product-float/full-bleed hero, marquee, product cards, filters, product page, cart drawer, rating reviews, shipping/returns FAQ, minimal/mega footer.
- Booking: split hero + booking widget, stats, gallery, process, testimonial grid, booking form, FAQ, location CTA, minimal footer.
- SaaS: minimal nav, split/bento hero, logo cloud, problem cards, feature bento, tabs/sticky steps, pricing toggle, testimonial marquee, accordion FAQ, CTA banner.
- Portfolio: name/editorial hero, project cards, about/team, services, big quote, contact form, giant footer.
- Restraint: one hero/testimonial variant, one card language, one button family per site.

Full specs 1–7: [detail-core](components-detail-core.md).

## 1. Navigation / header

3–6 links, one CTA. **Minimal** (default), **mega** (15+ destinations), **floating pill**, **side**, **split**, **transparent-over-hero** solidifying after it. Mobile logo + CTA + trigger; never bury conversion CTA in menu. 0.3–0.45s power2.out; mega rises 8–16px/0.35s, opens on focus, Escape returns focus. Skip link, labelled landmarks, aria-expanded/controls; destination labels, one CTA verb. Avoid two CTAs, unscrimmed transparency, 40-link mega.

## 2. Hero

Badge, headline, support, primary + quiet secondary CTA, proof/visual. Headline = outcome + fear removal + proof; **Recommended spec** 40px→96–160px, line-height 0.95–1.05, <14 words. ONE variant: **a split**, **b centred**, **c full-bleed image** (contrast every crop), **d video** (muted/poster/pause), **e 3D** (only if orbiting is the point), **f editorial**, **g product float**, **h marquee** (real content), **i bento**, **j minimal luxury**, **k name** 12–18vw. Line-mask 0.7–0.95s, stagger 0.08–0.14s, intro <2s; mobile CTA within two viewports; one h1, named proof near CTA. Avoid generic headline, equal CTAs, stock, 10MB video.

## 3. Buttons and links

Reassurance under hero/pricing primaries. **Magnetic pill** (desktop; follow ≤12–20px, elastic playful only), **arrow slide**, **fill sweep**, **outline→solid**, **underline draw**, **icon** (accessible name), **split** genuine dual only. Pressed 0.97–0.99; disabled explained; loading relabels, stable width, no double submit; success before reset. Hover 0.25–0.4s power2.out. `<button>` acts, `<a>` navigates; aria-live/busy loading. Verb + object, never "Click here"/"Submit". Full-width mobile primary.

## 4. Project / case-study card

Editorial mask, list row + cursor hover-preview (desktop only), offset grid, horizontal strip, polaroid. Hover scale 1.05–1.1; mask 0.9–1.2s expo.out, inner from 1.25, stagger 0.06–0.1s; aspect-ratio box. Title/category/result visible without hover; link named title + category. Result/scope every card; four strong > ten weak; label concept. Avoid context-free screens, dead case pages.

## 5. Product card

Price + genuine compare-at, quick-add. Grid, editorial giant-word, list, bundle, sold-out/coming-soon. Quick-add focus-reachable, visible on touch; matching skeleton. ≥2 phone columns; price/name never truncated away. Hover 1.03–1.06; recolour 0.6–0.9s, contrast rechecked. Currency announced, rating text, variants named, review count shown, discount vs real prior price only.

## 6. Blog / article card

Featured wide, grid, hairline index, numbered series. Summary may drop mobile; title/category never. Hover inner scale 0.5–0.7s + underline; heading fits outline, `<time>` date. Title = takeaway, summary adds, dates honest. Avoid unrelated stock, unpaid clickbait, hidden author/date on advice.

## 7. Team / person card

Specific proof line. Grid, hover-reveal list, larger founder, advisor row (true affiliations only). Name/role always visible. Alt = name + role; links named. Real, current, consented; no "passionate about" filler. Avoid stock team, departed staff, inflated roles.

Full specs 8–14: [detail-sections](components-detail-sections.md).

## 8. Bento grid

Feature, proof, product-UI, mixed-media (one pausable video). Hover only if clickable. Mobile reading order anchor → proof → features → CTA, not mosaic; **Recommended spec** minimum cell height. Stagger 0.06–0.1s, counters once, continuous motion ≤1 cell; DOM = reading order. One idea/cell; numbers labelled with period. Avoid dumping ground, tiny UI shots, gradient filler.

## 9. Pricing

Tiers state who-for; reassurance, comparison, FAQ pointer. **Three tiers, middle highlighted**; **single + scope**; **monthly/annual** honest saving; **calculator** if price varies; **comparison table**. Crossfade 0.35s, knob 0.3s, no jump, never bounce prices. Mobile stack, recommended first; table → accordions/sticky-column scroll. Real switch/radio, aria-checked, tax/currency stated; outcome features. Avoid hidden self-serve price, fake strikethrough, vague tier diffs.

## 10. Testimonials

**Deck** (buttons/drag/position/keyboard), **marquee** two rows 20–40s pause hover/focus, **big quote**, **grid**, **video** + transcript, **logo-plus-quote**. Deck 0.5–0.7s (back.out playful, power3 else); mobile swipe + buttons, marquee slows/static. Blockquote + attribution, rating text. Real names/specifics/permission. Avoid invented quotes, identical superlatives, vanishing auto-rotation, stock heads.

## 11. FAQ

Human escape hatch after list. **Accordion**, **chat bubbles**, **two-column** sticky, **searchable**, **grouped**. Height 0.35–0.5s power2.inOut; typing indicator brief/skippable only. Button in heading, aria-expanded/controls, answers in DOM without scripts. Answer money/time/risk/fit incl. scope pricing; 5–8 landing. Avoid dodging price/timeline, overlong answers, surprise auto-close.

## 12. Forms — contact and newsletter

What-next headline, labelled fields, one submit, privacy line, success. **Contact**, **newsletter**, **lead magnet**, **callback**, **footer signup**. Errors beside field + summary (long forms); duplicate signup kind. Single column, types/autocomplete, no side-by-side <480px unless short. No shake: border + fade 0.25s; success check draws once. Labels visible, never placeholder-only; aria-describedby/invalid, required in text, focus first error, role=status. Ask only next-step needs. Avoid ten-field booking, red-only errors, pre-ticked consent.

## 13. Forms — multi-step and booking

Progress, one group/step, back/continue, summary, keepable confirmation. **Intake** (contact last), **booking** (date/time/party/details/payment), **reservation widget**, **application** save-resume. Per-step validation, unavailable explained, no data loss, held-slot timeout warned/extendable. One decision/mobile screen, sticky continue. Slide/fade 0.35–0.45s with direction; no parallax. Focus step heading, announce "step 2 of 5". Price before payment; confirmation repeats date/time/place/bring. Avoid lying progress, snatched availability.

## 14. Footer

**Giant name**, **elastic reveal**, **minimal hairline**, **mega sitemap**, **CTA footer**. Giant name decorative (aria-hidden) or named home link, not both; no h-scroll/buried legal; reveal never traps scroll/keyboard. Contentinfo, separate nav label, readable legal, current year, resolving links, newsletter only if sent. Avoid dead socials, contact only here.

Full specs 15–28: [detail-interaction](components-detail-interaction.md).

## 15. Modal / dialog

**Confirmation**, **quick view**, **lead capture** after intent only, **media**, mobile **sheet**. Scrim 0.3s; rise scale 0.98→1, 0.35–0.45s power3.out; stop background smooth scroll. Sheet mobile, internal scroll, sticky actions; aria-modal, focus trapped. Heading = decision, primary repeats verb. Avoid load ambush, modal-in-modal, scrim-click data loss.

## 16. Menu overlay (full-screen navigation)

Oversized links, contact/CTA, close. **Takeover**, **drawer**, **split** image-per-link, mobile **sheet**. Clip/slide 0.5–0.7s expo.out, stagger 0.05–0.08s. Fits phones, CTA/contact visible. Dialog rules (15), aria-expanded. Same labels as desktop, one CTA. Avoid hover-only imagery, overlong animation, scroll bleed.

## 17. Slider / carousel

Prev/next + indicator. **Hero** sparingly, **rail** with peek, **testimonial**, **logo strip**, **drag gallery**. 0.6–0.9s expo.out or momentum snap; autoplay ≥5s + pause, none reduced-motion. Slide + peek mobile, controls ≥44px clear of CTAs. aria-roledescription="carousel", "2 of 5" labels, off-screen unfocusable. First slide carries message. Avoid dots-only, comparison content in slider.

## 18. Gallery and lightbox

Lightbox prev/next/close/counter. **Masonry**, **uniform grid**, **before/after** (38), **video posters**, **360** only if inspection matters. From thumbnail where feasible, else fade/scale 0.4s; loading keeps previous. Named thumb buttons, dialog rules, arrows, per-image alt, captions add location/material/year. Avoid uncompressed/near-duplicates, captions only in files.

## 19. Stats / counters

**Band**, **hero proof row**, **bento**, **inline**, **counter** once: 1.2–2s power2.out, tabular, reduced = final now. Two-by-two mobile. Final value accessible; counting aria-hidden. Metric + scope + period always; honest rounding; source if surprising. Avoid naked "500+", contradicting testimonials.

## 20. Logo cloud

"Trusted by/As featured in" label. **Static**, **marquee** 25–45s, **hairline grid**, **press text** if unlicensed. Mono, colour hover only if linked. Wrap 2–3/row readable. List semantics, alt names company, relationship honest. Real + permission; clients ≠ tools ≠ press; current. Avoid fake logos, random sizes, fast marquee.

## 21. Process steps

Duration/deliverable per step. **Timeline**, **scroll-drawn line**, **sticky visual** (crossfade 0.5s), **accordion**, **arrow cards**. Reduced: static, all visible. Mobile vertical, sticky → inline. Ordered list, numbers in text. 3–5 outcome-named steps, honest durations, low-friction first. Avoid seven-that-are-three, internal chores.

## 22. CTA banner

**Full-bleed**, **panel**, **split image**, **marquee-backed**, **sticky bar**. Sticky dismissible if promo, not if price + buy lacks alternative; never covers legal/fields. Slow drift, no pulsing. Repeats one conversion, new reason; real urgency only. Avoid banner every section, resetting countdowns.

## 23. Announcement bar

**Top**, **ribbon**, **countdown** genuine only, **shipping/returns**. Dismiss persists, collapses 0.3s no jump; ≤2 lines mobile, dismiss 44px. Slides down only if hero CTA stays visible. Labelled region, named dismiss, not re-announced. One true message, no stacking. Avoid permanent sale, bar + modal + sticky competing.

## 24. Toast / notification

Optional action (Undo/View cart). **Success**, **undo**, **added-to-cart**, transient **error** only (persistent inline). Slide/fade 0.35s power3.out, max two, pause hover/focus, ≥5s (longer with action). Bottom mobile above sticky; desktop corner clear of CTAs. role=status, alert sparingly, focus never stolen. What happened + next; nothing to keep. Avoid toast-only errors.

## 25. Search overlay

Suggestions, categorised results, no-results state. **Full-screen**, **dropdown**, **faceted**, **command-palette**. Debounced; no-results → categories + human help; recents if privacy allows. Fade/rise 0.35s, typing never delayed. Dialog + combobox, count announced, Escape returns focus. Real suggestions, titles match destinations. Avoid exact-title-only matching.

## 26. Cart drawer

Subtotal, shipping/tax note, empty state. **Drawer**, **mini dropdown**, **full page**, **free-shipping progress** if real. Slide 0.45s expo.out; removal collapse 0.3s + undo; stock changes flagged. Full-width mobile, sticky checkout, quantity 44px/product-labelled, subtotal announced. Totals = checkout exactly; tax stated; no surprise fees. Avoid upsells crowding checkout.

## 27. Product page blocks

Gallery, title, rating/count, price, variants, quantity, add-to-cart, delivery/returns, description, specs, reviews, related. **Gallery + buy panel**, **theatre then panel**, **sticky buy bar**, **colourway recolour**, **bundle**, **subscription** honest per-unit. Ring + name, unavailable + notify, add → drawer, low-stock true only, sticky mirrors variant/price. Recolour 0.6–0.9s, no quantity/scroll reset; sticky in 0.35s. Radio variants, price announced, gallery per 18, one buy tab stop; benefit before spec. Avoid theatre delaying mobile buy, fake scarcity.

## 28. Table / comparison

Headers, values, highlighted column/row, footnotes, sticky header. **Tiers**, **specification**, **versus** fair/sourced, **pricing matrix**, **schedule/menu**. Highlight beyond colour; sort direction shown. Mobile h-scroll sticky first column + hint, or stacked cards; never unreadable. Light row stagger, values static. Table scope + caption; check/cross + "Included/Not included"; sort buttons aria-sort. Like with like, units consistent, competitor claims dated/sourced. Avoid table-as-image, rigged rows.

Full specs 29–40: [detail-utility](components-detail-utility.md).

## 29. Tabs

**Underline**, **pill**, **vertical**, **image**. Selected beyond colour; disabled explained. H-scroll fade edge or accordion <tablet. Indicator 0.35s power2.out, crossfade 0.3s. Tablist/tab/tabpanel, arrows, aria-selected/controls. Recognised labels; price/contact never in second tab. Avoid page-nav tabs, >6 marketing.

## 30. Breadcrumbs

Current page plain text. **Standard**, **back-link**, **sibling dropdown**. Collapse middle mobile; never wraps over title. No motion; separators decorative. Nav "breadcrumb", ordered list, aria-current="page". Labels match titles/nav, real depth. Avoid menu contradiction, self-linked current, homepage trail.

## 31. Pagination and load-more

**Numbered**, **load-more**, **infinite** feeds only (footer reachable), **article cards**. Current beyond colour; skeleton append; end message. Mobile prev/next + "Page 3 of 12", load-more full-width. Stagger appends; scroll to list top. Nav "pagination", aria-current, added count announced, predictable focus. Honest counts, filters kept, URL shareable.

## 32. Badge / sticker / pill label

Device shape: pill/sticker/ticket/stamp. **Proof**, **tilted pills**, **status** true only, **discount**, **chip**, **rotating circular**. Linking/filtering = full button states. Pop ~0.55s back.out playful else fade. Never overlaps CTA/faces. Real text, not colour alone. 2–4 specific words, ≤1/card. Avoid fake bestseller, essential circular text.

## 33. Avatar stack

Count label. **Customer** near CTA, **team**, **reviewer**, **initials** without consent. Pop stagger 0.05s, hover spread 0.3s desktop. Decorative if text proves it, else summarised label, no naming non-consented. Real + consented, count matches claim. Avoid stock customers, invented numbers, implied endorsement.

## 34. Rating stars

Score + count + source. **Compact**, **distribution summary**, **single-quote**, **hero aggregate**. Input: hover/focus/selected per star, radio group. ≥16px display, 44px interactive. Fill sweep once 0.6s, no twinkle. Always "Rated 4.8 out of 5 from 312 reviews" text. Real source, honest updates. Avoid count-free stars, 4.2 as five filled, zero-review ratings.

## 35. Marquee / ribbon

Device separators, optional curve/tilt. **Claims**, **services**, **logo** (20), **image**, **curved**, **dual rows**. Linear, duplicate −50%, **Recommended spec** 20–40s by type size; pause hover/focus/off-screen; reduced = static set. Readable speed, no overflow/clipping. Real content, no filler. Avoid sole services list.

## 36. Tooltip / popover

**Icon tooltip**, **info popover**, **hover card**, **coach mark** sparingly. Hover + focus, Escape/blur hide, ~300ms in/~150ms out, touch toggles. In-viewport; rich → mobile sheet. Fade/rise 4–8px 0.2–0.3s power2.out, no bounce. Tooltip role/describedby; essential never tooltip-only; interactive = dialog. Tooltip ≤1 sentence; explain, don't sell. Avoid hiding pricing conditions.

## 37. Skeleton, empty and error states

Illustration + headline + recovery action. **Skeletons**, **empty cart/search/list/dashboard**, **error + retry**, **offline**, **404** + search/popular links. Slow shimmer/static pulse, pauses reduced-motion; no fake %. Mobile-matching, full-width actions. aria-busy + status, skeletons aria-hidden, real headings. Why + next; plain error, data-saved stated; 404 routes onward. Avoid sub-second spinner, blank failure, blaming user.

## 38. Before / after slider

Draggable divider, labels, timeframe caption. **Drag**, **toggle/hold**, **scroll wipe** + drag kept. Pointer-direct, slight smoothing; one nudge, stops on interaction/reduced-motion. Handle 44px, labels always in scrims, both loaded before enabling. Slider role, "60 percent after shown", arrows, caption result. Same angle/light/crop; conditions/typicality stated. Avoid exaggerated lighting, swapped labels, implied guarantees.

## 39. Video block / player

**Hero loop** (2d), **testimonial**, **product film**, **tutorial**, **background texture**. Poster/loading/playing/paused/ended/error-keeps-poster. Aspect box, thumb controls; pause off-screen/reduced-motion; never autoplay sound. Captions/transcript, play labelled title + duration, no flashing. Payoff title, honest duration, real frame, claim also in text. Avoid 10MB hero, hidden controls.

## 40. Filter, sort and chip bar

Count, clear-all, active summary. **Chip row**, **sidebar**, **mobile drawer**, **sort** price/newest/rating honest. Selected beyond colour (check/fill + aria-pressed); zero-count explained; no-results + clear. H-scroll fade edge; drawer apply/clear; count visible/announced. Chip 0.25s, crossfade/stagger, no jump, focus retained. Users' words; "Featured" = curated, say so. Avoid dead sort, invisible active filters, URL not reflecting state.

## Detail Files

In `~/workspace/custom-skills/award_winning_websites/references/`; open with `muse.read` before building:

- `components-detail-core.md` — 1–7: navigation, hero, buttons, project/product/blog/team cards.
- `components-detail-sections.md` — 8–14: bento, pricing, testimonials, FAQ, forms, footer.
- `components-detail-interaction.md` — 15–28: modal, menu, slider, gallery, stats, logos, process, CTA/announcement, toast, search, cart, product page, table.
- `components-detail-utility.md` — 29–40: tabs, breadcrumbs, pagination, badge, avatars, ratings, marquee, tooltip, skeleton/empty/error, before/after, video, filters.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
