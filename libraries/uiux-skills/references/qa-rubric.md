# QA Rubric — Awwwards-Style Scoring, Audit and Fix Loop

Score before delivery. Be honest. A pretty page that fails usability or content is not award level, and a usable page with no memorable device is not award level either. This file is the worksheet: score every sub-criterion, run every audit checklist, clear the anti-pattern catalogue, then pass the pre-delivery gate. Do not deliver on a vibe.

Official Awwwards weights (see `awwwards-complete-archive.md` for sourcing): Design 40 percent, Usability 30 percent, Creativity 20 percent, Content 10 percent. At least 18 jurors score an approved site and the 3 scores furthest from the average are trimmed, so one fan cannot crown you and one critic cannot sink you. Design plus Usability is 70 percent of the total, so balanced excellence beats one genius moment. Honorable Mention starts at a jury score of 6.5. Site of the Day has no fixed published cutoff; in the analysed winner sample, jury scores ranged from 7.18 to 8.25 (sample range, not a threshold — label it that way whenever you quote it). The Developer Award re-judges every Site of the Day with a developer jury and needs a score above 7 across semantics and SEO, animations and transitions, accessibility, performance, responsive design, and markup and metadata.

How to use this file, in order:

1. Score the worksheet in Section 1. Record a number for every sub-criterion; "feels fine" is not a score.
2. Compute the weighted total with the formula in Section 2 and compare it with the pass bars in Section 3.
3. Run the twelve audit checklists in Section 4. Any unchecked box is either fixed or written down as a known weakness.
4. Sweep the anti-pattern catalogue in Section 5. Every hit gets a fix or an explicit, defensible reason it is intentional.
5. Fix in the priority order in Section 6 — usability floor first, polish last.
6. Rescore, then run the pre-delivery gate in Section 7. The gate is a procedure with pass/fail outcomes, not a final glance.
7. Report the scores and remaining weaknesses to the user plainly, using the template in Section 8.

Scoring discipline:

- Score the site as a stranger on a mid-range phone would meet it, not as its author on a large monitor.
- Score what is on the page, not what was intended, planned, or shown in a mockup.
- If a sub-criterion does not apply (for example, no forms on a portfolio), score the nearest equivalent (contact route) rather than awarding a free 10.
- Half points are allowed. Whole-point inflation is how a 6.8 gets reported as an 8.
- Two automatic fails override any total: invented proof presented as real (testimonials, logos, stats, awards, results), and a primary conversion action that is broken, hidden, or unreachable on mobile. Fix those before discussing the score at all.
- When in doubt between two scores, take the lower one and write the reason. The fix list is the useful output; the number is only its summary.

---

## 1. Scoring worksheet — sub-criteria, 10 points each

Score each sub-criterion from 0 to 10 using the anchors under each category. The category score is the plain average of its sub-criteria, rounded to one decimal. Do not weight sub-criteria inside a category; the weighting happens once, at the top level, in Section 2. If one sub-criterion scores below 5, the category cannot score above 7 no matter how strong the rest is — that mirrors outlier trimming in reverse: juries notice the weakest axis.

### 1.1 Design — 40 percent of total

Anchors: 9–10 one memorable device threaded through the page, type as imagery, disciplined colour roles, exact spacing, one focal point per screen. 7–8 strong system, device present but not threaded, minor spacing or contrast issues. 5–6 clean template look, generic gradient or stock hero, no device. Below 5 cluttered, clashing colours, unreadable display type, inconsistent shadows or radius.

| # | Sub-criterion | What to look at | Score /10 |
|---|---|---|---|
| D1 | Concept device visibility | Named in one line; visible in the first screen; recurs in sections, cards, FAQ, footer, 404 | |
| D2 | Typography as identity | Display/body/mono roles distinct; fluid scale; type carries branding, not just labels | |
| D3 | Colour system | Four colour roles as tokens; two-colour discipline; every variant state still coherent | |
| D4 | Layout and grid | Alignment exact; spacing scale consistent; one focal point per screen; no orphan elements | |
| D5 | Imagery and art direction | One image language; product/work shown, not stock filler; crops deliberate | |
| D6 | Texture and material | Texture is brand material (paper, grain, fabric, steam), applied with restraint | |
| D7 | Depth and layering | Z-layers intentional; shadow direction consistent; fake 3D clean or real 3D justified | |
| D8 | Detail polish | Radius language, hairlines, icon style, selection colour, scrollbar, favicon all belong | |

Design average = (D1+D2+D3+D4+D5+D6+D7+D8) / 8.

### 1.2 Usability — 30 percent of total

