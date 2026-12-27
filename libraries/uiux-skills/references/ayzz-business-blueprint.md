# Ayzz — business doctrine, content lessons, recreation blueprint

Detail file for `ayzz-complete-archive.md`. Open when pricing, presenting work, or planning a recreation build. Labels OBS/LIVE/INF/REC/SELF are defined in the main archive and must not be stripped when reusing a claim. Evidence checked 23 December 2026; captions paraphrased, none reproduced verbatim. Original § numbers kept throughout. Map: §1.3–1.5,§3 `ayzz-evidence-counts.md`; §20 `ayzz-coverage-method.md`; §4.3,§10 `ayzz-components.md`; §5.2–5.13 `ayzz-section-variants.md`; §6 `ayzz-motion-measured.md`; §7–8 `ayzz-texture-depth.md`; §9 `ayzz-colour-type.md`; §11–12 `ayzz-process-tools.md`; §13,§17–18 `ayzz-business-blueprint.md`; §14–16 `ayzz-projects-chronology.md`.

---

## 13. Business and pricing doctrine

Pricing evidence is thin in volume but explicit in content. Do not
over-generalise beyond these statements. Pricing caption mentions: 3 of
837. The doctrine matters to websites because it decides CTA type,
proof requirements, and whether prices appear on the page at all.

### 13.1 Value pricing

- OBS: Charge per project, not per hour. Do not list standard pricing
  publicly for agency work. Get on a call, understand the business,
  then quote. Price by client goals, revenue, and ROI, not one price
  for everyone. When pushed on price, hold the price and explain value;
  if a discount is given, reduce scope. Beginner-versus-pro format,
  November 2026.
- OBS: Charge for the solution/problem fixed, not screens, designs, or
  time. Diagnostic examples: poor retention leads to storytelling and
  interactivity; poor conversion leads to repositioning and engaging,
  easy-to-click CTAs. Value framing is presented as the route to
  multiples-higher rates.
- INF: Website consequence: the page sells diagnosis and outcome, then
  routes to a call. A public price list would contradict the doctrine;
  an FAQ cost answer explains scope-based pricing without evading
  (§5.12).

### 13.2 Portfolio convinces, does not acquire

- OBS: Portfolio alone does not bring clients; it convinces them.
  Acquisition channels: cold outreach (calls, DMs, email, even walking
  into local businesses with a specific critique), paid ads reinvested
  from project revenue, organic content posted consistently for 3–6
  months on one platform before judging, and agency profiles on
  marketplaces.
- OBS nuance: freelance marketplaces are dismissed as the long-term path
  in one version while marketplace agency profiles are listed as a
  channel in another. Encode as not gig-platform dependence, not never
  marketplaces.
- SELF: Early-career contrast: landing pages for a few dollars, a month
  of viral DMs with zero revenue because sales/closing was missing,
  fear of announcing the agency despite a large following. Lesson:
  distribution without a sales process does not convert.
- OBS: Content as agency funnel: every design post is expected to
  generate enquiries; free playbook/masterclass lead magnets convert
  followers to DMs; awards and case-study reels are referral-trust
  assets.

### 13.3 Leads evidence, qualification filter, performance stance

- SELF, corrected: 1,188 leads in November 2025–October 2026 from
  organic content, breakdown dominated by Instagram (about 59%), then
  Facebook (about 26%), email, Google, referral, YouTube, LinkedIn;
  roughly four leads per day; no cold outreach in that period. The
  on-screen title says clients; body/transcript says leads. Encode as
  leads, self-reported, unverified. Never as 1,188 clients.
- OBS: Minimum price shown on the booking page so unqualified leads do
  not book. Do not quote a currency amount for the filter; stored
  narrative misreads part of the performance post as currency amounts,
  while transcript supports booking-call volume plus an unspecified
  minimum price.
- OBS performance stance: developers aim for Lighthouse performance
  above 80; around 70 is acceptable; big companies prioritise media and
  animation over raw score; perceived speed matters more than the
  score.
- REC completion: still compress assets, budget page weight (§18.4),
  respect reduced motion and keyboard access. His stance licenses rich
  media with judgement; it does not license a 10MB hero.

### 13.4 Operations doctrine that shapes delivery

- OBS: Notion as single system for leads/projects/SOPs/onboarding/
  timelines; async walkthroughs; booking links; dual payment platforms;
  Figma for proposals/welcome docs (§12.4).
- OBS: Animated prototype recorded and sent to client/developer as
  motion spec; responsive phone demo as proof; sitemap approval before
  design. These are trust devices as much as production steps: the
  client sees behaviour before build, so launch holds no motion
  surprises.
- INF: For skill outputs, mirror the trust devices: show section order
  before visuals, prototype the hero motion before full build, prove
  mobile behaviour explicitly. Award-level claims without those proofs
  are tutorial scope (§2.4).


---

---

## 17. Hooks and content lessons that inform website quality

Only lessons that change website quality or its presentation are kept.
Growth mechanics without design consequence are excluded.

- Show the finished result first, then rebuild it. OBS teaching move;
  website consequence: hero and case-study pages lead with outcome and
  proof, process second (§5.1).
- The tutorial is the second monetisation of the same design. OBS
  (Nike/Indomie/Fujifilm pattern); consequence: design work should be
  captured as reusable proof — prototype recording, case-study carousel,
  award submission (§11.1 step 11).
- Diagnose out loud before rebuilding. OBS critique format;
  consequence: redesign proposals start with the §16 audit, not with
  new visuals.
- One-variable demonstrations. OBS; consequence: present design options
  as controlled contrasts (same layout, different colour application)
  so clients choose on evidence (§11.5).
