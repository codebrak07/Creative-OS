# Ayzz — coverage, method, limitations

Detail file for `ayzz-complete-archive.md`. Open when you need coverage limits, the 837-vs-543 gap, or method caveats. Labels OBS/LIVE/INF/REC/SELF are defined in the main archive and must not be stripped when reusing a claim. Evidence checked 23 December 2026; captions paraphrased, none reproduced verbatim. Original § numbers kept throughout. Map: §1.3–1.5,§3 `ayzz-evidence-counts.md`; §20 `ayzz-coverage-method.md`; §4.3,§10 `ayzz-components.md`; §5.2–5.13 `ayzz-section-variants.md`; §6 `ayzz-motion-measured.md`; §7–8 `ayzz-texture-depth.md`; §9 `ayzz-colour-type.md`; §11–12 `ayzz-process-tools.md`; §13,§17–18 `ayzz-business-blueprint.md`; §14–16 `ayzz-projects-chronology.md`.

---

## 20. Coverage, method, and limitations

### 20.1 Coverage, stated exactly

- Checked 23 December 2026. Profile at check: @ayzz.thedesigner, about
  274.4k followers, profile post count shown as 543.
- Pagination to the end of the posts/reels list: 18 pages, 837 unique
  items retrieved. Of those, 828 authored by @ayzz.thedesigner and 9 by
  @zz.studio.design returned with his list (studio/collaboration
  posts). Media types: 761 video, 70 carousel, 6 single image. Date
  range retrieved: 18 August 2021 to 22 December 2026. By year: 2021:
  9 · 2023: 55 · 2024: 171 · 2025: 175 · 2026: 427. No 2022 items were
  retrieved; the list gaps between October 2021 and March 2023.
- Caption/metadata coverage: 837 of 837 retrieved items.
- First deep-inspection pass: 216 items through stored
  media-understanding (narrative summary, on-screen text, transcript
  where present): 182 video, 32 carousel, 2 image; all 9 studio posts;
  by year 2021: 9 · 2023: 26 · 2024: 38 · 2025: 39 · 2026: 104.
  Selection covered all studio posts, top posts per topic cluster,
  highest-scoring overall, recent September–December 2026
  website-relevant posts, and a stratified sample per earlier year.
  Return rates: narrative 200, on-screen text 171, transcript 94.
- Second deepening pass: remaining 621 items grouped by normalised
  caption prefix into 530 representatives (498 from unrepresented
  groups, 32 representatives of already-represented groups), prioritised
  by website/design keyword relevance, engagement, recency, and year
  round-robin. All 530 inspected in 53 batches of 10, no errors, no
  rate limiting.
- Total deep-inspected: 746 of 837 distinct items, 89.1%. By year:
  2021: 9/9 · 2023: 54/55 · 2024: 163/171 · 2025: 159/175 · 2026:
  361/427. By type: 672 video, 68 carousel, 6 image.
- The 91 not deep-inspected are non-representative members of
  near-duplicate caption-template groups (2023: 1 · 2024: 8 · 2025: 16 ·
  2026: 66; 89 video, 2 carousel). Coverage is therefore 746/837 items
  and effectively all caption-template families, not a guarantee about
  every variant's visuals.
- Combined stored-text return rates (746): narrative 703 (94.2%),
  on-screen text 641 (85.9%), transcript 347 (46.5%). New-pass rates
  (530): narrative 503 (94.9%), on-screen text 470 (88.7%), transcript
  253 (47.7%), semantic understanding 506 (95.5%). Carousels/images in
  the new pass returned narrative but no on-screen-text list or
  transcript (0/40), so carousel slide text is available only via
  narrative paraphrase.
- Live checks: Two26 Studio site, Evermark Global site, Two26 Awwwards
  listing, and one third-party Two26 code teardown. Live text confirms
  section order and copy; the teardown is the source for exact Two26
  GSAP/Lenis timings. Those timings are Two26-specific.