Anchors: 9–10 conversion action obvious in hero and repeated, navigation plain, mobile flawless, keyboard complete, reduced motion honoured, forms forgiving. 7–8 clear overall, one friction point such as hover-only detail or a slow FAQ. 5–6 clever interaction hides price, contact, dates or results; mobile is an afterthought. Below 5 broken anchors, scroll hijack fighting the user, deck or accordion without keyboard support, tap targets too small.

| # | Sub-criterion | What to look at | Score /10 |
|---|---|---|---|
| U1 | Conversion clarity | Primary action obvious in hero, repeated at decision points, next step and price honest | |
| U2 | Navigation and orientation | Plain nav labels; user always knows where they are; anchors land correctly | |
| U3 | Mobile experience | Edited, not shrunk; no horizontal scroll; tap targets at least 44px; sticky CTA where commerce/booking | |
| U4 | Readability in use | Body size and measure sane; contrast passes; nothing essential hidden behind hover | |
| U5 | Keyboard and focus | Full keyboard path; visible focus; accordions/decks operable; no keyboard traps | |
| U6 | Motion safety | `prefers-reduced-motion` honoured; no animation delays reading or buying; nothing flashes | |
| U7 | Forms and errors | Labels persistent; errors specific and near the field; input preserved on failure; success confirmed | |
| U8 | Speed as felt | First paint fast; no layout shift; interactions respond immediately; loader under about 2s or absent | |

Usability average = (U1+U2+U3+U4+U5+U6+U7+U8) / 8.

### 1.3 Creativity — 20 percent of total

Anchors: 9–10 concept named in one line, device inventive for this brand, motion teaches or delights, texture is brand material, depth layered with intent. 7–8 familiar patterns executed with a twist. 5–6 award-site costume copied from a reference, purple-gradient SaaS, glass everywhere, WebGL for its own sake. Below 5 lorem ipsum, fake proof, copied layout or copy, motion soup.

| # | Sub-criterion | What to look at | Score /10 |
|---|---|---|---|
| C1 | Concept originality | Device belongs to this brand alone; a competitor could not paste their logo over it | |
| C2 | Device threading | Loader, hero, transitions, footer and 404 speak the same visual sentence | |
| C3 | Motion invention | One hero moment and one scroll signature that teach or delight; eases match brand tone | |
| C4 | Interaction novelty with purpose | Novel navigation/interaction only where it teaches; never novelty that taxes usability | |
| C5 | Material and world | Texture, sound (opt-in only), imagery build a world, not a moodboard collage | |
| C6 | Memorability test | A visitor can describe the site in five words a day later ("the one with the stroke") | |

Creativity average = (C1+C2+C3+C4+C5+C6) / 6.

### 1.4 Content — 10 percent of total

Anchors: 9–10 outcome-plus-fear-removal hero, specific proof with names and context, benefit copy, FAQ answers real objections, every claim true or labelled concept. 7–8 clear copy, proof present but thin. 5–6 vague growth claims, context-free stats, explaining the brand name instead of customer value. Below 5 invented testimonials, logos, stats or awards — automatic fail regardless of design score.

| # | Sub-criterion | What to look at | Score /10 |
|---|---|---|---|
| K1 | Hero claim | Outcome, audience and next action stated without scrolling; specific, not "we help you grow" | |
| K2 | Proof quality | Named, contextual, near hero and again before final CTA; every item true or labelled | |
| K3 | Benefit copy | Features translated to outcomes; objections answered in FAQ; price/next-step honesty | |
| K4 | Imagery relevance | Photos/renders show the real product, place, people or work; renders labelled as renders | |
| K5 | Voice consistency | One voice across hero, microcopy, errors, footer; no lorem, no placeholder, no dead links | |
| K6 | Completeness | Hours, location, dates, eligibility, fees, terms — whatever the topic playbook demands — present | |

Content average = (K1+K2+K3+K4+K5+K6) / 6.

---

## 2. Computing the weighted total

Weighted total = Design × 0.4 + Usability × 0.3 + Creativity × 0.2 + Content × 0.1.

Worked arithmetic (invented scores, for method only):

- Design 8.0, Usability 7.5, Creativity 8.5, Content 7.0.
- Design contribution: 8.0 × 0.4 = 3.20.
- Usability contribution: 7.5 × 0.3 = 2.25.
- Creativity contribution: 8.5 × 0.2 = 1.70.
- Content contribution: 7.0 × 0.1 = 0.70.
- Weighted total: 3.20 + 2.25 + 1.70 + 0.70 = 7.85, reported as 7.9.

Rules for the number:

