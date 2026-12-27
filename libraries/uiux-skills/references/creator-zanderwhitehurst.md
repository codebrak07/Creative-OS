# Creator reference: Zander Whitehurst (@zanderwhitehurst)

Priority #1. Evidence-based summary, read 2026-12-25. Captions/transcripts summarized, never reproduced.
Agg data: `~/workspace/creators-analysis/agg/zanderwhitehurst.json`

## Snapshot

- Given profile: 749,493 followers, 594 posts, founder of Memorisely, UI & AI tutorials.
- Analysed: first 100 posts/reels returned (pages of 36 + 50 + 50 returned; capped at 100).
- Date range in analysed set: 2019-08-25 to 2026-12-04. Years: 2026 = 56, 2020 = 27, 2019 = 7, 2021 = 6, 2023 = 2, 2022 = 1, 2024 = 1. Pagination order is mixed posts/reels, not strict chronology, so this is not a clean "latest 100".
- Media types: video 45, image 43, carousel 12. Authors: 98 own, 2 collab reposts under @ui_gradient (both land in top 25).
- Metrics (analysed 100): likes median 2,749.5, max 41,103; comments median 51, max 3,823; reel views n=44, median 384,048.5, max 1,821,279.
- By type, video median likes 5,075 / comments 169; carousel 3,341 / 46; image 917 / 33. Recent (2026) posts median likes 6,330 vs 846 for older — the current format is far stronger than the early personal/remote-work era.
- Hashtags are minor: only 19/100 posts carry any; top tags are partner tags (framerpartner 8, framer 6, figma 4, figmapartner 4). Distribution comes from the hook, not hashtag stuffing.

## Style

- Two engines: (1) short talking-to-camera + screen-recording UI critique/redesign reels, (2) minimalist serif text graphics on a dotted background (opinion/advocacy statements, Memorisely "Design Notes" branding in the corner).
- Voice: blunt, practitioner, anti-guesswork. Systems over taste. Repeated framing that design judgement is undervalued inside companies and that lazy AI output proves designers are still needed.
- On-screen text in top-25 understanding (18/25 reels with transcript + on-screen text; 7 static graphics have neither): a single imperative title card, then named principle labels appearing as he applies them (alignment, proximity, hierarchy, spacing system). The principle gets named on screen at the moment of the fix.

## Content pillars (caption keyword counts, overlapping, n=100)

- Figma/UI craft: 51. Critique/redesign/mistake framing: 45. Business/product/founder: 38.
- Tutorial/how-to/workflow: 32. Comment-keyword CTA: 35. AI tools/workflows: 25.
- Career/jobs/interviews: 22. Hierarchy/spacing/type/grid/colour keywords: 20. Motion/animation: 13.
- Hook evidence: 23/100 captions open with a "Stop …" imperative; those median 6,981 likes / 169 comments vs 1,636 / 39 for the rest. 11 of top 25 use the Stop hook, 18 of top 25 are video, 23 of top 25 are from 2026.

## Critique / redesign method, step by step (from top-25 media understanding)

1. Name one sin in the hook, as an imperative aimed at a habit, not a person (centring text, adding borders, guessing layout/type/gradients, designing from scratch).
2. Show a real, recognisable artefact (product card, money form, flight search, mobile menu) in its flawed state. No abstract theory first.
3. Diagnose with one named principle: too many alignment anchors, no hierarchy, borders doing spacing's job, numbers without context, content with no job.
4. Fix live on screen, one move at a time, narrating the principle as each move lands (left-align to one anchor, then group by proximity, then adjust spacing, then polish: carousel, dark mode).
5. End on the clean before/after state and state the user/business payoff (comprehension, conversion, time saved).
6. Attach a system, not just a tip: a spacing system, gradient framework, type-scale tool, icon/component library — often gated behind a comment keyword (comment-CTA posts median 293 comments vs 36 without).
7. Rotate the same skeleton across surfaces: forms, menus, cards, documentation, components, icons. The format is the brand; the surface changes.

## Hierarchy / spacing / type / grid lessons (observed in top posts)

- Alignment: one clear anchor beats stacked centred lines; centred text creates competing anchors and slows scanning.
- Proximity before decoration: group heading/image, then price, then CTA; spacing and grouping create hierarchy, borders usually signal missing spacing.
- Hierarchy is the layout: data UI fails when hierarchy is absent or wrong; decide rank first, placement second.
- Subtraction: adding content does not improve UI; every element must earn its place. Same logic for numbers (context or remove) and documentation (automate admin, do not polish it).
- Forms: spacing system plus helpfulness, not just field completion; forms should reduce anxiety, not only collect input.
- Mobile menus: single column; multi-column menus waste vertical space and hurt scannability on small screens.
- Type: use a scale system/tool instead of eyeballing sizes (type-scale post: 5,979 likes but 3,823 comments — the keyword-gated system drove the comments).
- Colour/gradients: intentional colour over decoration; gradient framework = consistent hue across stops, controlled lightness/saturation, named intermediate stops (light source, hold, falloff, anchor).
- Reuse over redraw: standard icons/components from libraries or AI generation (Claude Code + Figma MCP), spend time on experience, not redrawing primitives.