### 20.2 The 837 versus 543 post-count gap

- OBS: The gap between 837 retrieved items and the 543 profile post
  count could not be fully explained from returned data. Do not treat
  837 as 543 grid posts plus exactly 294 of anything.
- OBS inside the retrieved set: many near-duplicate variants of the same
  reel/caption (719 unique caption-prefix groups in the first-pass
  grouping; 699 non-empty groups in the second-pass grouping with a
  different normalisation; 70–71 duplicate groups depending on grouping;
  34 items with 2 or fewer likes, 32 from 2026), plus 9 studio-authored
  collaboration items.
- INF: The pattern is consistent with trial/test/reposted reel variants
  and off-grid reels being returned by the list endpoint. That mechanism
  is inference, not confirmed. Safe statement: caption/metadata coverage
  is broader than the visible grid count; not every visible grid post
  was individually visually inspected.

### 20.3 Method limits

- Stored media understanding is not frame-by-frame viewing. Visual
  claims come from stored narrative, on-screen text, and transcript,
  not from watching every reel. No post image/thumbnail URLs were
  returned in media fields, so no signed image URLs were guessed or
  downloaded, and colour/typography claims beyond documented palettes
  and named fonts are pattern-level, not pixel-sampled.
- Narratives can misread names, numbers, dates, and small text. Known
  conflicts are flagged in place: Evermark orange hex and typeface,
  award certificate years, the performance-post currency misreading,
  the Quantro name, the 1,188 clients-versus-leads title. Where sources
  conflict, on-screen text and live listings win.
- Empty transcript/on-screen fields mean no stored text was returned,
  not silence or absence of text in the reel.
- Caption grouping can lump distinct concepts sharing a template and
  can split true duplicates with edited captions. Duplicate means
  template family, not identical file (§3.8).
- Mention counts are proxies. Caption substring counts inflate hashtag
  boilerplate; combined inspected counts include incidental on-screen
  words from narrative summaries. Both bases are labelled wherever used;
  never mix them in one comparison.
- Engagement comparisons mix follower growth, year, format, and
  duplicate variants; views are unavailable for carousels/images; no
  saves/shares/reach data was available. Format conclusions are
  directional.
- Exact motion timings are measured only for Two26 via teardown. Other
  timings are Figma-prototype durations or INF recreation values.
- Concept-versus-shipped status is often unconfirmed in brief-format
  showcases; staged brand challenges are fictional by design. §15 labels
  every named project accordingly.
- Client, revenue, lead, team-size, and personal-history claims are
  self-reported unless verified live. Pricing beyond the stated doctrine
  was not verified and is not claimed.
- Accessibility (14 mentions) and SEO (4 mentions) are minor themes in
  his content. REC material in this archive completes his method; it
  must not be attributed to him as emphasised doctrine.

### 20.4 Source map

- Start-to-end breakdown: positioning, anatomy, motion, texture, depth,
  colour/type, components, process, chronology, appendix of notable
  posts, live references.
- Deepening notes: second-pass coverage, quantified topic/tool
  frequencies, format taxonomy, 60-30-10, gradient light source,
  hero-five-times, inspiration hierarchy, anti-romantic UX, AI/Relume
  workflow, pricing/leads corrections, Tripo update, Nike origin post,
  format economics, new named cases.
- Playbook: one-sentence system, ten pillars, consolidated process,
  business doctrine summary, fully merged into this archive.
- Coverage log: pagination record, media-understanding batches, live
  checks, gap note. Raw JSON was consulted only as the coverage record;
  no platform identifiers from raw files appear in this archive.

*End of archive. For generic implementation recipes read
`motion-recipes.md` and `texture-depth-3d.md`; for per-topic translation
read `topic-playbooks.md`; for Awwwards-side patterns read
`awwwards-complete-archive.md`; before shipping, score against `qa-rubric.md`.*

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party @ayzz.thedesigner post/reel analysis (labelled OBS/LIVE/INF/REC/SELF in source).