- Round the total to two decimals for your notes, one decimal when reporting. Never round up across a pass bar (7.46 is not "about 7.5, ship it").
- Always report the four category scores beside the total. A 7.9 built as 9/6/9/6 is a different site from a 7.9 built as 8/8/8/7, and the fix list differs.
- Remember the leverage: one point of Design moves the total 0.4; one point of Content moves it 0.1. That is an argument for fixing design and usability first, never for neglecting content truth — content failure is an automatic fail, not a rounding error.
- The cheapest total gains usually come from the weakest category, because sub-criteria below 5 cap their category at 7 (Section 1). Lift the floor before raising the ceiling.
- Rescore after fixes with the same worksheet. Keep both score sheets; the delta is evidence the fix loop worked.

---

## 3. Pass bars by ambition

Pick the bar before scoring, not after seeing the number. Moving the bar to fit the score is the most common self-deception in this process.

| Ambition | Weighted total | Category floors | What it means in practice |
|---|---|---|---|
| Not shippable | Below 6.0, or any automatic fail | — | Broken conversion, invented proof, unreadable or unusable on mobile. Fix, do not ship. |
| Good client site | 6.5–7.4 | No category below 6; Usability at least 7 | Clear, fast, on-brand, converts. Device present but modest. This is a respectable deliverable for most local/service work. |
| Honorable Mention level | At least 6.5 jury-equivalent; aim 7.0+ self-scored | No category below 6.5 | Official HM threshold is jury 6.5. Self-scores run generous, so hold yourself about half a point higher. Typically one weak axis remains — usually usability, mobile or performance. |
| Developer Award level | Above 7 on the developer axes | Semantics/SEO, animation, accessibility, performance, responsive, markup each above 7 | Not the same 7 as the total. Audit Section 4.6, 4.7, 4.10 and 4.12 are where this is won; accessibility and semantics are the lowest developer sub-scores even among winners, so the floor is competitive headroom. |
| Site of the Day contention | Sample range 7.18–8.25 (labelled sample, no fixed cutoff) | No category below 7; Design and Creativity 8+ | Clear device, balanced criteria, polish at 60fps, loader discipline, mobile edited not shrunk. For reference, Two26 Studio scored about 7.39 jury average for Site of the Day — an honest self-scored 7.5+ is already strong. Do not inflate. |
| Site of the Month / Year ambition | 8.5+ self-scored | Design and Creativity 9+; Usability 8+ | Device ownable to that brand alone, creativity high while usability stays high, content real. Rare; claim it only when the worksheet, not enthusiasm, says so. |

Ship rules:

- Ship a client site when the total is at least 7.0 self-scored (or the agreed bar), no category is below 6.5, and content has no invented proof.
- Ship an award-ambition site when the total is at least 7.5, no category below 7, and the gate in Section 7 passes clean.
- If below bar, run the fix loop (Section 6) and rescore. State remaining weaknesses to the user plainly; a named weakness is professional, a hidden one is a defect.
- A high total never excuses an automatic fail. A 9.0 design with invented testimonials is a fail with good typography.

---

## 4. Audit checklists

Run all twelve. Check the box only after looking, on the device or tool named. "Probably fine" leaves the box empty.

### 4.1 Visual and composition

- [ ] Concept device named in one line and visible in the first screen without scrolling.
- [ ] One focal point per screen; the eye lands where the section wants it to.
- [ ] Spacing follows one scale; section padding, card padding and gaps are systematic, not eyeballed per section.
- [ ] Alignment grid holds at desktop, tablet and mobile; nothing drifts by a few pixels.
- [ ] Radius language consistent (all sharp, all soft, or a stated mix); shadow direction and softness consistent.
- [ ] Icon set is one family, one stroke weight, one corner style; no emoji standing in for icons.
- [ ] Empty states, loading states and error states designed, not default browser or framework leftovers.
- [ ] 404 page carries the device and a route home; favicon, selection colour and scrollbar match the system.

### 4.2 Typography

- [ ] Type roles defined as tokens: display, body, mono/micro-label; no fourth font sneaking in.
- [ ] Display scale is fluid (clamp) and legible at 360px wide; no headline wraps into orphan single words.
- [ ] Body text at least 16px on mobile, line-height about 1.5, measure at most about 65ch.
- [ ] Hierarchy readable with colour removed: size, weight and spacing alone show what matters.
- [ ] Letter-spacing and uppercase used deliberately on labels; body copy never tracked out or all-caps.
- [ ] Tabular numbers wherever prices, stats, dates or timers align in columns.
- [ ] Fonts subset and loaded with `font-display: swap` or equivalent; fallback metrics cause no visible jump.
- [ ] No text baked into images where it must be read, searched or translated (poster type excepted, with alt text).

