> **Creative OS path map (load this file on website/UI-UX tasks only):**
> - `skills/award_winning_websites/` → `libraries/uiux-skills/` (`SKILL.md` + `references/*.md`)
> - `creative-os-registry/component-sources.json` → `registry/component-sources.json`
> - `skills/bounded_website_critique/` → `review/bounded-website-critique/` (capped 3-round critique)
> - Non-promoted refs (`creative-os.md`, `ayzz-colour-type.md`, `critique-loop.md`) → `sources/import-2026-12-27/skills/award_winning_websites/references/`
> - 24 HTTP-429 incomplete creator stubs + `creators-synthesis-3.md` + raw scrape/scripts → `sources/import-2026-12-27/raw-archive/` (evidence only, do not cite stubs as analysed)

# UI/UX Master — Everything Learnt, Distilled

One file to load first. Full depth lives in `skills/award_winning_websites/`.
Sources: @ayzz.thedesigner complete post analysis, 19 Awwwards winners,
ReactBits / Osmo / Annnimate / GSAP / Maxibestof / details.so, and real
builds (Loopwork SaaS, 91 Days of Sanaaa) with Aalekh Maheshwari.

## 1. The core idea
Award-level UI is not decoration. It is one memorable brand device,
executed with directed motion, texture and depth, inside a conversion
structure. Generic UI fails because it has components but no art direction.
Creative OS exists to supply that art direction as a system.

## 2. Art direction first
- Choose ONE concept device per site (a line, a shape, a material, a
  behaviour) and thread it through loader, nav, hero, sections and footer.
- Typography is structure: display type at hero scale, tight leading
  (0.88–0.94), asymmetric grids, negative space as a design material.
- Colour: warm/cool off-white or obsidian canvas, one disciplined accent,
  HSL-harmonised palettes (Maxibestof for palette starting points).
  Saturated gradient-card soup is the generic tell. Avoid it.
- Texture and depth: grain, paper, glass, fake-3D layering and shadows
  before WebGL. Earn one real 3D/WebGL moment only where it serves the idea.
- Every visual choice must be traceable to a benchmark or a brief decision.

## 3. Motion (Ayzz's strongest lesson)
- Motion is attention pacing, not ornament. Choreograph with GSAP +
  ScrollTrigger; do not hand-roll easing loops a library already solves.
- Load sequence: fast, branded, never a blank page. Intro patterns like
  Shockproof: first images slow and readable, then fast and overlapping,
  faces/subject always visible, exact zoom behaviour from the reference.
- Scroll: reveals with stagger, pinned storytelling, parallax in small
  doses, elastic footer stretch, marquee and split-text where earned.
- Pointer: magnetic buttons, custom cursor states, hover distortion or
  image trails only when they reinforce the brand device.
- Respect prefers-reduced-motion, keep 60fps on mid phones, and never let
  animation block content or hang on a loader.

## 4. Components and sections
- Check at most 2 sources per need: GSAP for choreography, ReactBits /
  Osmo / Annnimate for components, details.so for polish details.
  Name the library/component used in every build, or why none fit.
- Hero: one claim, one visual device, one action. No feature soup.
- Sections alternate rhythm: dense proof, breathing space, dense proof.
- Footer is a brand moment, not a sitemap dump: giant type, elastic
  interaction, clear final action.
- Micro-interactions: button states, form feedback, empty states and
  loading states are where premium is felt (details.so standard).

## 5. Mobile first, always
- Most people will see it on a phone. Design 390px first, then expand.
- Faces and subjects never cropped out. Tap targets 44px+. No horizontal
  overflow. Test the actual live page at phone size before claiming done.
- Performance budget: lazy-load media, compress images, split code,
  keep the first screen instant on 4G.

## 6. Copy and conversion
- Copy reads like a human, minimal and intelligent. No meta copy that
  explains the site to its visitor, no "demo" or "built with" clutter.
- One message per section, proof near claims, action always visible.
- Emotional sites read like a letter, not a manual. Product sites read
  like a real product, with real pricing, real contact, real states.

