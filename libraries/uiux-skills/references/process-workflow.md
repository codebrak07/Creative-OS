# Process and Workflow

> Labelling: **[OBS-Ayzz]** = observed @ayzz.thedesigner/ZzStudio method, paraphrased. **[SELF-REPORTED]** = his claims about pricing/leads/results, unverified. **[REC]** = recommended workflow for this skill. Do not present [REC] timelines/prices as his or as market facts.

## 0. Process in one line [OBS-Ayzz consolidated]

Understand → audit (redesign) → competitor gap → sitemap → moodboards → brand system/device → Figma homepage story → motion prototype → build (Webflow+GSAP/Lenis most often) → integrate CRM/forms/tracking → responsive/performance pass → launch + case/award/testimonial proof loop.

Anti-romantic UX note: full textbook cycle (surveys/personas/usability lab) rarely happens with real service clients due time/budget/awareness; discovery questions + sitemap + moodboard + hierarchy/conversion design is his pipeline, heavier research reserved for product companies with researchers. [OBS-Ayzz]

## 1. Intake questions

### 1.1 Minimal intake [REC; SKILL.md default-and-proceed]
Ask only what changes result; if user gives only topic, choose plausible audience/goal/tone and state choices at delivery.
1. Topic/business and offer in one sentence?
2. Audience: who, where, high-intent vs low-intent vs DIY/learner? [OBS-Ayzz segmentation]
3. One conversion goal: call, demo, purchase, viewing, signup, visit?
4. Existing brand assets: logo, colours, type, photos, product shots, illustration, guidelines?
5. Tone adjectives (3) + one site you love / one you hate and why?
6. Proof available: testimonials, stats, logos, awards, case results — with permission/source?
7. Platform/editor: who edits after launch, commerce, CMS, existing site/host?
8. Deadline, budget range/minimum fit, decision-maker?

### 1.2 Full intake / discovery [OBS-Ayzz questions + REC]
- Business: what do you do, who is it for, why should they care, who are you competing with? [OBS-Ayzz discovery core]
- Revenue model, average deal/order value, sales cycle, referral vs search vs ads traffic, current conversion leak.
- Offer ladder: hero offer, secondary/low-commitment offer, who it is NOT for.
- Personality questionnaire: confident/reliable/international/professional/precise style adjectives (Evermark example [OBS]); pick 4–5, rank.
- Competitors: 3–5, what they all look like, gap to own; sites admired outside industry.
- Content: services/products, divisions, locations, team, FAQ objections, legal/claims constraints, languages.
- Proof inventory: every stat/testimonial/logo/award with source, date, permission; placeholder list where missing.
- Assets: product photos (one strong shot can be expanded [OBS]), video, illustration, brand device candidates (logo motif, stroke, character, material).
- Technical: domain/host, CMS/commerce, CRM/forms/booking/tracking, analytics, integrations, accessibility/privacy requirements.
- Process: approver, feedback turnaround, revision expectations, launch date drivers, maintenance owner.
- Redesign audit inputs: analytics, heatmaps if any, sales-call objections, referral visitor path, pages to keep/redirect.

Output of intake: one-line concept candidate, audience, conversion goal, proof inventory, platform recommendation, risks/placeholders. No pixels before this is written.

## 2. Research: live award sites over feeds [OBS-Ayzz lesson]

- Inspiration hierarchy: live award sites + curated live-site galleries + larger studios' client work first; Dribbble/Behance personal feeds are intermediate-work trap. If using them, follow agency profiles, not personal. [OBS-Ayzz; he reports controlling intern's sources improved work within month — self-reported anecdote]
- Caption counts for Dribbble/Behance in his posts are mostly hashtag boilerplate, not current doctrine. [deepening notes correction]
- Research method [REC]:
  1. Competitor matrix: hero claim, focal object, palette/type, proof placement, CTA, motion, texture, what is generic.
  2. Award references by category/topic: note device, section order, motion signature — steal system, never layout/copy/palette/assets.
  3. Adjacent-industry references for device/material (food texture for skincare, editorial for finance) to avoid category sameness.
  4. Screenshot + annotate: focal point, hierarchy, proof, CTA; recreate detail-by-detail to learn, then change reference class. [OBS-Ayzz copy-to-learn evolution]
