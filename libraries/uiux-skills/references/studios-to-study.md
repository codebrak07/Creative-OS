# Design Studios Analysis — Creative OS Knowledge Base (Draft)

Prepared for Aalekh Maheshwari, 2026-12-25. A warm, practical study map: what each studio is known for, which patterns are worth learning from ethically, and what Creative OS can adopt as its own system. Patterns, principles and techniques only — never assets, copy, layouts or identities.

## How this was verified

- Official domains were identified from official-site search results and cross-checked against directories/profiles where useful.
- Reachability: `curl -I -L` HEAD checks on 2026-12-25. All 19 official sites returned HTTP 200 (details per studio).
- Award/client claims below are only those seen in official pages or clearly attributed public sources in search results. Where Awwwards presence could not be verified in this pass, it is marked **Unverified in this pass** — that means "not confirmed here", not "absent".
- Counts change over time; treat every count as a dated snapshot, not a permanent ranking.

## Corrections / clarifications to the original list

1. **Koto:** official site is now **koto.com**; `koto.studio` redirects to `koto.com` (verified by HEAD check). Use koto.com.
2. **Hello Monday:** now operates as **Hello Monday / DEPT®** after joining DEPT® in 2022; later DEPT® material also refers to a LABS evolution. Study it as a studio inside a larger group, not a fully independent boutique today.
3. **Work & Co:** part of **Accenture Song** since the 2024 acquisition announcement. Still study-worthy for product delivery, with that ownership context.
4. **Metalab:** spelling is often **MetaLab / Metalab**; headquarters are described as Victoria, British Columbia (with Vancouver also listed in some profiles) and a distributed global team. Do not pin it to Vancouver alone.
5. **Cuberto:** main office listed by the studio as Alexandria, Virginia, with a second office in Prague — not a single-city studio.
6. **ustwo:** distinguish **ustwo** (digital product studio, ustwo.com) from **ustwo games** (Monument Valley, ustwogames.co.uk). Related roots, different current focus.
7. **Clay Global:** the design agency at clay.global, not the data-enrichment software company also called Clay.

---

# 1) Motion / Award Studios

## Locomotive — Montreal, Canada
- **Official:** https://locomotive.ca — reachable, HTTP 200, redirects to `/en`.
- **Known for:** Digital-first brand websites and e-commerce with design and development in one house; founded 2008 per studio/LinkedIn material.
- **Awwwards (verified):** Studio/Awwwards material reports seven consecutive Agency of the Year titles (2018–2024); Awwwards profile snapshot showed 140 works, 1 Site of the Year, 4 Sites of the Month, 92 Sites of the Day, 133 Honorable Mentions. Treat as dated snapshot.
- **Notable public signals:** Team behind the open-source **Locomotive Scroll** library; case studies such as Scout Motors and K72 are highlighted by the studio itself.
- **Signature:** Editorial typography + smooth scroll choreography + brand systems that survive real content; motion feels like pacing, not decoration.
- **Techniques to steal ethically:** Scroll as narrative pacing; reveal timing tied to reading order; big type with disciplined grids; in-house design-dev feedback loop; open-source one useful primitive to build reputation.
- **Creative OS should adopt:** A `scroll-choreography` pattern set (enter, pin, parallax limits, reduced-motion fallback), performance budgets per effect, and a rule: every animation must name its communicative job.

## Immersive Garden — Paris, France
- **Official:** https://immersive-g.com — reachable, HTTP 200.
- **Known for:** Cinematic, luxury-leaning immersive web experiences, e-shops and corporate sites; Paris address listed on its own site.
- **Awwwards (verified, partial):** Public sources report Awwwards Studio/Agency of the Year recognition in earlier years and 2025 Agency of the Year positioning in studio social material; exact current Awwwards counts were **not verified in this pass**, so do not quote a count.
- **Notable public signals:** Directory/showcase sources name clients including Louis Vuitton, Cartier and Dior. Verify a specific case on the official projects page before citing it to a client.
- **Signature:** Atmosphere first — filmic pacing, restrained luxury typography, 3D/product reveals that never rush the object.
- **Techniques to steal ethically:** Slow reveal dramaturgy; one hero material/light idea per page; generous negative space; transitions that preserve spatial continuity.
- **Creative OS should adopt:** A `luxury-pacing` preset: longer easings, fewer simultaneous motions, strict type scale, and a "one spectacle per viewport" rule.

