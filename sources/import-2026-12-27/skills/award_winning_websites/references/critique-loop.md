# Per-Feature Critique Loop — subagent jury system

Purpose: a builder grading its own work inflates scores. This system splits judgement
into independent per-feature critics, forces evidence, ranks fixes by score impact,
edits, then re-critiques. It is how a good demo becomes a jury-credible site.
Born 2026-12-23 from Aalekh's instruction: every feature gets criticised, every
critique makes it better, until it is actually Awwwards level.

## When to run it

- Every full website build, redesign, or "make it award level" upgrade.
- Minimum viable loop for small pages: hero critic, footer critic, mobile/a11y
  critic, overall jury. Full loop (7 critics) for landing pages and homepages.
- Skip only for tiny edits (copy tweak, colour swap) and say so.

## The seven critic roles

1. **Header/nav + loader** — first impression, logo/device presence, CTA hierarchy,
   sticky behaviour, mobile menu, focus states, loader duration and skip.
2. **Hero + product theatre** — focal point, headline specificity, device
   memorability in 3 seconds, product readability vs decoration, proof placement.
3. **Landing middle** — marquee, problem, bento/features, how-it-works,
   integrations/work: rhythm, repetition, section jobs, device threading.
4. **Conversion** — pricing, FAQ, testimonials, forms: objection handling, maths
   honesty, trust, fear removal, CTA repetition, content truth.
5. **Footer** — brand moment vs link dump. Reference mechanism: Two26 Studio
   (Ayzz) giant name starts squashed scaleY ~0.15, stretches with scroll progress
   plus velocity to ~1.4, releases near the end, settles elastic to readable;
   link letters jump individually on hover with random tilt; playful closing copy.
   Adapt the mechanism to the brand device, never copy artwork or copy.
6. **Motion / texture / depth / 3D** — hierarchy of motion (one hero moment, one
   scroll signature, quiet micro-interactions), easing discipline, material
   meaning, fake-3D quality, where motion is soup and where it is missing.
7. **Mobile / accessibility / performance / content truth** — breakpoints, touch
   targets, contrast pairs, focus order, aria, reduced motion, CDN/font/canvas
   risk, fake-proof violations.

Optional round-2 roles: overall jury (weighted score), concept/device critic,
copy critic. Add them when the first round disagrees or scores plateau.

## Critic prompt contract

Each critic subagent gets a self-contained brief with:

- The single feature area and the site slug/URL, plus brand context (device,
  palette, type, conversion goal, demo vs real, proof rules).
- Instruction to inspect the actual site first: `artifact.inspect` with
  `repair_authorized: false` for Muse spaces, live browser or screenshots
  otherwise. If inspection is unavailable, the critic must say so and label the
  critique as spec-based. Never let a critic pretend it saw motion it cannot see;
  state evidence limits (static captures cannot prove easing quality).
- Criteria sources: this skill's `qa-rubric.md`, the topic playbook, and Creative
  OS jury files when available (`review/26_JURY_SIMULATOR.md`,
  `21_AWWWARDS_EVALUATION_SYSTEM.md`, `12_CREATIVE_QA.md` in @creative-os/core).
- Output contract, no generic praise:
  - Scores Design / Usability / Creativity / Content, each /10, one-line reason.
  - Evidence: visible copy, layout facts, control behaviour actually observed.
  - Top fixes ranked by score impact, each with exact implementation specs:
    values (px/rem/clamp), durations, easings, stagger, copy rewrites, states,
    mobile and reduced-motion behaviour.
  - Keep list: what already works and must not be broken by the edit.
- Harshness instruction: builder self-scores are unproven; a 7 is good, 8+ is
  jury-shortlist territory, 9+ almost never. Balanced beats spiky.

## Scoring

- Awwwards weights: Design 40%, Usability 30%, Creativity 20%, Content 10%.
- Per-feature scores roll up by weighting feature importance: hero and footer
  carry creativity, conversion and mobile carry usability, middle carries design
  rhythm, header carries first-impression design.
