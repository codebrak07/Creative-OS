# Awwwards Archive — Judging, 19 Winners, Patterns and Failure Modes

Evidence archive behind the `award_winning_websites` skill: judging, 19
winners researched 23 Dec 2026 (31 source URLs), category patterns, Two26
material from the Ayzz/ZzStudio breakdown. Detail files at the end.

**Steal the principle, never the design.** Never copy a winner's layout,
palette, type, copy, imagery or assets; borrow the mechanism, invent a
device only the new brand could own.

Use: §1–§2 arithmetic, §5 closest category, then two or three deep-dives in
`awwwards-winner-deep-dives-a.md` / `-b.md`. Siblings: `motion-recipes.md`,
`texture-depth-3d.md`, `topic-playbooks.md`, `ayzz-complete-archive.md`,
`qa-rubric.md`.

## Evidence labels — read before quoting anything

**[A]** primary (listing/case study/official page read) · **[B]** listing-level
(score/date/description/elements/palette, no full inspection) · **[C]**
secondary teardown/juror account, not official · **[LIVE]** live-checked
(Two26) · **[INF]** inferred lesson, not a site fact · **[UNVERIFIED]** not
confirmed officially, never present as a rule.

No live-browser inspection of the 19 winners; visual claims without case
studies rest on listings/elements/palettes/scores, thin evidence labelled not
invented. Scores/dates as listed 23 Dec 2026; sites drift after winning.
Live URLs only where a source stated them (sources detail file); otherwise
cite the listing.

## 1. The judging system

Official source: https://www.awwwards.com/about-evaluation/ [A]

| Criterion | Weight | Covers |
|---|---:|---|
| **Design** | **40%** | Typography, layout, colour, composition, art direction |
| **Usability** | **30%** | Navigation, clarity, speed, whether a stranger can use it |
| **Creativity** | **20%** | Originality of concept and execution |
| **Content** | **10%** | Quality/relevance of copy, imagery, work shown |