## 7. Accessibility and quality floor
- Semantic HTML, visible focus, keyboard paths, alt text, contrast that
  passes, aria where components need it. Premium includes everyone.
- Audit before ship: console errors, mobile overflow, broken links,
  form success/failure states, SEO title and meta description.

## 8. The critique loop (how quality is earned)
- Score every feature separately (hero, header, sections, footer, motion,
  type, colour, mobile) like an Awwwards jury. Improve, then re-critique.
- Cap the loop: max 3 rounds by default, weakest features first, honest
  evidence-capped score. Never inflate a self-score into an award claim.
- Compare fairly against real winners and name what still loses, and why.
- Verify visually (live/screenshot, phone size) before saying "looks good"
  or deploying. A builder report is not verification.

## 9. Topic playbooks
30 playbooks in the references cover SaaS, portfolio, e-commerce, editorial,
hospitality, healthcare, education, finance, culture and more. Each gives
the concept device, section order, motion recipe and failure modes for
that topic. Pick the playbook, then apply sections 2–8 above.

## 10. Working method that keeps quality high and cost low
- One compact CONTEXT.md per project: decisions, state/score, files, open
  fixes, tried-and-rejected. Read that, not the whole history. O(1) cost.
- Batch fixes into ONE edit pass with a delta brief: target, exact change,
  what not to touch. Never regress a part already approved.
- Analyse a reference once into a spec; treat the reference as the spec,
  not loose inspiration. Apply corrections exactly as given.
- State cost before big multi-agent runs. Quality and verification are
  never cut to save tokens.

## 11. What "best UI/UX library" means for Creative OS
Not the most components. The library whose defaults make generic output
impossible: opinionated tokens, art-direction rules, motion patterns,
agent rules files (Claude Code, Cursor, Windsurf, Antigravity), an MCP
server, audit/jury checks, examples that run in a minute, and proof from
real sites. That is the standard this pack teaches, file by file.

## 12. Ayzz-style creators, deep-analysed (25 Dec 2026)
700 returned posts/reels across @zanderwhitehurst, @filatov.design,
@uiux.asim, @creative_vaani, @appbrainy, @ceciliakimdesign and
@ux.by.felix, top-25 media understanding each. Full files:
references/creator-*.md and references/creators-synthesis.md.
- Critique loop (Zander): name one sin, show the artefact, state one
  principle, fix live one move at a time, before/after, named system.
- Measurable audit (Cecilia + AppBrainy): max 4 fixes, 4pt spacing,
  radius 24/16, 44pt targets, full empty/error/offline states, promote
  the screen's one answer to biggest type.
- Carousels are the save engine, reels the reach engine; ship both cuts.
- Comment counts are mostly keyword-funnel artefacts, not demand.
- Everyone pivoted to AI content in 2026; the open position is
  anti-generic, art-directed, audited UI for AI-generated interfaces.
- Content split: 70% critique/before-after proof, 30% roadmap/resources.
  Finite numbered series beat open-ended parts.

## 13. Inspiration, colour, legends, Awwwards 100 (25 Dec 2026)
600 more posts (uxui_shrut, thedesignely, abhidesigns__, gtamarashvili,
@awwwards, @dailywebdesign), 100 verified Awwwards SOTD sites
(17 Sep-25 Dec 2026), legends Norman/Zhuo/Wroblewski/van Schneider/Stanley.
Full files: references/creator-*.md, awwwards-latest-100.md,
legends-principles.md, creators-synthesis-2.md. NOTE: uiadrian, uxgoodies,
nngux, femkedotdesign hit Instagram 429 at 0 posts; stubs marked incomplete.
- Winners: Developer Award 98%, mean public score 7.50; storytelling and
  guided sequence rising, hero video/many-colours/unusual nav falling.
- Jury taste: quiet ground + one accent + concept in one sentence;
  motion 19/25, scroll narrative 15/25 in @awwwards top visuals.
- Colour: 4-colour numbered palettes, base pair + unexpected accent,
  always applied proof on a mockup, never swatches alone.