- Reference bands from researched winners: Honorable Mention from ~6.5,
  Developer Award above ~7, Site of the Day samples ~7.2-8.3. A simulated score
  is a jury simulation, never a claim of an actual award.
- Category cap: if any category is under 6, the weighted total cannot be
  presented above 7.5 until fixed. Usability failures cap everything.
- Creative OS jury lens on top: asymmetric balance, typography as structure,
  motion as attention pacing, traceability of every choice to a benchmark or
  brand decision, anti-template check.

## Fix ranking

Rank every proposed fix before editing:

1. Broken or unusable (controls, overflow, unreadable, inaccessible).
2. Content truth (fake proof, wrong maths, demo labelling).
3. Conversion blockers (CTA buried, pricing unclear, objections unanswered).
4. Device/memorability upgrades (hero moment, footer mechanism, threading).
5. Rhythm and polish (spacing, type scale, texture discipline).
6. Delight extras (letter jumps, magnetic details) only after 1-5.

Within a tier, prefer the fix that lifts the weakest weighted category most.
Trade scope before deleting device, proof, or mobile quality.

## Rounds and stop rules — it is a true loop

User doctrine (2026-12-23): "It should work in a loop all agents criticise
make it better again check like the best awards like website." Two rounds is
not the method. The loop runs until the bar is cleared or honestly plateaued.

- **Cycle structure:** critique -> synthesise -> edit -> verify build ->
  re-critique. Every feature critic re-critiques after every improvement
  round: header, hero, landing middle, conversion, footer, motion/texture/
  depth, mobile/a11y/performance/content. No critic sits out a round.
- **Benchmarks every round:** score against Awwwards weights (Design 40,
  Usability 30, Creativity 20, Content 10), the Creative OS jury simulator
  and Awwwards evaluation files, and named best-award benchmarks from the
  archive (for SaaS: Heron AI specificity, Two26 device threading and footer
  mechanism, plus category winners). Extract mechanisms, never copy designs.
- **Minimum three critique-improve cycles** for a full build or award-level
  upgrade, even if an early round scores well. Early scores are unproven.
- **Target stop:** jury-simulated weighted score >= 8.5/10 with no category
  below 8.0 and no high-impact fix remaining in any critic report.
- **Plateau stop:** weighted gain under 0.1 across two consecutive rounds
  despite applying the ranked fixes, or fixes trading one category against
  another with no net gain. Report the plateau and the blocking weakness.
- **Blocker stop:** broken build that repair cannot fix, missing real proof or
  assets only the user can supply, platform limits. Name the blocker exactly.
- **Score tracking:** save per-round per-feature scores in a visible table
  (round0, round1, round2 and so on) so progression is auditable. A round
  with no score movement must explain why in one line.
- Each re-critique verifies previous fixes landed before hunting new gaps,
  and re-scores from evidence, never by adding assumed points.
- Never stack an edit on a broken build. If inspection shows breakage, repair
  first, re-inspect, then continue the loop.
- Report round-by-round scores in the final delivery with category breakdown,
  remaining weaknesses, and whether the stop was target, plateau, or blocker.
  A simulated score is never claimed as an actual Awwwards award.

## Coordinator duties

- Spawn critics in parallel with distinct areas; never let two critics own the
  same feature in the same round.
- Synthesise into one fix list with exact specs; resolve conflicts by weighted
  category impact, not by critic volume.
- Send the edit through the artifact tools with the user's verbatim request,
  then a detailed fix brief via send_input. Include keep-list and proof rules.
- Save reports: round0, round2, final score, with evidence and score movement.
- Final delivery: concept line, per-feature score movement, fixes applied,
  final weighted score with category breakdown, remaining weaknesses, one next
  improvement that would raise the weakest score.

## Evidence rules

- Label observed, inferred, and recommended separately.
- A passing builder audit is builder evidence, not jury evidence.
- Screenshots prove layout, not motion feel; code inspection proves parameters,
  not perceived quality. Say which you have.
- Do not invent awards, scores from real juries, clients, or metrics.
- Demo sites stay labelled demo; sample proof stays labelled sample.