## Active Theory — Los Angeles, USA
- **Official:** https://activetheory.net — reachable, HTTP 200.
- **Known for:** Real-time 3D/WebGL brand worlds, interactive installations, VR/AR and experimental web; founded 2012, Los Angeles base with wider distributed hours reported.
- **Awwwards (partially verified):** Secondary sources report Site of the Month / Developer Award recognition for its own site versions; exact current profile counts were **not verified in this pass**.
- **Notable public signals:** Communication Arts and directories describe work such as Google I/O interactive games and a Pottermore/Hogwarts 3D tour; directories also name Google, Spotify and Hennessy among clients.
- **Signature:** The website as a playable world — custom tooling, shaders, spatial audio thinking, lab experiments feeding client work.
- **Techniques to steal ethically:** Prototype the interaction before polishing UI; build tiny internal tools; separate "lab" experiments from production patterns; design for frame rate from day one.
- **Creative OS should adopt:** A `webgl-hero` pattern with fallbacks (poster, reduced motion, low-power mode), shader/material tokens, and a lab-to-library pipeline: experiment → benchmark → component.

## Cuberto — Alexandria, Virginia, USA + Prague
- **Official:** https://cuberto.com — reachable, HTTP 200.
- **Known for:** Memorable marketing sites, mobile apps and brand/product design with strong motion; founded 2010 by brothers Roman and Dmitri per studio material.
- **Awwwards (verified):** Awwwards profile snapshot showed 38 works, 10 Sites of the Day, 34 Honorable Mentions; studio material claims Agency of the Year recognition — quote the profile snapshot, and verify the year before quoting that title.
- **Notable public signals:** Showcase sources name clients including Mapbox, Cisco and IKEA; studio testimonials reference work such as zelt.app rebranding.
- **Signature:** Playful, tactile micro-interactions; cursor/hover behaviours; bold type and colour used with product clarity.
- **Techniques to steal ethically:** Magnetic/hover feedback with restraint; page transitions that keep orientation; app-like motion on marketing pages; teaching content (blog/tutorials) as authority building.
- **Creative OS should adopt:** A `micro-interaction` kit: hover, press, drag, cursor states — each with touch and keyboard equivalents, never hover-only meaning.

## Resn — Wellington, New Zealand + Amsterdam
- **Official:** https://resn.co.nz — reachable, HTTP 200.
- **Known for:** Highly interactive, playful digital experiences, games, installations and activations; founded 2004; twin studios in Wellington and Amsterdam per its careers page.
- **Awwwards (verified, partial):** Awwwards search results show Resn Site of the Month (June 2016) for its own site; other sources report Agency of the Year twice and FWA Hall of Fame — treat those two as **secondary-source claims to re-verify** before client-facing use.
- **Notable public signals:** One profile source names YouTube, Netflix, Spotify, Airbnb and Maserati; verify individual cases on resn.co.nz before citing.
- **Signature:** Joy and mischief with serious engineering — gooey physics, character, humour, "make the internet more awesome" energy in spirit.
- **Techniques to steal ethically:** Physics-based play with clear affordances; humour in empty/loading states; game loops (goal, feedback, reward) inside brand sites.
- **Creative OS should adopt:** A `playful-physics` pattern set with accessibility guardrails: play is optional, content is never locked behind a game.

## Hello Monday / DEPT® — New York, Copenhagen, Aarhus (+ Amsterdam listed)
- **Official:** https://www.hellomonday.com — reachable, HTTP 200.
- **Known for:** Joyful digital products, immersive experiences, platforms and branding; founded 2006 in Denmark; joined DEPT® in 2022.
- **Awwwards (verified via DEPT® announcement):** At joining in 2022, DEPT® reported 60 Awwwards among hundreds of accolades including FWA, Cannes Lions, Webby and D&AD recognition. Current count **not verified in this pass**.
- **Notable public signals:** DEPT®/studio material names Google, LEGO, Intel, YouTube, National Geographic and Meta; other listings also show Netflix, Strava and Bang & Olufsen.
- **Signature:** Warmth and craft — handcrafted feel, storytelling, prototypes that help large tech teams imagine futures.
- **Techniques to steal ethically:** Prototype-as-storytelling for stakeholders; emotional journey mapping; friendly motion language; brand + product + platform in one narrative.
- **Creative OS should adopt:** A `prototype-story` template: one screen, one feeling, one decision it unlocks — useful for client pitches and internal critique.