### 4.3 Colour and contrast

- [ ] Four colour roles defined as tokens (base, ink, accent, support) and used by role, not by hex hunting.
- [ ] Body text contrast at least 4.5:1; large text (24px+, or 19px+ bold) at least 3:1; UI component boundaries at least 3:1.
- [ ] Contrast checked in every state: hover, focus, active, disabled, variant colourways, dark sections, text over photo/video.
- [ ] Accent colour is not the only signal for links, errors, required fields or chart series.
- [ ] Text over imagery has a scrim, gradient or solid panel tested on the brightest frame, not the average frame.
- [ ] Colour-blind check: red/green distinctions also differ by label, icon, position or pattern.
- [ ] Dark mode, if offered, is designed — not an inverted afterthought with washed-out accent and grey-on-grey text.

### 4.4 Motion

- [ ] Motion hierarchy clear: one hero moment, one scroll signature, quiet micro-interactions (see `motion-recipes.md`).
- [ ] Every animation has a job — teach, orient, confirm, delight — or is removed.
- [ ] Durations and eases match brand tone: bounce/overshoot only where the brand is playful; nothing bounces with money, health or grief.
- [ ] No animation delays reading, price-checking or buying; content is usable before, during and after motion.
- [ ] Scroll-triggered reveals fire once, do not re-hide content on scroll-up, and never leave content invisible if JS fails.
- [ ] Marquees carry meaningful content, pause on hover/focus, and are readable at their speed.
- [ ] Custom cursor, if any, replaces — never hides — the pointer, and disappears on touch devices.
- [ ] Frame rate holds about 60fps on a mid-range phone; off-screen animation paused; `will-change` used sparingly.

### 4.5 Mobile and responsive

- [ ] Tested at 360px, 390px and 768px widths, plus one real device if available; no horizontal scroll anywhere.
- [ ] Hero stacks with claim, proof and CTA in the first two screens; nothing essential pushed below endless imagery.
- [ ] Navigation works one-handed; menu opens, closes, traps focus sensibly and returns focus on close.
- [ ] Cards and menus readable without hover; hover-only detail has a tap equivalent.
- [ ] Tap targets at least 44×44px with spacing; sticky CTA present where commerce or booking is the point.
- [ ] Tables, schedules and pricing reflow or scroll inside their container, never break the page.
- [ ] Images use responsive sizes; the phone does not download the desktop hero.
- [ ] Landscape phone and small laptop heights checked; sticky bars do not cover content or CTAs.

### 4.6 Accessibility

- [ ] Full keyboard path: every link, button, accordion, deck, slider and form reachable and operable; order matches visual order.
- [ ] Focus visible everywhere, with a style that belongs to the design system; focus never lost to body after dialogs/menus close.
- [ ] Heading order is a real outline (one h1, no skipped levels for size); landmarks present (header, nav, main, footer).
- [ ] Images have alt text that conveys content; decorative images have empty alt; icon buttons have accessible names.
- [ ] Accordions expose `aria-expanded`; tabs, sliders and decks expose state; live regions announce cart/form outcomes.
- [ ] `prefers-reduced-motion` disables smooth-scroll loops, parallax, bounce and autoplaying movement; content identical without motion.
- [ ] No information conveyed by colour, position or motion alone; error messages in text, not just red borders.
- [ ] Zoom to 200 percent without loss of content or function; text spacing overrides do not clip.
- [ ] Autoplay media is muted, pausable, and never the only way to get the information; captions for meaningful audio/video.

### 4.7 Performance

- [ ] Budget set and met: hero image lean, total page weight justified, fonts subset, only used plugins/libraries loaded.
- [ ] Largest Contentful Paint element is the intended hero, preloaded where appropriate, not a late slider frame.
- [ ] No layout shift from late images, fonts, embeds or footer stretch; aspect ratios reserved.
- [ ] Below-fold images lazy-loaded; video poster-first, compressed, and paused off-screen.
- [ ] WebGL/3D, if present, has a static fallback, pauses off-screen, and degrades on weak GPUs instead of janking at 20fps.
- [ ] Third-party scripts (chat, analytics, embeds) audited; each earns its weight or is deferred/removed.
- [ ] Tested on a throttled connection and mid-range device, not only office fibre and a flagship phone.

### 4.8 Content and copy