- Verify award name/year/score on listing before citing; verify live site claims on live site. [SKILL.md]
- Research deliverable: gap statement "Everyone looks X; we will be remembered for Y device" + 6–10 annotated references max.

## 3. Concept / device selection workshop [REC method, OBS-Ayzz device principle]

Goal: one memorable brand device threaded through loader, hero, transitions, cards, FAQ, footer. [SKILL.md]
Workshop (60–90 min [REC]):
1. Inputs: adjectives, logo motif, product material, founder character, place, process metaphor, customer language.
2. Generate 8–12 device candidates: stroke/ribbon, pixel grid, bubble/cloud, container/isometric, tape, candlestick chart, product silhouette, giant word, colour field, illustration character. [OBS examples — invent own, do not copy Two26 stroke/cats]
3. Score each: memorable after tab closes? repeatable in 5 places? ownable vs competitors? works mobile/static/reduced-motion? producible in stack/budget?
4. Pick 2 directions for moodboards if taste unarticulated; pick 1 if brand defined. [SKILL.md]
5. Name concept in one line: "A [device] that [does what] through [sections], so [audience] remembers [claim]."
6. Define device rules: where it appears, where it never appears, motion behaviour (draw, pop, stretch, mask), colour/material, fallback static.
Kill criteria: device needs WebGL to understand, breaks contrast/readability, cannot be produced with available assets, copies reference.

## 4. Moodboard [OBS-Ayzz + REC]

- Two-part where needed: design styles to choose from + client's own inspiration; feedback pins direction. Skip/reduce when branding already defines personality. [OBS-Ayzz]
- Three directions as client-choice device in some cases (premium/easy-read blend example [OBS]); two directions default in this skill when taste unclear.
- Each board: palette roles (ink/paper/action/support, 60-30-10 proportion [OBS]), type pair specimen, texture/material, hero composition, motion reference (video/link), device sketch, what to avoid.
- Clients choose visually what they cannot articulate as "premium/modern". [OBS-Ayzz]
- Approval gate: direction chosen in writing before sitemap/wireframe polish or homepage design. Record rejected direction reasons to prevent mid-build reversal.

## 5. Hero-five-times method [OBS-Ayzz]

- Saying: if hero not designed five times, experimentation insufficient. Same content/product, different layout, CTA, hierarchy, poster-like compositions; when stuck study award sites/strong heroes, experiment again. [OBS-Ayzz]
Method [REC]:
1. Lock hero copy/proof/CTA/object first (copy file §3).
2. Variant A giant claim + object centre; B editorial split; C product theatre colour field; D dashboard/scene depth; E manifesto/type-only or photo-immersive.
3. Each variant: mobile frame too; check focal point, 5-second comprehension, CTA/proof visibility.
4. Score: memorability, clarity, proof, producibility, performance, device threading.
5. Choose one, steal best element from runner-up only if hierarchy survives.
- In chat/artifact builds, do five in head/variants and state chosen concept; do not deliver five unfinished heroes unless user asks options.

## 6. Sitemap and wireframe [OBS-Ayzz + REC]

- Sitemap first: pages/sections for conversion in Figma/FigJam; decide homepage attention vs inner pages (services, divisions, catalog, tracking, contact, cases). [OBS-Ayzz]
- Homepage wireframe in conversion order (copy file §0); each section: job, headline, proof, CTA, visual, device moment.
- Wireframe fidelity: grey boxes + real headline/CTA/proof labels; no lorem for hero/FAQ/pricing.
- Paper sketching still opens several cases. [OBS-Ayzz]
- Approval gate: sitemap/structure approved before visual design. [OBS-Ayzz Relume workflow + process]

## 7. Design system first [REC + OBS-Ayzz consistency]

