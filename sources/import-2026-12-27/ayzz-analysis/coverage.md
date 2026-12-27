# Coverage log — ayzz.thedesigner analysis (internal, not user-facing)

Date checked: 2026-12-23

## Instagram pagination
- Command family: posts --username ayzz.thedesigner --limit 50 --post-types POST,REEL, paginated with --after next_cursor
- Pages fetched: 18 (page sizes: 34,50,50,34,50,50,50,50,50,50,50,50,50,50,50,50,50,19)
- Stop reason: has_next_page false on page 18. No repeated cursor, no no-new-items stop.
- Unique items by post_id: 837 (828 ayzz.thedesigner, 9 zz.studio.design)
- Media types: 761 video, 70 carousel, 6 image
- Date range: 2021-08-18 to 2026-12-22
- By year: 2021:9, 2023:55, 2024:171, 2025:175, 2026:427
- Profile post_count at parent check: 543; followers ~274,435-274,436
- Gap note: 719 unique caption-prefix groups in 837; 70 duplicate groups; 34 items likes<=2 (32 in 2026). Mechanism for 837 vs 543 not confirmed; stated as inference in MD.
- Errors: none. No 429, no 500. One script false-positive on substring "429" inside IDs before any successful page parse; fixed detection, re-ran. No rate-limit response received.
- Raw outputs: raw/posts-page-01.json … posts-page-18.json; pagination-summary.json; all-posts.json (merged deduped)

## Media-understanding
- Selected: 216 (selection rule in MD §0; selected-media.json with reasons)
- Batches: 1 test batch of 5, then 22 batches (10×21 + 1) = 23 calls total
- Returned: 216/216, errors: none, no 429/500
- Composition: 182 video, 32 carousel, 2 image; years 2021:9, 2023:26, 2024:38, 2025:39, 2026:104; includes all 9 zz.studio.design
- Narrative present: 200; on_screen_text present: 171; transcript present: 94
- Raw outputs: raw/understanding-001-005.json … understanding-216-216.json; records.json merged
- Image/thumbnail URLs: none returned in media fields (only profile pic/profile URL). No URLs guessed/downloaded.

## Live checks
- browser.search: Two26/Awwwards, zzstudio.design, Evermark Global
- browser.open: animorio Two26 teardown, Awwwards Two26 listing, two26.studio, evermark-global.com
- No live browser task used; text fetch only.

## Output
- MD: ~/workspace/your_files/ayzz-thedesigner-website-design-breakdown.md
- Captions paraphrased; no FBIDs/cursors/signed CDN URLs/emails/phones intended in MD (verify by grep before report).
