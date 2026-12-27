# @dailywebdesign on Instagram — what gets featured, and how to use the feed

Curation/aggregator analysis for Aalekh / Creative OS. Unlike @awwwards
(an award body's showcase), this is a high-volume inspiration feed run by
an individual curator. The useful question is what kind of creator content
it amplifies, how the caption funnel works, and what actually earns
engagement versus views.

## Profile snapshot

- Handle: @dailywebdesign, display name "Brandon Groce | UI UX Web
  Design Inspiration", run by @brand0ngr0ce.
- Followers in sample: 578,970 (parent brief said ~579K, ~3,166 posts).
- Bio positioning (paraphrased): daily web design and AI inspiration;
  content that turns attention into users; claims 10M+ monthly reach
  among creatives (self-claimed, not verified here).
- Role: aggregator. It reposts other creators' carousels/reels with a
  credit line, then attaches its own lead-magnet CTA and hashtag block.

## Sample coverage (honest)

- Fetched 2026-12-25 via Instagram connector, POST+REEL, paginated:
  48 + 37 + 15 = **100 unique posts**.
- Of those, **81 are authored by @dailywebdesign**; 19 carry another
  username (14 are the curator's personal handle @brand0ngr0ce, plus
  designgemstudio x2 and three singletons). Analysis uses the 81
  own-author posts unless stated.
- Own-author date range: **2026-05-05 to 2026-12-24**, all 2026 — a much
  fresher, denser sample than @awwwards. Format: 40 carousels, 39
  videos/reels, 2 images.
- Raw/aggregate data:
  `~/workspace/creators-analysis-2/raw/dailywebdesign.json`,
  `~/workspace/creators-analysis-2/agg/dailywebdesign.json`. The third
  page (15 posts) was saved as extracted fields with paraphrased caption
  summaries because the tool layer did not persist that page; counts,
  dates, likes, views and URLs are exact.
- Likes are hidden/missing on 11 of 81 own posts (mostly reels);
  engagement medians below exclude missing likes.
- Media-understanding was run on the top 25 own-author posts by
  likes+comments; all 25 narratives were extractable. Visual counts are
  out of 25.

## What gets featured (evidence)

The caption tells you almost nothing about the featured design. Median
caption 438 characters, but it is template: a one-line credit, a
comment-keyword CTA, and a hashtag block (median 24 hashtags). Strip the
hashtags and CTA and the remaining substantive text is usually just
"By @creator". Consequences:

- Raw caption keyword counts are boilerplate artifacts. Figma appears in
  56/81 captions and "3D"/"interaction" in 32-42, almost entirely via the
  repeated hashtag block — **not** evidence the featured work is Figma,
  3D or interaction design. Any analysis of this feed must use visuals.
- Credit line opening ("By @x" / "Post by @x"): 39/81 start that way;
  a mention appears in 79/81. The featured creator is the headline.
- Credited mentions: 49 unique handles. Most repeated: ixdf_org x12
  (course sponsor in meme captions), design_duckk x9 (meme source),
  uiux.subash x5, lottie.files x4, startuxdesign x3, lovart.ai x3,
  expert.pitch x3, jitter.video x3, ui.abraham x2, creative_vaani and
  fontbrainy in the top posts. This is a **creator-carousel ecosystem**,
  not a studio-site ecosystem.

What the top 25 actually are (media-understanding, n=25):

| Content type in top 25 | Count |
|---|---|
| Educational carousel (tutorial, formulas, taste, career, design system) | ~8 |
| Hero-section collections ("hero of the month", stylish heroes) | 3+ (hero mentioned 6/25) |
| AI website-prompt demos (copy-the-prompt carousels) | 3 (AI/prompt 10/25) |
| Designer memes (design_duckk clips) | 5 |
| Color-palette talking-head tips | 2 (color 6/25) |
| Typography/font posts | 2 (typography/font 7/25) |
| Trend roundups (2026 trends x2) | 2 |
| Navigation ideas / animated UI libraries | 2 |
| Branding-advice carousel | 1 |
| Screen-recorded landing-page build | 1 |

Visual traits across top 25: animation/motion 13, dark presentation 12,
AI/prompt framing 10, logo/brand 9, grid/cards 8, minimal/clean 8,
typography/font 7, mockup/device 7, hero sections 6, color systems 6,
meme/humor 5, illustration/render 5, gradient 4, dashboard/app UI 4,
scroll 3, Figma 3, 3D only 1.

Interpretation:

1. **This feed features content about design, not designed sites.**
   Tutorials, collections, prompts, memes and tips dominate the top;
   a single featured live website is rare. It is a creator-economy feed.
2. **Hero sections are the unit of inspiration.** Collections of heroes
   (grid preview, then one per slide) are a repeatable winning format —
   the first viewport as a collectible.
3. **AI prompts are the current currency.** "Viral website prompts"
   carousels (title card, five AI-generated hero demos, copy-the-prompt
   panel) take the #1 spot and recur. The featured skill is prompting,
   not designing.
4. **Dark, animated, card-grid presentation** is the visual default of
   winning posts — closer to Dribbble/product-UI taste than to the
   restrained editorial taste of @awwwards.
5. **Memes are load-bearing.** 5 of top 25 are designer-humor clips,
   each carrying a course-sponsor CTA. Relatability is a distribution
   channel, not a distraction.

## Caption and credit format (the funnel)

- **80 of 81 own captions contain a comment-keyword CTA.** Keywords by
  posts containing them: PROMPTS 34, MOCKUP 14, LEARN 12, LOTTIE 4,
  LOVART 3, JITTER 3, FIREFLY 2, ROCKET 2, plus singletons (CAPCUT,
  PIXVERSE, EXPRESS, KIMI, GENSPARK...). The CTA rotates with the
  current lead magnet / sponsor: prompt guide, mockup tool, course,
  then named AI tools.
- Structure: credit line first (featured creator), separator, CTA
  sentence, separator, ~24-hashtag block. The featured work is never
  described; the caption is a funnel, the carousel is the content.
- Hashtag block is near-identical across posts (webdesign 51, figma 48,
  appdesign 44, uiux 43, designinspiration 40, visualdesign 40,
  learning 40...). It is SEO boilerplate, not taxonomy.
- Only 5/81 captions contain a URL. Distribution stays inside Instagram
  DMs via the comment keyword.
- Contrast with @awwwards: 0 CTAs, median 1 hashtag, project-page link.
  Two opposite curation economies: attribution+click-out vs
  credit+comment-funnel.

## Engagement evidence

Own-author: median likes 249, median comments 8, max likes 1,172,
max comments 594. Reels: median views 167,182 (n=33 with views),
max 973,118.

- Carousels (n=40, 36 with likes): median likes 311, median engagement
  329. Videos (n=39, 33 with likes): median likes 83, median
  engagement 99 — but median views 167K.
- **Views and likes are decoupled.** The five most-viewed reels
  (570K-973K views) have 28-83 likes each and are AI-tool promo /
  comedy-sketch style content. Reel reach is bought by format and
  sponsor content; carousel likes reflect designer saves/appreciation.
  Never rank this feed by views alone.
- Comments are CTA-inflated: the #1 post by engagement has 594 comments,
  overwhelmingly prompt requests. Comment count here measures funnel
  mechanics, not design discussion.
- Clean-caption signals (hashtags/CTA stripped, small n): color posts
  median likes ~549, how-to/tutorial ~349-549, hero-section collection
  1,160 (n=1), font alternatives 685 (n=1 in top set), design-system-in-
  Claude 663. Meme captions median likes ~305-403 with high views.
  AI-tool promo reels: high views, low likes (median likes ~43-69 for
  AI-captioned posts).
- Top 25 split: 16 carousels, 9 videos. Carousel collections and
  tutorials are the reliable engagement core; reels are reach lottery
  plus sponsor inventory.

What wins, in one line: a saveable carousel (heroes, formulas, fonts,
prompts, trends) with a comment-keyword funnel beats a beautiful single
site screenshot, and memes keep the account in feeds between tutorials.

## How Aalekh / Creative OS should use this feed

1. **Format radar, not taste radar.** Mine it for content formats that
   travel (hero collections, prompt carousels, formula lists, trend
   roundups, before/after, font alternatives) if Aalekh ever publishes
   Creative OS content. Do not mine it for jury taste; that is
   @awwwards' job.
2. **Hero-section benchmark set.** The hero collections are a fast,
   dense sample of what the broad designer audience currently saves.
   Use them as the "market average" baseline a Creative OS hero must
   visibly beat — then check the same category on @awwwards for the
   award bar. Two baselines, two different jobs.
3. **Creator watchlist for collaboration/repost.** Repeat credited
   creators (uiux.subash, creative_vaani, expert.pitch, fontbrainy,
   startuxdesign, saurabhux, adarshxdesign) are the supply side of this
   feed. A Creative OS carousel in their format (tokens/formulas/prompt
   pack) is the realistic route to being featured here — sites are not
   the unit this feed trades in.
4. **Funnel mechanics, if/when publishing.** One keyword, one lead
   magnet, credit first, hashtags as boilerplate. Note the cost: comment
   sections become transactional; there is no design critique to learn
   from in the replies.
5. **AI-prompt trend watch.** Prompt carousels + sponsored AI-tool reels
   show where tool marketing money is flowing (Lovart, Jitter, Lottie,
   Firefly in this sample). Useful competitive intel for Creative OS
   positioning: patterns/tokens as the durable layer above prompt tools.

## What to avoid

- Copying featured heroes/layouts: they are AI-generated demos and
  collection fodder, often without a live site behind them. Steal the
  format, not the design.
- Mistaking hashtag boilerplate for trends (Figma/3D counts are
  template artifacts) or views for quality (top-viewed = sponsor/comedy
  reels with double-digit likes).
- Trend-chasing the dark-gradient-card aesthetic because it fills this
  feed; it is the opposite of the restraint @awwwards' top posts show.
  Pick the bar per project, consciously.
- Building for the comment funnel at the expense of the work: PROMPTS-
  style bait grows an account, not a portfolio, and the audience it
  attracts asks for freebies, not commissions.

## Top example posts (own-author, by likes+comments)

1. Viral website prompts carousel (Daniel Snows) — 1,328 engagement
   (594 comments, mostly prompt requests), 2026-11-23 —
   https://www.instagram.com/p/DgFipPTGZPA/ — the prompt-demo format at
   maximum funnel efficiency.
2. Screen-recorded landing-page build (andreyknabbenn) — 1,247,
   2026-10-08 — https://www.instagram.com/reel/DeO_InVDCFa/ — process
   video beats finished-site screenshots.
3. Hero-section collection (creative_vaani) — 1,218, 2026-11-09 —
   https://www.instagram.com/p/DfhfNH5F3Yw/ — grid preview + one hero
   per slide; the feed's core collectible.
4. Branding advice carousel (expert.pitch) — 1,069, 2026-11-12 —
   https://www.instagram.com/p/DfpNlaql_iZ/ — "you don't need X, you
   need Y" contrarian list format.
5. Design system in Claude (uiux.subash) — 779, 2026-12-09 —
   https://www.instagram.com/p/Dgut6lRlwqB/ — directly relevant to
   Creative OS: design-system-as-AI-skill is a proven topic here.
6. Font alternatives to Poppins (fontbrainy) — 696, 2026-11-05 —
   https://www.instagram.com/p/DfXMBVLl-T3/ — typography opinion +
   alternatives = saveable.
7. Color combos explained (niki.aroca) — 620, 346K views, 2026-11-04 —
   https://www.instagram.com/reel/DfUnL0giaIS/ — talking-head color
   tips; rare reel with both views and likes.

## Limitations

- 81 own-author posts, all 2026; sponsor/CTA rotation means topic mix
  shifts with deals, not only taste.
- Captions do not describe featured work; visual analysis rests on
  media-understanding of the top 25 only.
- Likes hidden on 11 posts; comment counts are funnel-inflated; views
  exist only for reels. No saves/shares/reach available.
- Bio reach claim (10M+/month) is self-reported and unverified.

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party creator post/reel synthesis (not an official studio benchmark).