## basement.studio — Mar del Plata, Argentina (clients worldwide, many US tech)
- **Official:** https://basement.studio — reachable, HTTP 200.
- **Known for:** High-performance marketing sites, branding and 3D interactive experiences for technology companies; founded 2020 per its own FAQ/machine-readable pages.
- **Awwwards (verified):** Studio pages list multiple Sites of the Day and Developer Awards (including its own 2025 site and Next.js Conf work); secondary summaries report around 11–12 Sites of the Day — quote "multiple" unless re-checking the live profile.
- **Notable public signals:** Studio FAQ names Vercel, Next.js, X, Cursor, ElevenLabs, Harvey AI, Scale AI and MrBeast among partners/clients; studio says its team is behind the Geist typeface with Vercel.
- **Signature:** Developer-brand fluency — dark, precise, fast, 3D where it earns its place; design and engineering as one team.
- **Techniques to steal ethically:** Ship the marketing site like a product (performance, analytics, iteration); typeface/identity as a system; R&D lab feeding client patterns; machine-readable site info (llms/FAQ) for AI discovery.
- **Creative OS should adopt:** This is a close model for Creative OS itself: tokens + type + motion + docs + examples, with public benchmarks and a lab. Add `llms.txt`-style documentation and honest performance scores.

## Lusion — Bristol, United Kingdom
- **Official:** https://lusion.co — reachable, HTTP 200. Lab: labs.lusion.co (mentioned in sources; not HEAD-checked separately).
- **Known for:** Boutique real-time 3D/WebGL creative production; founded by Edan Kwan (2017 in multiple sources).
- **Awwwards (verified):** Studio about page lists 1 Site of the Year, 1 Developer Site of the Year, 1 Site of the Month, 10 Sites of the Day, 16 Honorable Mentions (snapshot; other sources show higher later counts). Lusion v3 is widely reported as Awwwards Site of the Year 2023.
- **Notable public signals:** Sources/projects list Porsche, Google, Coca-Cola, Sony, NVIDIA, Meta and Max Mara among clients/projects; verify a named case on lusion.co/projects before citing.
- **Signature:** Material believability — glossy/physical 3D, custom GLSL, post-processing, editorial-clean type over heavy WebGL.
- **Techniques to steal ethically:** Bake expensive simulations offline (Houdini → data textures) and interpolate on GPU; keep typographic layer strict so 3D reads as craft; cursor trails/velocity fields with performance caps.
- **Creative OS should adopt:** A `material-system` for WebGL: roughness/metalness/light presets, post-processing budget, and a rule that type stays grid-aligned even when the scene is wild.

---

# 2) Product UI / SaaS Studios

## Clay Global (Clay) — San Francisco, USA, remote-first
- **Official:** https://clay.global — reachable, HTTP 200.
- **Known for:** UX, branding and web design for tech/SaaS; began in San Francisco focusing on mobile apps and enterprise/SaaS software, expanded into full-service brand and marketing sites (per its FAQ).
- **Awwwards:** **Unverified in this pass.** Do not claim Awwwards counts for Clay without a fresh profile check.
- **Notable public signals:** Third-party agency guides name Slack, Stripe, Snapchat, Uber, Grayscale and Discover; verify on clay.global work pages before client-facing citation.
- **Signature:** Brand and product designed by the same team, so app and marketing site feel like one company; behavioural-science framing.
- **Techniques to steal ethically:** One identity system across product + marketing; research → strategy → UI → motion in one arc; senior-team positioning and clear engagement models.
- **Creative OS should adopt:** A `brand-to-product` token bridge: same colour/type/motion tokens power landing page and app UI, documented as one system.

## Ramotion — San Francisco / Los Angeles / New York, USA (distributed)
- **Official:** https://www.ramotion.com — reachable, HTTP 200.
- **Known for:** Startup/SaaS UI/UX, branding and design systems; studio material says established 2009, 70+ distributed members, 350+ product launches (studio-reported figures).
- **Awwwards:** **Unverified in this pass.**
- **Notable public signals:** Studio pages emphasise venture-backed startups, conversion/retention/onboarding outcomes and design-system work; named-client verification should come from its case-study pages.
- **Signature:** Business-outcome framing — every design decision tied to onboarding, conversion or retention; structured, milestone-driven process.
- **Techniques to steal ethically:** KPI-linked case studies; bounded engagement packages; WCAG AA contrast testing and visual-regression checks as selling points.
- **Creative OS should adopt:** Component docs that state the metric each pattern serves (activation, retention, trust) plus accessibility checks baked into the library, not bolted on.

