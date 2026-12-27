# Components detail — utility and proof (29–40)

Full anatomy, variants, states, responsive behaviour, motion, accessibility, content rules and pitfalls. Open this when building tabs, breadcrumbs, pagination, badges, avatar stacks, ratings, a marquee, tooltips, skeleton/empty/error states, a before/after slider, a video block or a filter bar. The condensed index and universal rules are in [components-library.md](components-library.md); motion durations and easings are in [motion-recipes.md](motion-recipes.md). Values marked **Recommended spec** are starting points to tune per brand, not measurements.

## 29. Tabs

- Anatomy: tab list, panels, optional icons or counts in tab labels.
- Variants: **underline tabs**; **pill tabs**; **vertical tabs** with side panel (features, menus, docs); **image tabs** where panel visual changes.
- States: selected tab distinct beyond colour, hover, focus-visible, disabled tab explained, panel loading if fetched.
- Responsive: tab list scrolls horizontally with fade edge or becomes accordion below tablet; labels never truncate into ambiguity.
- Motion: indicator slides 0.35s power2.out, panel crossfade 0.3s; vertical tab visual crossfades. Reduced motion: instant.
- Accessibility: tablist, tab and tabpanel roles, arrow-key navigation between tabs, aria-selected and aria-controls, panels labelled by tabs.
- Content rules: tab labels are categories users recognise, panel content complete without visiting every tab for the main conversion facts (price, contact).
- Pitfalls: hiding pricing or contact inside a second tab, tabs used as page navigation, more than six tabs on a marketing page.

## 30. Breadcrumbs

- Anatomy: path links from home or section to current page, separators, current page as plain text.
- Variants: **standard trail**; **back-link only** on mobile or minimal sites; **breadcrumb with category siblings** dropdown for catalogues.
- States: link hover underline, current page not a link, focus-visible parity.
- Responsive: collapse middle levels or switch to back-link; trail never wraps awkwardly over the title.
- Motion: none beyond page reveal; separators decorative.
- Accessibility: nav landmark labelled breadcrumb, ordered list, aria-current page on the last item.
- Content rules: labels match destination titles and nav labels; depth reflects real site structure.
- Pitfalls: breadcrumb contradicting the menu structure, current page linked to itself, trail on the homepage.

## 31. Pagination and load-more

- Anatomy: previous and next controls, page numbers or position text, optional items-per-page control.
- Variants: **numbered pagination** for catalogues and archives; **load-more button** appending results; **infinite scroll** only for feeds, with footer still reachable; **prev/next article** cards for editorial.
- States: current page marked beyond colour, disabled ends, loading appended items with skeleton, end-of-results message.
- Responsive: prev/next plus compact position (Page 3 of 12) on mobile; load-more full-width.
- Motion: appended items reveal stagger; page change scrolls to list top, not page top; no motion that loses reading position.
- Accessibility: nav labelled pagination, aria-current on current page, load-more announces added count, focus moves to first new item or stays on button predictably.
- Content rules: counts honest, filters preserved across pages, URL reflects page for shareability in catalogues.
- Pitfalls: infinite scroll trapping the footer, pagination resetting filters, load-more with no end state.

## 32. Badge / sticker / pill label

- Anatomy: short label, optional icon, shape language matching brand device (pill, rotated sticker, ticket, stamp).
- Variants: **proof badge** in hero; **personality pills** tilted in headlines; **status badge** (New, Sold out, Bestseller — only when true); **discount badge**; **category chip**; **rotating circular text badge** as device.
- States: static by default; if a badge is a link or filter it gets full button states and is named as one.
- Responsive: badge text stays readable, rotated stickers do not overlap CTAs or faces on mobile.
- Motion: pop in with back.out on playful brands, fade elsewhere (motion-recipes: badge and pill pop, about 0.55s); rotating badge loops slowly and pauses for reduced motion.
- Accessibility: badge text is real text, decorative duplicates aria-hidden, status not conveyed by colour alone.
- Content rules: two to four words, specific (Rated 4.9 by 2,000+ buyers only if true), no badge inflation — one per card maximum.
- Pitfalls: every card badged, fake bestseller claims, sticker covering the product, circular text unreadable and carrying essential info.

