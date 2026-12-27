# @awwwards on Instagram — what gets featured, and how to use the feed

Curation account analysis for Aalekh / Creative OS. This is not a teaching
account: it is the award body's own showcase feed. The useful question is
what kind of work it chooses to amplify, in what format, and what that
signals about jury taste.

## Profile snapshot

- Handle: @awwwards, display name "awwwards."
- Followers in sample: 209,822 (parent brief said ~210K, ~1,000 posts).
- Bio positioning (paraphrased): a definitive inspiration resource for
  digital creatives; awards for design, creativity and innovation online.
- Role: official showcase for Site of the Day (SOTD) winners, plus
  conference / masterclass / honors promotion.

## Sample coverage (honest)

- Fetched 2026-12-25 via Instagram connector, POST+REEL, paginated:
  44 + 35 + 21 rows, one duplicate across pages, plus 1 extra row to reach
  **100 unique posts**.
- Of those 100, **83 are authored by @awwwards** and 17 carry another
  username (collab/tagged rows returned in the same feed, e.g.
  locomotivemtl x3, nkdotstudio x3, noomoagency x2, aristidebenoist x2).
  All analysis below uses the 83 own-author posts unless stated.
- The returned order is **not strictly chronological**: recent carousels
  interleave with older reels and collabs, apparently because post, reel
  and collab streams page separately. Own-author date range:
  **2024-05-23 to 2026-12-23**.
- Era split is stark and matters for every comparison:
  - 2026: 47 posts = 46 carousels + 1 video; 46 of 47 mention SOTD.
  - Pre-2026: 36 posts, all video/reels; only 13 mention SOTD.
  - So the current format is a **SOTD carousel**, and the older format was
    a SOTD/conference reel. Do not read format engagement gaps as pure
    format effects; era and format are confounded.
- Raw/aggregate data: `~/workspace/creators-analysis-2/raw/awwwards.json`,
  `~/workspace/creators-analysis-2/agg/awwwards.json`. The third page was
  saved as extracted fields (caption keyword summaries) because the tool
  layer did not persist that page to disk; counts/dates/likes/URLs are
  exact, caption wording for those 21 is paraphrased.
- Media-understanding was run on the top 25 own-author posts by
  likes+comments; 22 full narratives were extractable plus 1 partial
  (the top post). Visual-pattern counts below are out of those 22-23.

## What gets featured (evidence)

Own-author sample, caption keyword counts (hashtags stripped where noted):

| Signal | Count / 83 | Median likes |
|---|---|---|
| Agency / studio / portfolio work | 42 | 461 |
| SOTD / Site of the Day mention | 59 (46 of 47 in 2026) | — |
| Motion / animation (clean caption) | 17 | 456 |
| Interactive / interaction | 16 | 479 |
| Portfolio (word in caption) | 13-15 | 465-477 |
| Immersive | 11 | 558 |
| AI (clean caption) | 10 | 582 |
| Storytelling (clean) | 7 | 725 |
| 3D (clean) | 7 | 340 |
| Architecture | 5 (9 with related terms) | 570 |
| WebGL (clean; 6 incl. hashtags) | 4 | 250 |
| Typography (clean; 5 incl. hashtags) | 3 | 717 |
| Minimal (caption word) | 1 | 878 |
| E-commerce / shop | 1 | 465 |
| Conference | 4-7 | 145-202 |

Topic read (caption-derived, overlapping): agency/studio/portfolio 45,
AI/tech/SaaS/product 15, culture/editorial/entertainment 10,
architecture/real-estate 9, conference/awards 7, finance/business/law 5,
fashion/beauty/wellness 4, e-commerce 1.

Interpretation:

1. **The feed is a studio-portfolio mirror.** Roughly half of what is
   amplified is agencies/studios showing their own site or a portfolio.
   The featured "client" is very often the design industry itself.
2. **Commerce barely exists here.** One e-commerce mention in 83 posts.
   Conversion-led retail work is not what this feed rewards; identity,
   portfolio and brand-experience work is.