## Metalab — Victoria, British Columbia, Canada + global distributed team
- **Official:** https://metalab.com — reachable, HTTP 200 (redirects to www.metalab.com).
- **Known for:** Interface/product design and engineering for startups and large companies; founded 2006; studio describes 150+ global employees in recent material.
- **Awwwards:** **Unverified in this pass.**
- **Notable public signals:** Multiple sources credit Metalab with Slack's early interface and name Google and Nike among clients; verify specifics on metalab.com/work before citing.
- **Signature:** "Interface is the product" — category-defining polish, strong typography, restrained colour with one owned accent (its rebrand material discusses owning a core purple).
- **Techniques to steal ethically:** Own one colour/type pairing deeply; prototype beloved-product moments; research + product + engineering under one roof; rebrand as a system, not a logo swap.
- **Creative OS should adopt:** A signature-token strategy: one memorable accent, one display face, one motion curve — recognisable across every Creative OS example.

## Work & Co — New York / Brooklyn, USA + Europe and Latin America (part of Accenture Song)
- **Official:** https://www.work.co — reachable, HTTP 200.
- **Known for:** Large-scale digital products and platforms where design and engineering ship together; founded 2013; part of Accenture Song.
- **Awwwards:** **Unverified in this pass.** Its public accolades in sources lean Cannes Lions, Fast Company, Time, Digiday etc. rather than Awwwards counts.
- **Notable public signals:** Official site names client partners including IKEA, Apple, PGA TOUR, Gatorade, Google, Mercedes, Givenchy and the MTA.
- **Signature:** Partner-led, hands-on teams; form follows how it works; enterprise scale without losing product feel.
- **Techniques to steal ethically:** Cross-functional pods (product, design, engineering from day one); design systems for high-traffic surfaces; measuring success in shipped behaviour, not decks.
- **Creative OS should adopt:** A `delivery-pod` playbook and enterprise-ready patterns: permissions, empty states, error recovery, localisation and scale-tested components.

## ustwo — London, United Kingdom + other studios
- **Official:** https://ustwo.com — reachable, HTTP 200.
- **Known for:** Digital product design with clean, elegant interfaces; founded 2004; also famous through ustwo games' Monument Valley series (2014 onward, Apple Design Award and BAFTA recognition reported on ustwo material).
- **Awwwards:** **Unverified in this pass** for the product studio.
- **Notable public signals:** Monument Valley / Monument Valley 2 / Monument Valley 3 and Alba: A Wildlife Adventure via ustwo games; product-studio clients should be verified on ustwo.com/work.
- **Signature:** Calm, poetic product craft; behaviour-change thinking; short, complete, beautiful experiences over endless engagement.
- **Techniques to steal ethically:** Design for completion and satisfaction, not addiction; impossible-geometry-style spatial metaphors for onboarding; restraint as a feature.
- **Creative OS should adopt:** A `calm-product` pattern set: gentle defaults, finite flows, respectful notifications, and delight that does not demand attention.

## Fantasy — New York, USA (also San Francisco in sources)
- **Official:** https://fantasy.co — reachable, HTTP 200.
- **Known for:** Flagship digital products, brand experiences and now AI-native/intelligent systems; since 1999 per studio material; independent agency positioning.
- **Awwwards:** **Unverified in this pass.** Sources mention Awwwards Conference speaking, which is not the same as an award count.
- **Notable public signals:** Studio material names work such as Priceline's Penny AI assistant, the Royal Caribbean app, BNY's AI design system and Art Basel with Microsoft Copilot; verify each on fantasy.co/work.
- **Signature:** Senior teams for complex, high-stakes products; brand and product as one system; motion identity for AI assistants.
- **Techniques to steal ethically:** Give AI features a visual/motion identity, not just a chat box; design systems that let client teams ship without you; governance docs as part of delivery.
- **Creative OS should adopt:** An `ai-interface` pattern set: assistant identity, streaming states, uncertainty/confidence UI, and human override — increasingly essential for a modern library.