Before page polish, define tokens/components:
- Colour roles ink/paper/action/support + tints, 60% neutrals / 30% accent / 10% primary highlight proportion. [OBS-Ayzz]
- Gradients as light source: layered dark→light shapes + heavy blur, never flat two-stop as whole design. [OBS-Ayzz]
- Type: display, workhorse, micro-label, scale, line-height, uppercase rules.
- Spacing 4px grid, container/margins, section padding, radius/border/shadow language by brand character (sharp=serious, rounded=friendly [OBS]).
- One icon set, one illustration/photo/product language, soft background-tinted shadows, visible CTA contrast. [OBS-Ayzz consistency]
- Components: nav, buttons (hover/focus/disabled/loading), cards, pills, marquee, deck, FAQ, pricing, footer giant name.
- Motion tokens: durations/eases by brand (back/elastic playful; power/expo corporate), reveal distances, stagger.
- Accessibility tokens: focus ring, contrast pairs approved, target sizes, reduced-motion alternatives.

## 8. Figma motion prototype [OBS-Ayzz]

- Design finished static frame, duplicate, move elements to before-states (off-frame, opacity 0, smaller, rotated), Smart Animate/custom curves interpolate. [OBS-Ayzz core method]
- Figma prototyping handles roughly 70–80% of web animation; shaders/complex effects need code. [OBS-Ayzz claim — label his estimate]
- Prototype hero intro, one mask reveal, services line, deck/FAQ, footer; record video.
- One prototype, three jobs: client sees behaviour, portfolio/showcase, developer reference without explaining every animation. [OBS-Ayzz]
- Timings: Figma demo durations (600–1600ms examples [OBS]) shorten for repeated production interactions; hero/mask long, FAQ/hover short. [REC from breakdown]
- Annotate prototype: trigger, duration, ease, stagger, mobile/reduced-motion behaviour for builder.

## 9. Approval gates and AI workflow [OBS-Ayzz Relume workflow labelled]

Structured AI workflow he teaches [OBS-Ayzz]:
```text
brand guidelines + moodboard
-> detailed prompt (product, audience, tone)
-> Relume sitemap -> edit structure
-> wireframes with chosen templates
-> CLIENT APPROVAL
-> style guide (colour/type/UI)
-> CLIENT APPROVAL
-> refine in Figma
```
- AI provides structure/assets/speed; designer controls creative direction, branding, polish. One-prompt AI sites and copied component-library sites rejected for serious brands. [OBS-Ayzz]
- Component libraries as inspiration/adaptation starting points, not exact-section copying. [OBS-Ayzz]
Gates [REC]:
| Gate | Approved artefact | No-go if |
|---|---|---|
| G0 Intake | audience/goal/proof/platform | goal or approver unknown |
| G1 Concept | device one-liner + moodboard direction | device copies reference |
| G2 Structure | sitemap + wireframe copy | proof placeholders unowned |
| G3 Visual | homepage + design system + mobile hero | contrast/mobile fails |
| G4 Motion | prototype video + timings | motion blocks content |
| G5 Build staging | staging URL + content | forms/analytics untested |
| G6 Launch | QA checklist + redirects | placeholder proof still live |

## 10. Build order [REC following OBS process]

1. Strategy/copy/proof inventory, sitemap, section order.
2. Device, tokens, type, texture, asset expansion/compression plan.
3. Static design hero → homepage → inner pages → mobile frames.
4. Motion prototype + recorded walkthrough.
5. Semantic structure/CMS/forms/SEO/a11y landmarks in chosen stack.
6. Motion layer per-section init: Lenis, reveals, line masks, drawn line, magnetic, marquee, deck/FAQ, footer.
7. Assets: AVIF/WebP responsive, video poster/loops, font subset, 3D fallback.
8. Integrations: CRM/booking/tracking/analytics/consent.
9. QA (below), performance pass, content proofread.
10. Launch, monitor, case/award/testimonial capture.

## 11. QA [REC]