## 33. Avatar stack

- Anatomy: overlapping circular portraits, count label, optional names or roles line.
- Variants: **customer stack** near hero CTA; **team stack** linking to about; **reviewer stack** in testimonial header; **initials fallback** when photos are unavailable or consent is absent.
- States: hover spreads the stack slightly on desktop as enhancement; link state if the whole stack is a link.
- Responsive: stack size fixed, count label wraps below if needed.
- Motion: stagger pop on reveal 0.05s apart; hover spread 0.3s. Reduced motion: static.
- Accessibility: decorative when the adjacent text carries the proof; otherwise alt or aria-label summarises (Photos of recent customers) without naming people who did not consent to naming.
- Content rules: real customers or team with consent; count matches the claim beside it; no stock faces presented as customers.
- Pitfalls: avatar stack beside an invented number, identical stock headshots, stack implying endorsement that does not exist.

## 34. Rating stars

- Anatomy: five-star row with filled portion, numeric score, review count, optional source label.
- Variants: **compact inline** on cards; **summary block** with distribution bars on product pages; **single-quote rating** in testimonials; **aggregate badge** in hero proof.
- States: static display by default; interactive rating input in review forms gets hover preview, focus and selected states per star.
- Responsive: stars at least 16px display, 44px targets when interactive.
- Motion: fill sweep once on reveal 0.6s; no twinkling loops. Interactive fill follows hover instantly.
- Accessibility: text equivalent always (Rated 4.8 out of 5 from 312 reviews); interactive version is a radio group with labels per value.
- Content rules: score and count from a real review source, updated honestly, distribution shown when reviews are a selling point.
- Pitfalls: five stars with no count, rounding 4.2 up to five filled stars, ratings on products with zero reviews.

## 35. Marquee / ribbon