- Claim, brief, constraints, process proof, reveal. OBS client-brief
  format; consequence: case-study storytelling template (§3.5).
- Beginner-versus-pro contrast pairs. OBS; consequence: pricing and
  process pages teach by contrast (hourly versus value, template versus
  directed) without lecturing (§13).
- Reels distribute, carousels document. OBS format economics;
  consequence: motion proof in video, system proof in documents (§3.1).
- Comment-keyword lead magnets and alternate CTAs. OBS; consequence:
  low-commitment capture beside the primary CTA for not-ready visitors
  (§5.1, §3.7).
- Engagement is not quality. OBS meme distortion and variant dilution;
  consequence: never rank design decisions by likes; rank by focal
  clarity, proof specificity, and conversion order (§3.6, §3.8).
- Scarcity thesis. OBS: clean is commoditised, interactive/editorial/
  story-led is scarce. Consequence: every section must earn memorability
  through device, type, motion, or proof — or be cut (§1.2).

---

---

## 18. Recreation blueprint and minimum viable version

### 18.1 Stack options

**Option A, closest to shipped stack (OBS/LIVE):** Webflow (CMS for
work/blog, client editing) plus custom code embeds: GSAP with
ScrollTrigger, SplitText, DrawSVG; Lenis; Barba if multi-page
transitions are needed. Assets: AVIF/WebP images, MP4/WebM loops with
poster, SVG strokes/icons, Lottie/Rive micro-animation. Pros: fast
client handover, visual responsive control. Cons: custom-code
organisation and page-weight discipline required.

**Option B, code-first equivalent (INF):** Next.js/React, or Astro for
content sites, plus GSAP ScrollTrigger, Lenis, Barba or view
transitions; Three.js/R3F or Spline embed only for a true 3D hero;
design tokens for the system. Pros: performance control, component
reuse, testing. Cons: client editing needs a CMS layer, more dev time.
Next.js itself has only 2 inspected mentions; this option is an
equivalent, not his evidenced default.

**Option C, no-code lighter (OBS platform rule):** Framer for
landing/portfolio with client control; Shopify for e-commerce with
custom sections; Webflow when animations/functionality grow. Keep motion
to built-in reveals plus one custom GSAP moment rather than forcing
award-site choreography into a tool that fights it.

### 18.2 Build order (INF, following his process)

1. Strategy: audience, offer, fear, proof inventory, sitemap, section
   order (§5.1).
2. Brand device: colour tokens with 60-30-10 proportions, type pair,
   stroke/illustration/product material, corner-radius language.
3. Static design: hero five ways (§11.4), choose, then full homepage,
   then inner pages; mobile frames for hero/nav/cards/FAQ/footer.
4. Motion prototype: hero intro, one mask reveal, services line,
   deck/FAQ, footer; record video for stakeholder/dev reference.
5. Build structure: semantic sections, CMS collections, forms, SEO/meta,
   accessibility landmarks.
6. Motion layer: Lenis plus ScrollTrigger reveals, SplitText headlines,
   DrawSVG lines, magnetic buttons, marquee, deck/FAQ, footer stretch;
   per-section init functions (Two26 pattern, LIVE).
7. Assets: compress images (AVIF/WebP, responsive sizes), video loops
   muted/playsinline/poster, font subsetting, AI-expanded product
   variants where needed.
8. QA: mobile/touch, keyboard, reduced motion, slow network, no-JS
   fallback, contrast per colour state, layout shift and largest paint,
   form/CRM integration. Score with `qa-rubric.md`.
9. Launch: analytics, search console, awards/case-study capture,
   testimonial request.

### 18.3 Performance and accessibility pitfalls (REC unless marked)

- LIVE: Two26 image weight criticised at about 10.7MB page. Budget:
  hero image at most about 300KB, total initial page at most about
  2.5MB, video loop at most about 3MB with poster, fonts at most about
  150KB subset. Budgets are INF/REC, not his stated numbers; his stated
  stance is Lighthouse above 80, about 70 acceptable, perceived speed
  first (§13.3).
- Unused libraries: Two26 loads CustomEase/CustomBounce/MotionPath
  without using them (LIVE). Load only plugins actually called.
- Lenis plus pinning plus mobile Safari: test address-bar resize, anchor
  jumps, modal scroll lock.
- SplitText headlines: keep accessible name intact; never split body
  copy into chars.
- Deck/FAQ/carousel: keyboard, focus, aria-expanded/controls, visible
  indicators.
- Reduced motion: disable smooth scroll, loops, parallax, bounce,
  stretch; fade instead.
- Hover-only content: duplicate on tap/focus; names, prices, results
  never hover-only.
- Contrast: orange/cream, pink/black, white/gold checked per state,
  including every colourway variant.
- Frame rate: animate transform/opacity only; avoid continuously
  animating blur/filter/box-shadow; will-change sparingly; pause
  off-screen canvas/video.

### 18.4 Minimum viable Ayzz-style page (INF)

If the full award version is out of scope, keep these five and skip the
rest:

1. Hero with giant claim, one object/illustration, proof strip,
   magnetic CTA.
2. Marquee of services/claims.
3. Work/feature cards with mask reveal plus hover second image.
4. Testimonials (deck or clean cards) plus chat/accordion FAQ.
5. Giant footer name with mask/stretch reveal.

Plus Lenis and line-mask headline reveals throughout. That reads as his
style without WebGL, loaders, or page transitions.

---

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party @ayzz.thedesigner post/reel analysis (labelled OBS/LIVE/INF/REC/SELF in source).