- [ ] Hero states outcome, audience and next action; a stranger can repeat the offer after five seconds.
- [ ] Every stat, testimonial, logo, award and result is true and sourced, or removed/labelled as concept.
- [ ] Proof sits near the hero and again before the final CTA, with names and context.
- [ ] FAQ answers real objections (price, timing, risk, eligibility, returns) instead of restating features.
- [ ] No lorem ipsum, placeholder names, "coming soon" sections or dead-end pages shipped.
- [ ] Microcopy (buttons, errors, empty states, footer) in the same voice as the hero.
- [ ] Dates, prices, hours, locations and availability current; expired offers removed.

### 4.9 Conversion

- [ ] One primary action per page, visually dominant, repeated at each decision point and in the footer.
- [ ] Price, or an honest price signal, visible before the user must commit effort (call, form, account).
- [ ] Reassurance next to the CTA only if true: guarantee, returns, cancellation, no-card trial, response time.
- [ ] Contact/booking reachable in one tap on mobile; phone numbers are `tel:` links, emails `mailto:`.
- [ ] Checkout/booking flow tested end to end, including failure paths, on mobile.
- [ ] Secondary actions (newsletter, download, follow) never compete visually with the primary action.
- [ ] Analytics/conversion events fire on the real actions, verified, not assumed.

### 4.10 SEO and meta

- [ ] Unique title and meta description per page, written for humans, containing the offer and place where local.
- [ ] Open Graph and Twitter card tags with a real 1200×630 share image that carries the device.
- [ ] Semantic markup: headings, lists, tables and buttons are what they claim to be; no div-soup interactive elements.
- [ ] Canonical URL, robots directives and sitemap correct; staging/noindex flags removed before launch.
- [ ] Structured data where it fits (LocalBusiness, Product, Event, FAQ) and valid — no invented ratings in schema.
- [ ] Image filenames and alt text descriptive; URLs readable; internal links use descriptive anchor text.
- [ ] 404s handled, redirects mapped for any moved pages, no broken internal links.

### 4.11 Forms and links

- [ ] Every form field labelled persistently (not placeholder-as-label); required fields marked in text.
- [ ] Correct input types and autocomplete attributes (email, tel, name, address) so mobile keyboards and autofill work.
- [ ] Validation forgiving: format-tolerant, specific error text beside the field, input preserved, focus moved to first error.
- [ ] Submit gives immediate feedback, prevents double-submit, and confirms success unambiguously (page, message, email).
- [ ] Spam protection does not punish humans; CAPTCHA only where abuse is real, with an accessible alternative.
- [ ] Every link tested: internal anchors land correctly under sticky headers, external links open as intended, no `href="#"` leftovers.
- [ ] Downloads (menus, brochures, PDFs) open, are current, and are not the only route to essential information.

### 4.12 Cross-browser and resilience

- [ ] Checked in current Chrome, Safari (including iOS), Firefox and Edge; layout and motion acceptable in each.
- [ ] No-JS state: content readable, nav usable, forms submittable or gracefully explained; reveals never hide content permanently.
- [ ] Slow-network state: text readable before images/fonts arrive; no blank hero waiting on video or WebGL.
- [ ] Older-device state: heavy effects degrade; the page still converts without them.
- [ ] Print stylesheet or at least sane print output for menus, tickets, invoices and articles.
- [ ] Console clean of errors; no mixed-content warnings; HTTPS everywhere including embeds.

---

## 5. Anti-pattern catalogue

Sweep this list on every build. Each entry: symptom, why juries and users penalise it, and the fix. A hit is not a debate — fix it, or record a specific reason it is intentional and harmless here.