- Anatomy: repeating track of words, logos, claims or images, separators in brand device shape, optional curve or tilt.
- Variants: **claims ribbon** between hero and next section; **services marquee**; **logo marquee** ([20](components-detail-interaction.md#20-logo-cloud)); **image marquee**; **curved text ribbon** along a path; **dual counter-scrolling rows**.
- States: pauses on hover and focus when it contains links; static fallback for reduced motion showing one full set.
- Responsive: type scales down, speed adjusted so reading is possible, tilt does not cause horizontal overflow.
- Motion: linear loop, duplicated track translating minus 50 percent, Recommended spec 20–40s per loop by type size (motion-recipes: marquee and ribbon); pause off-screen.
- Accessibility: duplicate track aria-hidden, one readable set in DOM order, links inside reachable without chasing motion.
- Content rules: real services, claims, places or dates; separators consistent; never filler words to fill width.
- Pitfalls: marquee as the only place services are listed, speed too fast to read, tilt clipping at viewport edges.

## 36. Tooltip / popover

- Anatomy: trigger, small panel with label or detail, optional arrow, close behaviour.
- Variants: **icon tooltip** naming a control; **info popover** explaining a term, fee or ingredient; **hover card** previewing a person or product; **coach mark** for first-use product tours, used sparingly.
- States: show on hover and focus, hide on Escape and blur, delay in about 300ms and out about 150ms to avoid flicker, touch uses tap to toggle.
- Responsive: popover repositions to stay in viewport, becomes bottom sheet for rich content on mobile.
- Motion: fade and rise 4–8px in 0.2–0.3s power2.out; no bounce on informational panels.
- Accessibility: tooltip role or describedby relationship, trigger focusable when content matters, essential information never tooltip-only, popover follows dialog rules when interactive.
- Content rules: one sentence maximum for tooltips; popovers explain, they do not sell.
- Pitfalls: tooltip hiding pricing conditions, hover-only explanations on touch devices, tooltip covering the field it explains.

## 37. Skeleton, empty and error states

- Anatomy: placeholder shapes matching final layout, or empty-state illustration in brand device, headline, explanation, recovery action.
- Variants: **skeleton cards and text lines**; **empty cart, search, list or dashboard**; **error page or section** with retry; **offline notice**; **404 page** as brand moment with search and popular links.
- States: loading shimmer pausing for reduced motion, error with retry loading, empty with primary next action.
- Responsive: skeletons match mobile layout, empty-state artwork scales down, actions full-width.
- Motion: shimmer slow and subtle or static pulse; empty artwork gentle device animation once. No fake progress percentages.
- Accessibility: loading regions aria-busy with status text, error headings real headings, recovery actions labelled, skeletons aria-hidden.
- Content rules: empty state says why and what to do next; errors say what happened in plain language and whether data was saved; 404 offers routes onward, not just apology.
- Pitfalls: spinner for under a second causing flash, blank white section on failure, empty state blaming the user, 404 as dead end.

## 38. Before / after slider

- Anatomy: two aligned images, draggable divider with handle, before and after labels, optional caption with context and timeframe.
- Variants: **drag comparison** for interiors, skincare, retouching, renovations; **toggle or hold-to-see-before**; **scroll-scrubbed wipe** as enhancement with drag still available.
- States: dragging, keyboard adjustment with arrows, labels always visible, loading both images before enabling.
- Responsive: full-width, handle 44px, labels inside corners with scrims.
- Motion: divider follows pointer directly with slight smoothing; intro nudge once to teach dragging, stopped by interaction and reduced motion.
- Accessibility: slider role with value text (60 percent after shown), arrow keys adjust, images have alt text and the result is also described in caption text.
- Content rules: same angle, lighting and crop; timeframe and conditions stated; results typicality noted where rules or honesty require.
- Pitfalls: mismatched lighting exaggerating change, labels swapped, comparison implying guaranteed results.

## 39. Video block / player

- Anatomy: poster frame, play button, title and duration, captions track, controls on play, optional transcript link.
- Variants: **hero loop** ([2d](components-detail-core.md#2-hero)); **testimonial video**; **product film**; **tutorial embed**; **background texture video** with no essential content.
- States: poster, loading, playing, paused, ended with replay or next action, error with poster and message retained.
- Responsive: aspect-ratio box prevents layout jump, controls thumb-sized, vertical crop variant for mobile where the subject allows.
- Motion: poster scales subtly on hover, play button pop; video pauses off-screen and for reduced motion when it is decorative; never autoplay with sound.
- Accessibility: captions for speech, transcript for important content, play button labelled with video title and duration, keyboard controls operable, flashing content avoided.
- Content rules: title states the payoff, duration honest, poster shows a real frame, no essential claim only inside video without text elsewhere.
- Pitfalls: 10MB hero video, poster unrelated to content, controls hidden behind custom chrome, autoplay sound.

## 40. Filter, sort and chip bar

- Anatomy: category chips or filter groups, sort control, result count, clear-all action, active filter summary.
- Variants: **chip row** for collections and blog categories; **sidebar filters** for large catalogues; **filter drawer** on mobile; **sort dropdown** (price, newest, rating — all honest orderings).
- States: selected chip distinct beyond colour with check or fill plus aria-pressed, disabled options with counts of zero explained, loading results, no-results state with clear-filters action.
- Responsive: chip row scrolls horizontally with fade edge, filters move to drawer with apply and clear actions, result count always visible.
- Motion: chip selection 0.25s, results crossfade or stagger lightly, drawer slide as [26](components-detail-interaction.md#26-cart-drawer). Layout does not jump while filtering.
- Accessibility: chips are toggle buttons or radio group as appropriate, filter groups labelled, result count announced politely after change, focus retained after applying filters.
- Content rules: filter names match how users describe the thing, counts shown where helpful, default sort labelled (Featured means curated, say so).
- Pitfalls: filters that return zero results with no escape, sort options that do nothing, active filters invisible after drawer closes, URL not reflecting filters for sharing.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