- Micro-animation: one hand-built artefact per post; measure own timings.
- Research floor: signifiers + feedback + recoverable errors (Norman),
  360px mobile-first, 44-48px targets, minimal forms (Wroblewski),
  value before ease before delight (Zhuo).

## 14. Full-deep 24-account batch — rate-limit blocked (25 Dec 2026)
Aalekh approved 100 posts each for 24 more accounts (retry: uiadrian,
uxgoodies, nngux, femkedotdesign; website/Framer, UX thinking, agencies
ramotion/cuberto/tubik/fireart_studio, inspiration uitrends/
uxdesignmastery/usemuzli/gifux). First posts call returned Instagram
HTTP 429 at 0 posts; all calls stopped per rules, no findings invented.
Stubs: references/creator-*.md for all 24; map + resume plan in
references/creators-synthesis-3.md. Resume in small sequential batches
after the limit clears; synthesis 1+2 remain source of truth until then.

## 15. Studios and component websites (25 Dec 2026)
- Study order: basement.studio, Locomotive, Lusion, Metalab, Pentagram first;
  full 19-studio guide in references/studios-to-study.md. Motion must have a
  job; one spectacle with strict typography; systems beat pages.
- Component default stack: shadcn/ui base (ship Creative OS as a `@creative-os`
  registry) + Animate UI/Motion Primitives inside the app + SmoothUI free MIT
  motion + React Bits sparingly for hero/text. Magic UI/Aceternity/Cult UI are
  a parts bin, always re-tokenised. 21st.dev for fast options with licence
  review. Full verified tables in references/component-websites.md.
- Corrections: details.so is real, details.mo does not resolve. React Bits is
  220+ (not 238), Animata 167 (not 169+), Eldora installable is 55 (not 150+).
- Max 2 sources per need; name the library used; GSAP for choreography.

## 16. Component source registry (25 Dec 2026)
- Creative OS now knows which website to take what from: 67 verified sources
  (30 free, 36 partial, 1 paid) in references/component-source-registry.md +
  creative-os-registry/component-sources.json, 35 routing needs, max 2
  sources per need. Copyable-code only in routing; inspiration-only separated.
- Defaults: hero React Bits, landing Magic UI/HyperUI, app Animate UI/Motion
  Primitives on shadcn/ui, scroll GSAP/Codrops, WebGL Drei/Three.js, icons
  Lucide/Iconify, palette Maxibestof. Licence bright lines in registry:
  Shadertoy default non-commercial, Hover.css commercial paid, never bundle
  Aceternity/Osmo/Annnimate/MadeForAward/ReactDrops/Kokonut Pro source.

## 17. 24-account batch, attempt 2 — still rate-limited (25 Dec 2026, 15:54 IST)
Scheduled retry hit Instagram HTTP 429 on the first posts call (@uiadrian,
0 posts); all calls stopped. Coverage remains 0/2400, all 24 creator files
INCOMPLETE stubs, no findings added. Attempt 3 scheduled ~1 hour later
(max 4 attempts). Synthesis 1+2 remain source of truth.

## 18. 24-account batch, attempt 3 — still rate-limited (25 Dec 2026, 15:57 IST)
Rotated order starting @ramotion (profile verified: 157,088 followers, 1,278 posts, verified); first posts call HTTP 429 at 0 posts, all calls stopped. Coverage remains 0/2400, all 24 creator files INCOMPLETE stubs, no findings added. Attempt 4 (final, max 4) scheduled ~1 hour later starting with cuberto. Synthesis 1+2 remain source of truth.

## 19. 24-account batch, attempt 4 — still rate-limited, no cap now (25 Dec 2026, 21:00 IST)
Rotated order starting Cuberto. @cuberto is empty; verified real handle is
@cubertodesign (106,767 followers, 764 posts). First real posts call HTTP 429
at 0 posts, all Instagram calls stopped. Coverage remains 0/2400, all 24
creator files INCOMPLETE stubs, no findings added. Aalekh removed the attempt
cap: keep retrying until all 24 complete. Attempt 5 scheduled 26 Dec ~9:00 AM
IST starting @tubik. Synthesis 1+2 remain source of truth.