## Business framing

- Founder-led: Memorisely appears in 16/100 captions; job-market data from his own board becomes content (junior-jobs post uses his listing counts as evidence).
- Advocacy as positioning: designer pay, leadership/burnout, AI-replacement fear. Opinion graphics are cheap to produce, highly shareable, and build the "designers' defender" identity that sells courses/community.
- Partner economy: Framer/Figma/Replit/Claude partner tags show tool sponsorships; tutorials double as partner deliverables.
- Lead magnets: frameworks/systems behind comment keywords convert viewers into DM conversations and, presumably, course/community funnel. Evidence: CTA posts carry ~8x median comments.

## Hook / format patterns to copy

- Imperative sin hook + real artefact + one principle + live fix + named system + keyword CTA.
- Opinion one-liner graphic on a consistent dotted template for between-reel cadence.
- Satire/relatable career posts (interview expectations) for shares beyond pure UI learners.
- Series thinking: same skeleton, new surface each time; audience learns the format once.

## What Creative OS should adopt

- A critique mode that works exactly like his loop: name the sin, show the artefact, diagnose by principle (alignment anchors, proximity, hierarchy rank, border-vs-spacing, context-free numbers, content without a job), fix one move at a time, end with before/after and payoff.
- Ship systems, not tips: spacing scale, type scale, gradient stops, form spacing — as tokens/components in `@creative-os/core`, each with a one-line principle label like his on-screen labels.
- "Stop guessing" positioning: Creative OS as the anti-guesswork layer for AI-generated UI; his lazy-AI-design complaint (14,101 likes) is the exact market pain.
- Keyword-gated frameworks as growth mechanic for Creative OS resources, and founder-advocacy content (designer value, junior jobs) to build identity, not only tutorials.
- Template consistency: one recognisable visual template for opinion posts; one repeatable reel skeleton.

## What to avoid

- Do not copy the scolding tone into product UI copy; it works for hooks, not for interfaces.
- Do not gate everything: 65/100 of his posts have no comment CTA; value-first posts carry reach, gated systems carry conversion.
- Do not let opinion graphics replace craft proof; his top engagement is still the redesign reels (top 4 all video critiques/systems).
- Beware deleting legally required copy in redesign demos — commenters flagged it; Creative OS critiques should keep required content and redesign around it.
- Early-era personal/remote-work content (2019–2020, median likes far lower) does not transfer; skip lifestyle filler.

## Top example posts (summarized)

- https://www.instagram.com/reel/DcN2nJEu9L2/ (2026-08-19, 41,103 likes, 1,396,302 views) — centred-text product-card critique; single anchor + proximity fix. Best proof the skeleton works.
- https://www.instagram.com/reel/DX9RVypIHGi/ (2026-05-05, 33,696 likes, 1,036,463 views) — data-UI hierarchy lesson; "stop guessing layout" framing.
- https://www.instagram.com/reel/Db8J5z5Oy8-/ (2026-08-12, 25,772 likes, 628 comments) — form critique; helpfulness over completion.
- https://www.instagram.com/reel/DfFFnkBOllG/ (2026-10-29, 21,878 likes, 568 comments) — form spacing system via keyword; system-as-lead-magnet.
- https://www.instagram.com/p/Dd6ZKMluXvr/ (2026-09-30, 22,000 likes) — opinion graphic on designers vs engineers; advocacy engine at its strongest.
- https://www.instagram.com/reel/DVLgRlpCO6O/ (2026-02-25, 10,466 likes, 3,633 comments) — AI components via Claude Code + Figma MCP; comments show system demand.
- https://www.instagram.com/reel/DWBn4owiLpo/ (2026-03-18, 5,979 likes, 3,823 comments) — type-scale system; low likes, huge comments = funnel post, not reach post.

## Sample limits

- First 100 returned, capped from 136 returned across 3 pages; mixed ordering means older posts (2019–2021) are over-represented vs a true latest-100. 2 top-25 items are @ui_gradient collab reposts from 2021.
- Theme counts are caption keyword regex, overlapping, not visual coding. Media understanding: 25/25 narrative summaries, 18/25 transcripts + on-screen text; static graphics legitimately have neither.
- Views exist only for 44/45 videos. No saves/shares data; engagement = likes + comments only.

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party creator post/reel synthesis (not an official studio benchmark).