| # | Anti-pattern | Symptom | Why it loses | Fix |
|---|---|---|---|---|
| 1 | Generic purple gradient | Purple-to-blue gradient hero, white cards, "AI-powered" headline | Signals template; creativity and design both read as costume | One brand colour field or paper base; one electric accent; type as the visual |
| 2 | Stock hero | Smiling team / handshake / generic laptop photo above the fold | Proves nothing, belongs to everyone, content score collapses | Real product, place, person or work; cut-out over giant type if no photo earns it |
| 3 | Motion soup | Everything fades, slides, scales and parallaxes at once | No hierarchy; juries penalise random effects; users wait to read | One hero moment, one scroll signature, quiet micros; delete the rest |
| 4 | Unreadable display type | Ultra-light, ultra-condensed or outlined headline at mobile size | Design points lost to illegibility; usability follows | Test display face at 360px; raise weight/size; keep outline type decorative-only |
| 5 | Fake proof | Invented testimonials, logos, stats, awards, star ratings | Automatic fail; destroys trust if discovered; content below 5 | Remove, or label clearly as concept placeholder for the client to replace |
| 6 | Lorem ipsum shipped | Placeholder text in any visible section, alt text or meta | Reads as unfinished; content and creativity both sink | Real copy, or cut the section until copy exists |
| 7 | Broken mobile | Horizontal scroll, overlapping sticky bars, desktop shrunk to fit | Caps the site at Honorable Mention level; most traffic is mobile | Edit mobile separately: stack, simplify, sticky CTA, 44px targets |
| 8 | Janky WebGL | 3D scene at about 20fps, fan noise, battery drain | Reads as broken, however ambitious; performance sub-score craters | Fake 3D (layered crops, pre-rendered angles) or optimise with fallback and pause off-screen |
| 9 | Cursor hiding | Native cursor removed, tiny custom dot lags behind | Users lose the pointer; accessibility and usability fail | Keep native cursor, or a replacement at least as visible and instant; off on touch |
| 10 | Scroll hijack | Scroll speed/ direction seized, sections snap against intent | Fights the user; usability 30 percent bleeds | Native scroll with gentle smoothing at most; pinned sections short, skippable, progress shown |
| 11 | Autoplay audio | Sound starts on load or on first scroll without consent | Instant tab-close; accessibility failure | Sound opt-in with a clear toggle; muted autoplay video only, pausable |
| 12 | Contrast fail | Pastel text, light grey body, white type on bright photo | Unreadable for many users; developer jury marks it down | 4.5:1 body, 3:1 large/UI; scrims on imagery; check every state and variant |
| 13 | Glass everywhere | Frosted panels on every card, section and nav | Trend collage; text contrast and performance suffer | Glass for one layer with a reason (over imagery/product); solid surfaces elsewhere |
| 14 | Bento without content | Bento grid of vague feature tiles with icons | Layout borrowed, meaning absent; content thin | Each cell one proof, metric, image or demo; cut cells that cannot earn content |
| 15 | Hover-only information | Prices, titles, menus or actions appear only on hover | Invisible on touch and keyboard; conversion hidden | Show essentials always; hover may enhance, never gate |
| 16 | Endless loader | Fake progress bar, 4-second brand sting before content | First impression is waiting; speed scores and patience die | Loader at most about 2s, skippable, reduced-motion safe — or none |
| 17 | Price hiding | "Contact us" where a price, range or from-price could stand | Users assume expensive; conversion friction; trust loss | Publish price/range/from-price, or state plainly why scope decides it |
| 18 | CTA soup | Five equal buttons: call, chat, download, subscribe, book | No primary action; decision paralysis | One dominant CTA per screen; secondaries visually quiet |
| 19 | Marquee of nothing | Scrolling strip of generic words ("Innovate • Create • Elevate") | Decoration pretending to be content | Marquee carries claims, dates, services, proof — or is removed |
| 20 | Copying a winner | Same palette, type pairing, layout and device as a reference site | Derivative concept; creativity penalised; client exposed | Borrow the mechanism (threaded device), invent the surface for this brand |
| 21 | Render passed as photo | CGI interior/product presented as photography | Deception; content trust and legal risk | Label renders as renders; mix with real photography honestly |
| 22 | Form as interrogation | Twelve fields, placeholder labels, errors that erase input | Abandonment; usability and conversion fail | Fewest fields, persistent labels, forgiving validation, preserved input |
| 23 | PDF-only essentials | Menu, schedule, pricing or report exists only as a PDF | Unreadable on mobile, unsearchable, inaccessible | HTML first; PDF as optional extra |
| 24 | Bounce in serious topics | Elastic eases on finance, health, legal or memorial content | Tone mismatch undermines trust | Calm eases (power2/expo); overshoot reserved for playful brands |
| 25 | Tiny tap targets | 28px icons, tightly packed footer links on mobile | Mis-taps; mobile usability fails | At least 44×44px targets with spacing; test with a thumb |
| 26 | Layout shift theatre | Content jumps as images, fonts and embeds arrive | Feels broken; performance metrics and reading suffer | Reserve aspect ratios; font swap with matched fallback; preload hero |
| 27 | Dark-mode afterthought | Inverted colours, grey-on-grey, accent washed out | Half the audience gets the broken version | Design both themes or ship one well; check contrast in each |
| 28 | Keyword-stuffed copy | Headlines written for search engines, unreadable for humans | Content quality and trust fall; modern SEO does not reward it | Write the outcome claim for humans; put search terms in title/meta naturally |
| 29 | Dead ends | Pages with no next step, footer with no contact, 404 with no route home | Conversion leaks at the moment of interest | Every page ends with the primary action or a useful next step |
| 30 | Effect without fallback | Canvas/WebGL/video hero blank on weak device, no-JS or slow network | First screen empty for exactly the users who need clarity | Static poster/fallback image with claim and CTA; enhance progressively |