## Tubik Studio — Dnipro, Ukraine (born in Ukraine per studio)
- **Official:** https://tubikstudio.com — reachable, HTTP 200.
- **Known for:** UI/UX, branding, illustration, icons and motion for web/mobile; since 2013 per studio; small specialist teams per task.
- **Awwwards (partially verified):** Studio homepage reports two nominations (Agency of the Year, E-commerce of the Year) and describes UX/interaction work for an annual Awwwards website; exact profile counts **not verified in this pass**.
- **Notable public signals:** Studio material references Huawei EMUI 10 app icons and OS graphics among client work descriptions; verify named clients on its work pages.
- **Signature:** Full visual layer in-house — icons, illustration, motion and UI as one crafted surface; strong educational content.
- **Techniques to steal ethically:** Icon/illustration systems as first-class library assets; opinionated design writing to build authority; Webflow/no-code delivery where it fits the client.
- **Creative OS should adopt:** Ship an icon + illustration + empty-state pack with the components; a library feels complete when the small graphics are systematic too.

## Fireart Studio — Warsaw, Poland
- **Official:** https://fireart.studio — reachable, HTTP 200.
- **Known for:** Full-cycle product design and development (UX/UI, branding, web/mobile/SaaS); since 2013; studio reports 60+ people and 700+ projects (studio-reported).
- **Awwwards:** **Unverified in this pass.** Studio material highlights Dribbble/Clutch recognition and a Motion Design Award mention; do not convert that into Awwwards claims.
- **Notable public signals:** A studio blog post names Google, Rolls-Royce, Bolt and Atlassian among key clients; verify on case-study pages before citing.
- **Signature:** Design + engineering + team augmentation; clear service packaging for startups and enterprises.
- **Techniques to steal ethically:** Productised services with clear scopes; design-system offers; support/maintenance as a designed service, not an afterthought.
- **Creative OS should adopt:** Package Creative OS adoption like a service: audit → tokens → components → motion → docs → support, with clear deliverables at each step.

---

# 3) Branding / Typography Studios

## Pentagram — London, New York, Berlin, Austin
- **Official:** https://www.pentagram.com — reachable, HTTP 200.
- **Known for:** Multidisciplinary independent design studio owned/run by practising partners (23 partners on its about page in this pass); identity, typography, publications, exhibitions, signage, products and digital.
- **Awwwards (verified, narrow):** Awwwards results show Pentagram's own site as Site of the Day on 2017-08-02 (via AREA 17's profile listing). Broader counts **not verified in this pass** — Pentagram's authority is primarily identity/typography, not Awwwards volume.
- **Notable public signals:** Sources name identities for Citibank, Saks Fifth Avenue, United Airlines, Oppo and others; AREA 17 built/replatformed pentagram.com on its open-source Twill CMS.
- **Signature:** No single house style — each partner brings a distinct approach, from a simple symbol to a full typographic system; idea first, system second, decoration last.
- **Techniques to steal ethically:** One strong idea expressed as a flexible system; typography as the identity; partner-level authorship and critique; archive/search as a design surface.
- **Creative OS should adopt:** A `type-first identity` module: display/body/mono roles, editorial grids, and case-study templates that let different projects look distinct inside one system.

## Koto — London, New York, Los Angeles, Berlin, Sydney
- **Official:** https://koto.com — reachable, HTTP 200 (`koto.studio` redirects here).
- **Known for:** Brand and digital design for tech/culture companies; founded in London (2014/2015 in sources — incorporation vs launch dating differs, so avoid a single hard year without checking); five studios run as one.
- **Awwwards (partially verified):** Awwwards nominee results show Koto Honorable Mention in March 2026 listings; broader counts **not verified in this pass**.
- **Notable public signals:** Recent-work reporting names Instagram wordmark work, Amazon sub-brand system work, Tripadvisor, Microsoft Copilot+ PCs and Fitbit Ace LTE for Google; older sources name Airbnb and Uber/Uber Eats. Verify on koto.com/work.
- **Signature:** Optimistic, characterful brand systems — motion, sonic identity, illustration and custom type that make complex platforms feel friendly.
- **Techniques to steal ethically:** Brand architecture for many sub-brands; motion + sound as identity layers; designing rebrands to be judged in seconds (clear before/after story).
- **Creative OS should adopt:** A `brand-architecture` pattern: parent brand, sub-brands, product names, motion/sound tokens — so Creative OS can scale beyond one website style.