Weights official [A]; gloss from a juror's explainer [C]
(https://www.hontran.dev/blog/how-to-win-an-awwwards-site-of-the-day).
**Design + Usability = 70%**; Creativity (WebGL scene, scroll trick, playable
idea) is only 20% — starving type/layout/navigation to fund effects is the
classic losing trade [C]. Content's 10% separates winners: real outcomes/
years/numbers make Design and Creativity believable [INF]. Budget in weight
order: 9 creative + 6 usable loses to 8 at both.

Submissions pass manual pre-check (up to a week) [A]; **minimum 18 jurors**
score each site; **3 scores furthest from the average are eliminated** [A].
One ecstatic juror cannot crown you, one hostile cannot sink you: consensus
quality, "no reason to mark down", beats one genius moment plus excuses
[INF]. Voting **5 days**; high jury score **+ ≥10 PRO votes** can win SOTD
early [A]. Only validated PRO votes count [A]; listings show an aggregate community
score ("Awwwards Users – Pro and Chief") [A]. Tribe votes not counting and
Chief status (earned via SOTDs/HMs/points) making votes count is [C], not
official. Community ≠ jury: Two26 9.26 vs 7.39 [A] — polish, not popularity,
limits the top [INF]. **Jury scores visible only for SOTD winners** [A]; HM
scores not public — never invent/back-calculate one.

Jurors reward/penalise (one juror [C], not official policy). Rewarded:
original art direction, directed motion pacing a story, short branded loader
sting, real-device responsiveness, real content. Penalised: random effects,
jank (~20fps WebGL "reads as broken"), broken mobile (caps at HM), derivative
concepts, no accessibility floor (focus, reduced motion, contrast, cursor).

Developer Award: every SOTD re-judged by developer jury, **>7** earns it [A].
Sub-scores: Semantics/SEO, Animations/Transitions, Accessibility, WPO (web
performance),
Responsive, Markup/Meta-data. Animations usually highest (Igloo 9.6, Lando
8.6, Mastercard 8.2), Accessibility/Semantics lowest (Igloo 6.6/6.4,
Mastercard 6.8/7.0, Two26 6.8/7.0) [A]; Responsive ~7–8.4 (Two26 best, 8.0).
Fixing the a11y floor is headroom winners leave on the table [INF].

## 2. Award tiers, thresholds and score bands

| Award | Rule |
|---|---|
| **Honorable Mention (HM)** | Jury score **≥ 6.5** [A] |
| **Site of the Day (SOTD)** | Highest jury-scored sites; 365/year; **no fixed published cutoff** [A] |
| **Developer Award** | Every SOTD re-judged by developer jury; **> 7** earns it [A] |
| **Site of the Month (SOTM)** | **8 highest-scoring** sites/month nominated, jury reviews again, user votes carry extra weight [A] |
| **Site of the Year (SOTY)** | All SOTM winners auto-nominated plus some favourites; announced **February of the following year** [A] |
| **Honors** | Category recognitions on listings (Portfolio, E-commerce, Business & Services, Typography, No-code, Product…) [A/B] |

Unverified/disputed — labelled, not asserted:

- **[UNVERIFIED] HM user-score ≥6.5** [C]; official page states jury threshold only. **[UNVERIFIED] exact SOTD cutoff:** none published [A]; sample 7.18–8.25 is a range, not a rule — the day's field decides.
- Annual parallel categories beside overall SOTY; 2025 [A]: SOTY Lando Norris (43 votes), Developer SOTY Messenger (54), E-commerce Scout Motors (28), Agency/Studio/Independent, Users' Choice Lando (596) — https://www.awwwards.com/annual-awards/winners. The SOTY gallery mixes overall/category winners across years: always state *which* title. Annual tallies ≠ SOTD jury scores.
- Opal E-commerce 2024 and Igloo SOTY/Developer SOTY 2024 partly [C]; cite labelled.

Observed bands [INF from §3 sample — what happened, not a guarantee]:

| Band | Profile | Sample |
|---|---|---|
| HM ≥6.5 | Competent, on-trend, one weak axis (usability/mobile/performance) | Threshold only; HM scores not public |
| SOTD ~7.18–7.70 | Clear device, balanced criteria, 60fps, loader discipline, edited mobile | Language Inclusion 7.18 → Heron AI 7.70 |
| Strong SOTD ~7.9–8.0 | Ownable device + one criterion above 8.2 | Igloo 7.92, Messenger 7.92, KPR 7.98 |
| SOTM/SOTY ~8.1–8.25 | Creativity ≥8.2 while Usability ≥7.4; no criterion below ~7.8; real content | Bruno 8.11, Lando 8.18, Lusion v3 8.25 |

Best separator is the **minimum** criterion: Lusion lowest 7.95, Lando 7.90,
Bruno 7.83 [B]. Fashion/food accept Usability ~6.9 (DICH 6.92, Hungry Tiger
6.94) — wins a day, not month/year [INF]. Judging is relative to the day's
cohort (Language Inclusion SOTD at 7.18, sample low [A]).

## 3. The 19 winners at a glance

Jury overall (Developer where evidenced); criterion scores/listing URLs in
detail files. Purposive sample, not statistical.

| Site | Category | Award, date | Jury (Dev) |
|---|---|---|---:|
| Two26 Studio | Agency/portfolio | SOTD + Dev + Portfolio Honors; HM/SOTM nom. per Ayzz; 24 Nov 2026 | 7.39 (7.28) |
| Lusion v3 | Agency/portfolio, WebGL | SOTD + Developer; SOTY 2023; 2 Oct 2023 | 8.25 (8.41) |
| Bruno's Portfolio | Portfolio, experimental/WebGL | SOTD + Dev; SOTM Jan 2026 (2019 version SOTY 2019); 21 Jan 2026 | 8.11 (7.65) |
| Opal Tadpole | E-commerce/product | SOTD + Developer; E-commerce of the Year 2024 [C]; 11 Jan 2024 | 7.52 (7.84) |
| Telepathic Instruments | E-commerce/music product | SOTD + Developer + E-commerce Honors; 28 Mar 2025 | not verified |
| DICH™ Fashion | Fashion/luxury | SOTD + Developer; 9 Jun 2025 | 7.44 (7.13) |
| KPR | Fashion/entertainment/Web3 | SOTD + Developer; SOTM Dec 2022; SOTY 2022; 26 Dec 2022 | 7.98 |
| Hubtown | Architecture/real estate | SOTD + Developer; 10 Jun 2026 | 7.66 |
| Rickman Architecture + Design | Architecture | SOTD + Developer; 11 Jan 2025 | 7.25 (7.29) |
| Hungry Tiger | Food/hospitality e-commerce | SOTD + Developer; 9 Aug 2025 | 7.24 (7.30) |
| Heron AI | SaaS/tech (AI for architects) | SOTD + Developer; 12 Oct 2026 | 7.70 (7.01) |
| Mastercard Business Outcomes | SaaS/B2B finance | SOTD + Developer; 16 Sep 2025 | 7.51 (7.28) |
| Lando Norris | Sports/personal brand | SOTD + Developer; SOTY + Users' Choice 2025; 17 Nov 2025 | 8.18 (7.58) |
| Scout Motors | Automotive/e-commerce | SOTD + Developer; E-commerce of the Year 2025; 16 Jan 2025 | 7.60 (7.36) |
| Messenger | Entertainment/game WebGL (not messaging app) | SOTD + Developer; Developer SOTY 2025; 10 Nov 2025 | 7.92 (8.21) |
| Igloo Inc | Business/crypto, experimental | SOTD + Developer; SOTY + Developer SOTY 2024 [C]; 23 Jul 2024 | 7.92 (7.66) |
| Language Inclusion (Google Research) | Nonprofit/culture/education | SOTD + Developer; 18 Oct 2024 | 7.18 (7.31) |
| 100 Lost Species | Nonprofit/culture, experimental | SOTD + Developer; 20 Oct 2025 | 7.56 |
| Way to Go | Entertainment (classic) | SOTD; 17 May 2015 | 7.46 |

## 4. What each winner teaches (full deep-dives in detail file)

- **Two26** — hand-drawn stroke threaded as interaction (loader/hero/services/cards/footer); memorability without WebGL, conversion order intact. Fix floor: reduced-motion, deck keyboard, ~10.7MB.
- **Lusion v3** — craft is the product, so site performs it (real-time 3D portfolio); Creativity 8.65 + Usability 7.95 is the rarest pairing.
- **Bruno** — copy arrival-as-event (drive to projects), not the no-links gamble; keep fast work/contact links. Performance engineering is evidence.
- **Opal Tadpole** — scroll as salesperson: sticky product, one demonstrated claim per chapter in sceptic's order; never list a feature you could show.
- **Telepathic Instruments** [thin] — borrow the culture's artefact language (record sleeve); it supplies type, texture, structure.
- **DICH Fashion** [thin] — spectacle hero, calm shop; size/price/buy without finishing the film, or campaign eats shop.
- **KPR** — alternate spectacle with quiet editorial chapters; contrast is pacing, constant maximum leaves no peak.
- **Hubtown** — proof as typography (40 years, named city, counts huge); specificity beat luxury gloss, Content 7.89.
- **Rickman** — real differentiator (social mission) as section rhythm, not a badge; repeat positioning until recitable.
- **Hungry Tiger** — transaction inside the experience; recipes/game carry live cart, buy at moment of appetite.
- **Heron AI** — narrow claim until demonstrable ("AI for architects, fixes in your model"); specificity was the creativity, no criterion <7.48.
- **Mastercard** — outcome chapters (problem → intervention → metric), case CTA at each peak; real content carried spectacle.
- **Lando Norris** — derive texture/loader/markers/404 from one signature object (helmet); generic 404 = unfinished identity.
- **Scout Motors** — story → product → intent, CTA at peaks, timelines/disclaimers plain; transparency converts pre-launch.
- **Messenger** — subtract a capability on purpose (emoji-only courier planet); make subtraction the identity.
- **Igloo Inc** — one material (ice) governs containers/transitions/type + engineering budget; re-provide focus/semantics or pay a11y tax (6.6/6.4).
- **Language Inclusion** — grave subject: restraint is art direction (one colour #1A73E8, editorial, numbers large); SOTD without effects.
- **100 Lost Species** — one temporal metaphor (100s, site erases itself); ask at manufactured peak, with extended-time path.
- **Way to Go** — device clarity over rendering vintage (playable idea, Creativity 8.29 in 2015); don't benchmark modern mobile on it.

## 5. Category patterns [INF from §4]

| Category | Device logic | Conversion | Fatal error |
|---|---|---|---|
| Agency/portfolio | Craft performed live | Book-a-call after proof; giant footer | Describing capability instead of demonstrating it |
| E-commerce/product | Product as artefact; scroll as salesperson | Sticky price/buy; cart inside experience | Feature bullets where a demo was possible |
| Fashion/luxury | Campaign world; Usability ~6.9 tolerated | Size/price/buy without the film | Campaign eating the shop |
| Architecture/real estate | Place/heritage/mission as type; Content high | Inquiry pre-qualified by positioning | Generic luxury template, renders only |
| Food/hospitality | Flavour world, playable moment | Cart/order modal inside the play | Menu-PDF energy; commerce after fun |
| SaaS/tech | Demo-in-the-tool; narrowed claim | Specificity removes demo/trial fear | Identical AI landing page, vague claims |
| B2B/finance | Outcome worlds; Content carries spectacle | Case CTA per outcome chapter | Effects first, evidence never |
| Sports/personal brand | Signature object as system | Merch/partners after fandom | Generic athlete template, logo-only identity |
| Automotive/launch | Heritage → models → reserve | Intent repeated; timelines transparent | Hiding product is not ready |
| Entertainment/game | Playable loop, purposeful limitation | Free entry, completion, sharing | Account wall before first minute of play |
| Nonprofit/culture | Mechanism or restraint; Content top | Act at manufactured emotional peak | Persuasion copy, no mechanism |
| Experimental/WebGL | World/material as product; a11y taxed | Wonder first, capture after | Jank, long load, inaccessible canvas UI |

Agency is most contested (jurors score what they could not easily build).
E-commerce splits demonstration / artefact / intent capture, always with a
live path to money. Fashion's Usability-under-7 is category tolerance,
not licence. Nonprofit wins by restraint or mechanism, loses in the mild
middle. WebGL must over-deliver performance to offset its a11y tax.

## 6. Fourteen winning patterns

1. **One ownable device, threaded everywhere** — nameable in ≤5 words; loader→hero→transitions→cards→footer→404 as interaction, not hero-only decoration.
2. **Balanced scorecard** — fix lowest criterion before raising highest; trimming rewards consensus, weights punish starving Usability.
3. **Hero = claim + object + proof** — oversized type as imagery, one focal object, stats as graphics; two-colour palettes dominate. No collage.
4. **Type pairing as identity** — contrast logic (serif/heavy sans, variable-width/logotype, condensed capitals/grotesque); default sans = nothing ownable.
5. **Scroll as chaptered story** — sticky product/changing claim, heritage→models→reserve; ration one pinned centrepiece, alternate spectacle/quiet.
6. **Novel navigation only when it teaches** — explains product/structure, still answers where/next/contact-buy; tutorial-needing menu is a deduction.
7. **Preloader as sting** — ~2s max, skippable, reduced-motion safe; fake progress bars tax Usability first.
8. **Cursor/hover that teach** — magnetic CTA, flipping deck arrow, revealing cursor = affordance; never hide native cursor without replacement, focus matches hover.
9. **Transitions as material change** — frost, brush-mask, stroke wipe rehearse identity; generic fade everywhere is forgettable.
10. **Sound opt-in** — gesture-started, visible mute, survives silence; never autoplay-gate.
11. **WebGL only when world is product** — flawless 2D beats janky 3D [C]; if shipped, budget exporters/instancing/compression/DPR caps/pause/fallback.
12. **Conversion inside experience** — cart in play, reserve repeated, CTA at emotional peaks; emotion decays before footer.
13. **Mobile edited, not shrunk** — fewer layers, same device, re-choreographed pins, honest tap targets; broken mobile caps at HM [C].
14. **Content specificity as material** — real outcomes, years, cities, counts, named artefacts; 10% weight lifting the other 90%.

## 7. Failure modes juries penalise

- **Pretty-but-forgettable** — trend collage, no device, stock content; HM at best. Fix: one focal point, one device, one real artefact/number.
- **Motion soup** — everything moves, no hierarchy, reading moving text. Fix: one signature sequence, quiet reveals, bounce never on text/prices/forms.
- **Usability/a11y floor** — no focus/reduced-motion/contrast, hidden cursor, keyboard traps, canvas without semantics; scored twice (Usability + Developer). Fix: landmarks, visible focus, checked contrast, reduced-motion that stops scroll/marquee/parallax, keyboard-operable parts, DOM text behind decks/FAQs.
- **Jank/weight** — ~20fps WebGL, multi-MB hero, unused libraries (Two26 ~10.7MB + unused plugins [LIVE]). Fix: performance budget first, load only called code, cap DPR, pause off-screen.
- **Derivative** — last month's winner recoloured; jurors spot it first. Fix: mechanism yes, change device/material/structure until unrecognisable.
- **Broken/shrunk mobile** — hover-only, scroll-trapping pins, tiny targets. Fix: edit, test real mid-range device.
- **Long loader** — fake percentage/brand film; slow paint colours everything [C]. Fix: sting, content first.

## 8. SOTD versus HM, and the next tier

HM: competent styling, no nameable device, one weak axis, shrunk mobile,
jank/weight, stock content, effects applied, missing a11y floor, "nice site".
SOTD: device threaded through interactions, no weak axis, edited mobile,
60fps/loader discipline, real numbers/names, directed motion, a11y floor
present, "the one with the stroke/helmet/ice/planet". HM→SOTD = **fix the
weakest axis**, not add an effect. SOTD→SOTM/SOTY: device ownable to that
brand alone, Creativity >~8.2, Usability refusing to pay (Lando 8.71/7.90,
Lusion 8.65/7.95, Bruno 8.62/7.83). Pretty-but-forgettable stalls below HM.

## 9. Submission lessons [INF; verify current rules first]

Self-score weighted 40/30/20/10, pessimistically (`qa-rubric.md`); fix minimum
criterion first (6.9 Usability caps the day outside fashion); ship a11y floor
(cheapest score); test real mid-range phone; cut weight/unused code; device
legible in screenshot + five-word name; real content only; expect relativity
(HM ≥6.5 is real, community response its own signal); state titles precisely;
never submit a derivative.

## 10. Two26 Studio in context

Home evidence (Ayzz/ZzStudio). Jury 7.39 mid-SOTD (above Language Inclusion
7.18/Hungry Tiger 7.24/Rickman 7.25; below Hubtown 7.66/Heron 7.70/
Igloo+Messenger 7.92/Lando 8.18), balanced 7.32–7.45. Stroke = 2D/GSAP
equivalent of Lando's contours/Igloo's ice: memorability without WebGL
(smart-2D; WebGL not required [C]). Bounce family, magnetic CTA, deck, chat
FAQ, stretchy footer = directed motion; Animations 7.4 solid not elite
(Igloo 9.6, Lando 8.6) — gap is rendering ambition, not choreography.
Next-tier limits [INF]: Creativity 7.45→8+ via one more signature moment,
Accessibility 6.8/Semantics 7.0 lifted, ~10.7MB cut, reduced-motion/deck
keyboard fixed, Usability held ≥7.3. Lesson: community 9.26 vs jury 7.39 —
fix floor, thread device, then add ambition. Don't take palette/stroke/cats/
headline/deck angles/chat surface; take threading, bounce hierarchy, proof
order, playful surface over strict grid (`ayzz-complete-archive.md`).

## 11. Limitations and unverified register

No live-browser inspection; frame-by-frame motion only for Two26 [LIVE].
Thinnest: Telepathic, DICH (visuals/structure/motion inferred, labelled).
Listing-only: Lusion v3, Hubtown, Rickman, Way to Go. Unverified: HM user-score rule, fixed
SOTD cutoff, Opal/Igloo 2024 titles [C], Chief/Tribe mechanics [C], Telepathic
scores/builder [C], DICH motif [C, low confidence]. Juror account is one
juror [C]. Purposive sample — bands describe it, not Awwwards whole (fashion
tolerance = few cases). Way to Go (2015) may no longer run as judged.
Recorded hex/font roles are evidence, not recommendations.

## Detail Files

- `awwwards-winner-deep-dives-a.md` — deep-dives §4.1–§4.10 (Two26 → Hungry Tiger) in full: device, type, colour, texture, depth/3D, motion, structure, conversion, mobile, why it won, lesson, evidence limits, criterion scores. Open with `muse.read` when designing against one.
- `awwwards-winner-deep-dives-b.md` — deep-dives §4.11–§4.19 (Heron AI → Way to Go), same fields. Open with `muse.read`.
- `awwwards-patterns-and-failure-modes.md` — full §5–§10: category notes, patterns, failure modes, separators, submission, Two26. Open with `muse.read` to apply a pattern or diagnose an HM stall.
- `awwwards-sources-and-limitations.md` — all source/listing/live URLs, full limitations. Open with `muse.read` before quoting a score, title, palette or URL, or when flagged [C]/[UNVERIFIED].

## Benchmark Traceability

- [DIRECT] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from verified Awwwards SOTD archive analysis (Sep–Dec 2026).