---

## 6. Fix-priority order

Fix in this order. Later items never justify shipping with earlier ones broken. The logic is the judging logic: usability is the floor, content truth is non-negotiable, and polish on a broken funnel is decoration on a leak.

1. **Usability floor — conversion and access.** Primary CTA visible, repeated, working end to end; contact/booking one tap on mobile; no broken anchors, forms or checkout. If a stranger cannot act, nothing else matters.
2. **Content truth.** Remove or label every invented stat, testimonial, logo, award, result and render. Replace lorem and placeholders. This is an automatic-fail category; clear it before any design discussion.
3. **Readability.** Display type legible at mobile size; body contrast at least 4.5:1, large text at least 3:1; check every colour-variant state, hover/focus/disabled, and text over imagery.
4. **Mobile.** Hero stacks with claim and CTA early; nav works one-handed; cards readable without hover; sticky CTA where commerce/booking; no horizontal scroll; tap targets at least 44px.
5. **Accessibility.** Keyboard order and visible focus; `aria-expanded` on accordions; deck/slider controls operable; alt text; heading outline; reduced motion disables smooth-scroll loops, parallax and bounce.
6. **Performance.** Hero image budget, total page budget, fonts subset, only used plugins loaded, off-screen animation paused, no layout shift from late media or footer stretch. Jank reads as broken.
7. **Motion hierarchy.** One hero moment, one scroll signature, quiet micro-interactions. Remove any animation that delays reading or buying; align eases with brand tone.
8. **Device threading.** Hero, services/features, cards, FAQ, footer and 404 all carry the same device, colour roles and type voice. This is where Design and Creativity points are recovered.
9. **Conversion depth.** Proof near hero and before final CTA; FAQ answers real objections; price/next-step honesty; reassurance beside the CTA that is actually true.
10. **Polish.** Shadow direction, radius language, spacing scale, marquee content, footer that settles readable, favicon/selection/scrollbar details. Last, because it is only visible once everything above works.

Working rule: finish a whole priority level across the page before moving down. Ten polished sections and one broken checkout is a broken site with ten polished sections.

---

## 7. Pre-delivery gate procedure

The gate is a sequence with owners and outcomes. Run it in one sitting, on the production build or a faithful staging copy, never on a design mockup.

**Step 1 — Freeze and identify.** Record build/version, URL or file path, date, and the ambition bar chosen in Section 3. No new features after this point; fixes only.

**Step 2 — Cold stranger test (5 minutes).** Someone who did not build it (or you, after a break, pretending) opens the site on a phone: What is offered? For whom? What do I do next? What does it cost or what happens after I act? Any hesitation is a finding, written down verbatim.

**Step 3 — Score the worksheet.** Complete Section 1 in full, compute Section 2, compare with the bar. Note every sub-criterion below 7; those become the fix list, ordered by Section 6.

**Step 4 — Run the twelve checklists.** Section 4, box by box, on the devices/browsers named there. Unchecked boxes join the fix list with a severity: blocker (automatic fail or broken conversion), major (category-capping), minor (polish).

**Step 5 — Anti-pattern sweep.** Section 5, entry by entry. Each hit: fix now, or write the intentional-and-harmless justification beside it. "We like it" is not a justification.

**Step 6 — Conversion walkthrough.** Complete the primary action end to end on mobile and desktop, including one deliberate error (wrong email, declined test payment, empty required field). Confirm success state, confirmation message/email, and analytics event.

**Step 7 — Accessibility pass.** Keyboard-only through the whole page; zoom 200 percent; reduced-motion on; screen-reader spot check of headings, alt text and form labels where tooling allows.

**Step 8 — Performance pass.** Throttled connection, mid-range device profile; check first paint, hero load, layout shift, scroll frame rate, and that fallbacks appear when heavy media is blocked.

**Step 9 — Fix, then rescore.** Apply fixes in Section 6 order. Rescore the worksheet; keep before/after sheets. Re-run only the checklist sections the fixes touched, plus the conversion walkthrough in full.

**Step 10 — Gate decision.** One of three outcomes, stated explicitly:
- **Pass** — bar met, no blockers, no automatic fails. Ship.
- **Pass with named weaknesses** — bar met or consciously waived by the user, weaknesses listed in the delivery message with their scores. Ship with eyes open.
- **Fail** — blocker, automatic fail, or bar missed without waiver. Do not ship; return to Step 9 with the fix list.

**Step 11 — Handover notes.** Delivery message includes: weighted total and four category scores, the bar used, what was fixed in the loop, remaining weaknesses, and anything the client must supply (real proof, photos, prices) to raise the score. Use the template in Section 8.