- Conversion: 5-second test, CTA destinations, proof sourced/placeholder cleared, FAQ objections, pricing complete.
- Design: focal point per screen, device threading, type hierarchy, colour proportion, texture consistency, no copied reference.
- Responsive: 320px→ultrawide, touch targets, hover-only audit, sticky CTA, menu/modal.
- Motion: hierarchy, FPS, off-screen pause, reduced-motion, keyboard deck/FAQ, Lenis anchors/modals.
- Accessibility: WCAG checklist in build file §9.
- Performance: Lighthouse/CWV measured with conditions; Ayzz >80 aim / ~70 acceptable labelled his stance, engineering targets in build file.
- Technical: forms to CRM/inbox, analytics events, canonical/sitemap/OG/schema, redirects, 404, backups.
- Score Design/Usability/Creativity/Content with Awwwards weights in qa-rubric before delivery; fix conversion/truth/readability/mobile/a11y/performance before effects. [SKILL.md]

## 12. Launch checklist [REC]

- [ ] Domain/DNS/SSL, www canonical, redirects map live and tested
- [ ] Placeholder proof/prices/images removed or explicitly labelled concept
- [ ] Forms, booking, CRM, email notifications, spam protection tested end-to-end
- [ ] Analytics + Search Console + sitemap + consent verified production
- [ ] OG/social preview, favicon, title/meta per page
- [ ] Backups, uptime/error monitoring, ownership/access doc handed over
- [ ] Client editing walkthrough recorded; maintenance owner named
- [ ] Announcement assets: case page, carousel documentation, short reveal video, testimonial request sent

## 13. Awwwards submission process and lessons [REC + OBS context]

Verify current rules/fees/categories on Awwwards at submission time; do not rely on memory for thresholds. [SKILL.md]
- Eligibility basics [REC]: live public URL, original work, credits accurate, client permission, site stable during judging, no placeholder proof.
- Prepare: concept one-liner, device story, screenshots/video, credits (design/dev/copy/3D), tech stack, launch date, category/tags matching topic.
- Polish before submit: loader/hero first 5 seconds, mobile experience, performance, broken links, favicon/OG, footer, 404 — judges see whole site, not hero screenshot.
- Lessons from Two26 evidence [OBS/LIVE]: stroke device threaded everywhere, bounce motion, chat FAQ, stretchy footer, selected work + services line; stumbles: image weight, unused plugins, reduced-motion/keyboard gaps. Copy system, improve stumbles, never copy artwork/palette/headline.
- Awards as referral-trust assets in content funnel [OBS-Ayzz]; submission is marketing, not substitute for conversion/proof.
- If not awarded: use jury/feedback themes, fix weakest rubric area, resubmit only materially improved/live work per current rules.

## 14. Client pricing and value doctrine [OBS-Ayzz SELF-REPORTED]

Label clearly: his taught doctrine, not verified market data or guaranteed outcome.
- Charge per project, not per hour; do not list standard pricing publicly; call first, understand business, then quote. [SELF-REPORTED]
- Price by client goals/revenue/ROI, not one price for everyone; charge for solution/problem fixed, not screens/time. [SELF-REPORTED]
- When pushed: hold price, explain value; if discount given, reduce scope. [SELF-REPORTED]
- Minimum-price filter on booking page so unqualified leads self-exclude; amount not evidenced — do not quote currency figure. [OBS, correction in notes]
- Qualification: distribution without sales process does not convert; early cheap work / viral DMs with zero revenue lesson. [SELF-REPORTED narrative]
- Acquisition doctrine: portfolio convinces, does not bring clients alone; channels include outreach, ads reinvested, organic content 3–6 months on one platform, agency marketplace profiles; avoid gig-platform dependence. [SELF-REPORTED]
- Leads claim: 1,188 leads Nov 2025–Oct 2026, mostly Instagram/Facebook, self-reported unverified; not 1,188 clients. [SELF-REPORTED, corrected]
[REC] Application guardrails: written scope/price/payment terms, deposit/milestones, tax/currency, IP/licence transfer, late/content-delay terms, no ROI guarantee unless contractually intended and measurable.