## AREA 17 — Paris, France + New York, USA
- **Official:** https://area17.com — reachable, HTTP 200.
- **Known for:** Brand, experience and technology as one coherent system; founded 2003; studios in Paris and New York.
- **Awwwards (verified):** Awwwards profile snapshot showed 55 works, 7 Sites of the Day, 44 Honorable Mentions.
- **Notable public signals:** Official case material includes Pentagram's website/CMS, OXMAN brand/website, and client stories across culture, education and climate/mobility; its open-source Twill CMS is a notable product signal.
- **Signature:** Editorial, architectural digital design — content systems, museums/institutions, calm grids with precise typography.
- **Techniques to steal ethically:** CMS/content modelling as design work; open-source a tool (Twill) to prove engineering taste; long-term client partnerships (Pentagram since 2017 per AREA 17).
- **Creative OS should adopt:** Treat documentation/CMS as a designed product: content models, editorial components, search/archive patterns and accessible long-form reading.

---

# Study Order — Top 5 First for Aalekh

Chosen for the blend you care about: award-level websites, growing Creative OS as a library, and winning/serving client work.

1. **basement.studio** — Closest living model for Creative OS: design + engineering, developer-brand clients, typeface/system thinking, lab + machine-readable docs, fast marketing sites that still win awards. Study how a small studio becomes the default choice for tech brands.
2. **Locomotive** — The benchmark for repeatable award-level brand websites: scroll choreography, editorial type, in-house dev, and open-sourcing Locomotive Scroll. Study pacing and how quality stays consistent across many projects, not just one hero.
3. **Lusion** — The WebGL/material ceiling: baked simulations, custom shaders, strict type over wild 3D. Study one technique deeply (offline bake → GPU interpolation) rather than trying to copy whole scenes.
4. **Metalab** — The product-interface standard: category-defining SaaS/consumer UI, one owned accent/type system, brand-to-product coherence. Study how polish becomes a business moat clients pay for.
5. **Pentagram** — The identity/typography foundation under everything: idea-first systems, type as identity, partner authorship. Study how different projects stay distinct inside one disciplined system — exactly what Creative OS needs as it grows.

**Then, in order:** Immersive Garden (luxury pacing), Cuberto (micro-interactions + teaching), Clay (brand-to-product for SaaS), Koto (brand architecture/motion identity), AREA 17 (editorial/CMS systems), Active Theory (playable worlds), Hello Monday/DEPT® (prototype storytelling), Fantasy (AI interfaces), Work & Co (enterprise delivery), ustwo (calm products), Resn (playful physics), Ramotion (KPI-linked SaaS), Tubik (icon/illustration systems), Fireart (productised services).

## Cross-studio lessons for Creative OS

- **Motion with a job:** Locomotive, Immersive Garden and Cuberto all tie animation to reading order, feeling or feedback — never motion for its own sake.
- **One spectacle, strict type:** Lusion and Active Theory keep typography disciplined while 3D goes wild; that contrast is the craft.
- **Systems beat pages:** Metalab, Clay, Koto, Pentagram and AREA 17 win by giving clients a system (tokens, type, architecture, CMS) that keeps working after launch.
- **Open-source one primitive:** Locomotive Scroll, Twill, Geist-adjacent work — a useful public tool builds more trust than any claim.
- **Docs are marketing:** basement.studio and Tubik show that clear docs, FAQs and teaching content quietly win clients and contributors.
- **Accessibility and performance are features:** Ramotion's WCAG/regression framing and basement's speed focus are sellable, not chores.
- **Verify before claiming:** Several studios' award/client counts could not be confirmed in this pass. Creative OS should model the honest habit: dated snapshots, sourced claims, no invented numbers.

## Unverified items to re-check before client-facing use

- Exact current Awwwards profile counts for: Immersive Garden, Active Theory, Resn (Agency of the Year twice / FWA Hall of Fame), Hello Monday (current total), Clay, Ramotion, Metalab, Work & Co, ustwo, Fantasy, Tubik, Fireart, Pentagram (beyond the 2017 SOTD), Koto (beyond the 2026 Honorable Mention listing).
- Cuberto "Agency of the Year" year/title wording on its own site.
- Individual named clients for Immersive Garden, Resn, Clay, Metalab, Tubik and Fireart where only directories/blogs named them here — confirm on official work pages.
- Koto founding year (2014 incorporation vs 2015 launch in sources) and current ownership/studio count after reported 2025–2026 changes.
- Hello Monday's current branding inside DEPT® (Hello Monday / DEPT® vs LABS) before naming it in public material.

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — curated studio study list; not a measured Creative OS benchmark.