Gate shortcuts that are not allowed: scoring from memory of the design file; testing only on desktop; waiving content truth because "the client will replace it later" without labelling placeholders as placeholders in the delivered page; rounding a total up across the bar.

---

## 8. Filled scoring example and reporting template

### 8.1 Filled example (invented site and scores, for method only)

Scenario: a fictional neighbourhood bakery site with a hand-drawn wheat-stroke device, online pre-orders, strong photography, no real reviews yet (review section labelled as concept placeholder for the owner to replace — therefore not an automatic fail, but Content is capped by thin proof).

| Category | Sub-scores | Average |
|---|---|---|
| Design (×0.4) | D1 8, D2 8, D3 9, D4 8, D5 9, D6 8, D7 7, D8 8 | 8.1 |
| Usability (×0.3) | U1 9, U2 8, U3 8, U4 9, U5 7, U6 8, U7 8, U8 7 | 8.0 |
| Creativity (×0.2) | C1 8, C2 9, C3 7, C4 7, C5 8, C6 8 | 7.8 |
| Content (×0.1) | K1 9, K2 5, K3 8, K4 9, K5 8, K6 9 | 8.0 |

Wait — check the cap rule before averaging Content: K2 is 5, not below 5, so no cap applies; average is (9+5+8+9+8+9)/6 = 8.0. If K2 had been 4, Content would cap at 7.0 regardless of the arithmetic average of 7.8. Always apply the cap first, then average.

Weighted total: 8.1×0.4 + 8.0×0.3 + 7.8×0.2 + 8.0×0.1 = 3.24 + 2.40 + 1.56 + 0.80 = 8.00. Reported: **8.0** (Design 8.1, Usability 8.0, Creativity 7.8, Content 8.0).

Reading the result honestly: this clears the Site of the Day sample range (7.18–8.25, labelled sample) on self-score, but self-scores run generous and K2 proof is thin — the correct claim to the user is "strong award-ambition build, held back by missing real reviews", not "Site of the Day quality". Cheapest gains: real named reviews (K2 5→8 lifts Content to 8.5, total +0.05 — small total move, large trust move), keyboard polish (U5 7→9), and one more ownable motion signature (C3/C4). Note how the worksheet directs effort better than the total does.

Contrast case (also invented): same bakery, but with invented five-star reviews presented as real, hover-only prices, and a 9 MB hero video. Design 9.5, Usability 8.0, Creativity 9.0, Content 2.0 with an automatic fail for fake proof. Weighted arithmetic gives 9.5×0.4 + 8.0×0.3 + 9.0×0.2 + 2.0×0.1 = 3.80 + 2.40 + 1.80 + 0.20 = 8.20, but the gate outcome is still **Fail** — fix proof truth, mobile prices and performance before the number is even discussed. A high total never excuses an automatic fail.

### 8.2 Reporting template

Copy, fill, deliver with the site:

```text
QA score (Awwwards-weighted, self-scored): X.X / 10
  Design (40%) X.X · Usability (30%) X.X · Creativity (20%) X.X · Content (10%) X.X
Bar used: [good client site / Honorable Mention level 6.5 / Developer >7 axes / SOTD sample 7.18–8.25]
Gate outcome: [Pass / Pass with named weaknesses / Fail]
Fixed in the loop: [list, in fix-priority order]
Remaining weaknesses: [sub-criteria below 7, with what would raise them]
Client must supply: [real proof, photos, prices, legal details — or "nothing"]
Placeholders labelled in page: [list, or "none"]
Tested on: [devices, browsers, keyboard, reduced motion, throttled network]
```

### 8.3 Final checklist (the short version, for the delivery moment)

- [ ] Concept device named in one line and visible in the first screen.
- [ ] Hero states outcome, audience and next action without scrolling.
- [ ] Proof near hero and again before final CTA, all specific and true or labelled.
- [ ] Section order follows conversion logic for the topic playbook.
- [ ] Four colour roles defined as tokens, contrast checked per state.
- [ ] Type roles defined, display scale fluid, body measure at most about 65ch.
- [ ] Motion recipes chosen with durations and eases, hierarchy clear.
- [ ] Texture is brand material, one image language throughout.
- [ ] Depth layered, fake 3D before WebGL, fallback for any 3D.
- [ ] Mobile, keyboard, reduced motion and no-JS states tested.
- [ ] Performance budget checked on slow network and mid-range device.
- [ ] No lorem ipsum, no fake proof, no copied reference layout, copy or assets.
- [ ] Scores recorded, bar named, gate outcome stated, weaknesses reported honestly.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