## 15. Revisions and scope control [REC]

- Define rounds per gate (concept, visual, build), feedback consolidated by one approver, deadline for feedback.
- Revision = change within approved direction/scope; new direction/pages/features = change request with price/time impact before work.
- Scope trade menu when budget fixed: fewer pages, simpler motion, template sections, client-supplied content — hold quality bar, reduce scope. [aligns OBS doctrine]
- Content delays pause timeline; placeholder approval does not equal final proof approval.
- Async walkthroughs (Loom/Komodo) + booking links + Notion SOPs/leads/projects are Ayzz operations pattern [OBS]; adopt equivalents, do not claim his internal numbers.
- Dual payment platforms / never rely on one [OBS operations advice]; verify fees/tax/compliance for own jurisdiction.

## 16. Portfolio and case-study packaging [OBS-Ayzz + REC]

- Case page canonical (copy file §10); carousel documents, reel distributes, tutorial second monetisation of concept. [OBS format economics]
- Story template: claim → brief/constraints → process proof (competitor/moodboard/sitemap/hero iterations) → reveal → result/testimonial/award. [OBS client-brief format]
- Label concept vs shipped, staged brand challenge vs commission, self-reported results.
- Show mobile/responsive proof in showcase; animated does not mean unresponsive. [OBS]
- Lead magnet mechanics (comment keyword, playbook/masterclass) are his funnel [OBS]; use only with real deliverable, consent, platform-rule compliance.
- Portfolio mistakes to avoid: pretty screens without business context, no nav/CTA/proof realism, generic hero, context-free stats. [OBS]

## 17. Content collection checklist [REC]

- [ ] Logo vector, brand guidelines, colours/type licences, device assets
- [ ] Offer/services/products, pricing/fees, divisions/locations, opening hours
- [ ] Hero product/people photos, video, illustration; rights/releases confirmed
- [ ] Proof: testimonials + consent, stats + source/date, logos + permission, awards + listings
- [ ] Team names/roles/photos, founder bio, credentials
- [ ] FAQ objections, policies (privacy/terms/returns/shipping), legal claims review
- [ ] Case studies: problem, process images, shipped link, results
- [ ] Contact/booking/CRM details, analytics/Search Console access, domain/host access
- [ ] SEO: target pages/queries, locations, existing URLs/redirects, OG image
- Owner + due date per item; missing proof becomes placeholder list, never invented fill.

## 18. Timeline estimates by site size [REC — recommended planning ranges only]

Assumes content/proof ready, one approver, feedback ≤2 business days per gate. State assumptions; not Ayzz quoted timelines.
| Size | Scope | Recommended range |
|---|---|---|
| Minimum viable award-style page | 1 page, hero/marquee/cards/testimonial/FAQ/footer, artifact/hand-coded/Framer | 3–7 working days |
| Landing + CMS basics | 1–3 pages, Webflow/Framer, custom motion moments | 1–3 weeks |
| Marketing site | 5–10 pages, CMS work/blog, GSAP layer, integrations | 3–6 weeks |
| E-commerce | Shopify theme customisation, product theatre, catalogue ready | 3–8 weeks |
| Complex B2B/custom | Next/React, configurator/3D, CRM/i18n, many templates | 6–12+ weeks |
| Brand + website | Identity system + marketing site + motion prototype | 6–10 weeks |
Add buffer for content creation, photography/3D, legal review, multi-stakeholder approvals, migration/redirects. Hero-five-times and moodboard gates save rebuild time; skipping them is false economy.

## 19. Delivery note template [REC]

```text
Concept: [one-line device]
Audience / goal / tone assumed or confirmed: [...]
Section order: [...]
Device threading: loader/hero/cards/FAQ/footer [...]
Motion: hero moment, scroll signature, reduced-motion behaviour [...]
Stack and why: [...]
Proof status: sourced [...] / placeholders [...]
Performance/a11y measured: [tool, device, date, result]
Score summary: Design/Usability/Creativity/Content [...]
Weakest area + one next improvement: [...]
```

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