3. **AI is now a featured category, not a gimmick.** 10 clean-caption AI
   posts, median likes above the account median, and the #2 post overall
   is an AI-in-design report site. AI product/report/robotics sites sit
   alongside architecture and jewelry.
4. **Serious sectors win when identity carries them.** Finance (an
   investment firm is the #1 post), law, real estate and architecture all
   appear; the differentiator described is always identity system +
   storytelling, never features.
5. **Conference/self-promotion is filler.** Conference posts have the
   lowest median engagement by a wide margin.

## Visual patterns in the top 25 (media-understanding)

Counts across 22 extracted narratives (+1 partial):

- Carousel walkthrough format: 21/22. Slides are screen-recorded scrolls
  through the live site, often opening on a device mockup (monitor/tablet
  in a styled scene, 7/22) before full-screen capture.
- Animation/motion visible: 19/22. Scroll-driven progression: 15/22.
- Minimal/clean presentation: 12/22 — far more than captions claim
  (caption word "minimal" appears once). **Minimalism is the visual
  default and therefore not worth captioning; it is table stakes.**
- Logo/identity system shown explicitly: 11/22. A flexible mark, wordmark
  animation or identity-in-motion slide is a recurring proof shot.
- People/portraits: 9/22. 3D mentioned in visuals: 7/22. Grid/layout
  systems: 6/22. Photography-led imagery: 6/22. Typography called out:
  6/22. Transitions: 5/22. Grain/texture: 3/22. Gradient: 1/22.
- Color: a restrained base (white/grey/black) with one saturated accent
  (red recurs) is the dominant palette story in the top posts, including
  the #1 finance site: white ground, black sans, red geometric identity
  shapes, one misty mountain hero image, big red year numerals.

Pattern summary: **quiet ground, one accent, identity in motion, scroll
as narrative, proof via screen recording.** Spectacle is present but
framed inside restraint; maximalist gradient/WebGL chaos is not what the
top of this feed looks like, and WebGL-captioned posts actually have
below-median likes (median 250, n=4-6 — small n, treat as weak signal).

## Caption and credit format

- Median caption: 265 characters. Short, templated, no hashtag stuffing
  (median 1 hashtag; #SOTD in 43/83).
- 2026 template, paraphrased: present the project name, name the SOTD
  date, one sentence on who designed it (studio handle credited), one
  sentence on the concept, then a link to the Awwwards project page.
  "Presenting..." opening: 34/83. "Designed by @handle": 33/83.
  A mention appears in 65/83; a URL in 47/83.
- Credits are broad, not a clique in this sample: 76 unique credited
  handles across 83 posts; the most repeated appear only twice
  (toyfight, pensatori_irrazionali, hellohelloteam, studio375_).
- No comment-bait CTA anywhere (0/83). Engagement is not farmed; the
  caption's job is attribution + click-through to the project page.
- Note the lag: SOTD dates in captions run weeks-to-months behind post
  dates (e.g. an October SOTD posted in December). Instagram is a
  delayed showcase, not the award announcement itself.

## Engagement evidence

Own-author: median likes 456, median comments 6, max likes 1,495.
Reels: median views 15,295 (n=37), max 43,193.

- Carousels (n=46): median likes 593, median engagement 605.
- Videos (n=37): median likes 276, median engagement 281.
  (Era-confounded: carousels are the 2026 format, videos mostly older.)
- 2026 subset median likes: 570. Pre-2026: 287.
- Above-median caption signals: storytelling (725, n=7), typography
  (717, n=3-5), playful (597, n=6), AI (582, n=10), immersive (558,
  n=11). Below: WebGL (250), 3D (340), conference (~150-200).
  Small-n medians are directional only.
- Top of feed is dominated by 2026 SOTD carousels: 22 of top 25 are
  carousels. The one older reel in the top 6 is a masterclass promo
  (interactive-websites course), i.e. education about craft, not a site.
- Most-viewed reels are conference/keynote and masterclass content, not
  SOTD walkthroughs. Views and likes reward different things here.

What wins, in one line: a named studio, a clear identity concept, and a
scrollable story — presented as a calm carousel — beats raw technical
spectacle (WebGL/3D labels) and beats self-promotion.

## How Aalekh / Creative OS should use this feed

1. **Trend radar, monthly, scripted.** Re-run this aggregate monthly;
   watch category mix (AI share, architecture share), caption concept
   words, and credited-studio turnover. The value is the delta, not
   daily scrolling.
2. **Submission target research.** Before submitting any site, study the
   last ~50 SOTD carousels in the same category: identity proof shot,
   scroll narrative, accent discipline. Match the proof format (device
   mockup opener, screen-recorded scroll, identity-in-motion slide) in
   the submission assets themselves.
3. **Concept bar for Creative OS.** The feed rewards a named concept
   device in one sentence (identity inspired by a mountain; text as the
   medium in 30KB of JS; a robot framed as companion, not replacement).
   If a Creative OS demo/site cannot be captioned in that template, the
   concept is not sharp enough yet.
4. **Studio watchlist.** 76 credited handles in 83 posts = a ready-made
   list of currently-winning studios. Follow the repeat names; study
   their project pages, not their Instagram.
5. **Category gaps as opportunity.** E-commerce, food/hospitality and
   conversion-led product work are nearly absent. A commerce site with
   SOTD-level identity/storytelling faces a thinner field — and Creative
   OS patterns for commerce would be differentiated, not me-too.

## What to avoid

- Copying a featured site's layout/motion: the feed is a jury-taste
  signal, not a template library. Borrow the bar (restraint + accent +
  identity in motion), never the composition.
- Trend-chasing the label: adding WebGL/3D because it sounds award-y.
  In this sample those labels correlate with below-median engagement;
  the winners caption concept and story, not stack.
- Designing for the Instagram carousel instead of the site. The carousel
  is a delayed, compressed proof; the award is judged on the live site.
- Reading likes as jury scores. Likes here reward recognisable sectors,
  AI novelty and studio followings; SOTD selection happened earlier and
  elsewhere.

## Top example posts (own-author, by likes+comments)

1. Tresmares Capital (finance identity) — 1,505 engagement, 2026-08-05 —
   https://www.instagram.com/p/DbqofrxE2-N/ — proof that a serious sector
   wins on identity system + one accent + nature imagery.
2. AI in Design Report 2026 — 1,461, 2026-10-23 —
   https://www.instagram.com/p/De2DgUJkoAB/ — AI as editorial/report
   product, not chatbot demo.
3. Indigo Laboratory (jewelry) — 1,375, 2026-08-14 —
   https://www.instagram.com/p/DcBzeOwkZBD/ — luxury collection presented
   as thematic scroll story.
4. Butter (software product) — 1,353, 2026-11-25 —
   https://www.instagram.com/p/DgLJBx-D8uT/ — SaaS can win when brand
   presentation carries it.
5. Boc Studio (portfolio) — 1,309, 2026-11-11 —
   https://www.instagram.com/p/DfnF0ZMCNEE/ — studio portfolio with
   device-in-scene opener and motion reel.
6. Aino Agency — 897, 2026-07-24 —
   https://www.instagram.com/p/DbLu3wflAQT/ — text/ASCII/physics concept
   with a performance constraint as the headline idea; closest in spirit
   to Creative OS token/pattern thinking.
7. Kononenko Architectural Bureau — 2026-10-21 —
   https://www.instagram.com/p/Dew6DmHAbAN/ — minimalism + bold
   typography + immersive interaction for architecture.
8. Fauna Robotics — 830, 2026-08-12 —
   https://www.instagram.com/p/Db8qBxQCJQA/ — robotics framed as
   coexistence/storytelling, not specs.

## Limitations

- 83 own-author posts; small-n keyword medians are directional.
- Returned feed mixes eras and collab rows; not a clean "latest 100".
- Caption keywords understate visual traits (minimalism, motion);
  media-understanding covered only the top 25.
- Likes/comments/views are public counts at fetch time; no saves,
  shares or reach. No jury scores are visible from Instagram.

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party creator post/reel synthesis (not an official studio benchmark).
