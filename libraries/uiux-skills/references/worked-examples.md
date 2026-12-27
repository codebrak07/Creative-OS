# Worked Examples — Ten Complete Award-Level Directions

Ten fully worked directions across ten topics, so the method in `SKILL.md` can be seen applied end to end rather than described abstractly. Each example gives: brand concept name, one-line concept device, palette with hex values, typography pairing, hero copy, section order, motion plan with named recipes from `motion-recipes.md`, texture/depth/3D approach, proof, CTA and conversion logic, mobile adaptation, and the contrast with the generic version of the same site.

**Labelling rule, applies to this whole file:** every brand name, palette, headline, price signal, stat-shaped phrase and testimonial-shaped slot below is an **invented example** created to teach the method. None of these are real brands, real claims, real customers or real results. When building for a real client, keep the structure and device logic, replace every word and number with true material, and label anything not yet supplied as a concept placeholder in the delivered page (see `qa-rubric.md`, automatic fails). Proof sections below describe what proof to collect and where it sits — they deliberately do not invent the proof itself.

How to use an example: steal the device logic and section order, never the surface. If the client's topic matches an example, still change the name, palette, type pairing and device execution so the result belongs to that brand alone. Cross-check the finished build against the topic playbook in `topic-playbooks.md` and score it with `qa-rubric.md`.

---

## 1. Coffee / CPG store — "EMBER & OAT" (invented example)

- **Topic playbook:** 4. E-commerce and product brand.
- **Brand concept name:** EMBER & OAT — small-batch coffee subscription (invented name, invented business).
- **One-line concept device:** The roast curve is the brand line — one rising temperature curve draws through hero, bags, brew guide and footer, ending in the checkout button.
- **Palette (invented example):** Base roasted-cream `#F4E9D8`; ink espresso `#241610`; accent ember orange `#E4571E`; support oat tan `#C8A87C`. Variant fields per roast: light `#E8B04B`, medium `#B4551F`, dark `#3A2317` — contrast rechecked in each state, cream text only on dark, ink text on light/medium.
- **Typography pairing:** Display — a warm, tight grotesque (e.g. "Fraunces" soft-serif alternative if the brand leans artisan; pick one, not both) at 10–14vw for roast words; body — neutral grotesque; mono micro-labels for altitude, process, roast date. Tabular numbers for prices and weights.
- **Hero copy (invented example):** Headline: "Coffee roasted Tuesday. At your door Friday." Sub: "Small-batch beans with the roast date printed on the bag — never warehoused, never stale. Pause or cancel any time." CTA: "Build my subscription" + quiet secondary "Shop single bags". Price signal beside CTA: "From ₹X / $X per bag" — replace with the client's real price; never ship the placeholder.
- **Section order:** Hero (bag cut-out over giant roast word, curve drawing under it) → claims marquee (roast date, grind options, pause anytime) → roast selector with variant colour fields → story/origin chapters → brew guide along the curve → subscription how-it-works (3 steps) → reviews with names → FAQ (shipping, freshness, pause/cancel) → final CTA → giant footer with curve completing into the wordmark.
- **Motion plan:** Headline line-mask reveal (hero); Stroke and line draw (roast curve, scrubbed through sections); Product variant change (0.7s colour-field transition, bag crossfade); Marquee and ribbon (claims); Image mask and clip reveal (origin photos); Magnetic button (primary CTA, desktop only); Section reveal (quiet, below fold). Eases: power3/expo; one soft back.out on the bag settle only.
- **Texture / depth / 3D:** Matte paper grain at low opacity, steam wisp over the cup shot, bean close-ups as section backgrounds. Fake 3D: bag cut-out with anchored shadow, floating beans at three depths with layered parallax, pre-rendered bag angles crossfaded on variant change. No WebGL — a configurator adds nothing when the choice is roast and grind.
- **Proof to collect (do not invent):** named subscriber reviews with city and roast; real roast/shipping cadence; farm or importer names the client can document; rating only from a real review platform, linked.
- **CTA / conversion:** Sticky add-to-cart/subscribe bar on mobile with price and roast name; subscription savings stated as a real number or not at all; pause/cancel reassurance beside the CTA only if true.
- **Mobile adaptation:** Bag shrinks above the headline, curve becomes a vertical spine down the left edge; roast selector becomes swipeable chips with the colour field behind; sticky bottom CTA; reviews as a swipe deck with visible controls.
- **Award-level vs generic:** Generic version — purple-gradient hero, stock latte art, "Premium coffee for coffee lovers", hidden prices. Award version — the roast curve is ownable, the roast-date claim is specific and checkable, variant change recolours the world, and commerce (price, grind, pause) is inside the theatre, not after it.

---

## 2. Fintech SaaS — "LEDGERLINE" (invented example)

- **Topic playbook:** 8. Fintech and finance (with 1. SaaS structure).
- **Brand concept name:** LEDGERLINE — cash-flow forecasting for small firms (invented name, invented product).
- **One-line concept device:** One honest line — the cash-flow line draws itself across the whole page, dipping where the problem is, rising where the product intervenes.
- **Palette (invented example):** Base deep ink-navy `#0C1420`; paper reading sections `#F7F5EF`; ink `#101820`; accent signal green `#1DBF73` used for the line and primary CTA only; support slate `#5B6B7C`. No casino neon, no purple gradient. Green checked at 4.5:1 on both navy and paper; if it fails on paper, darken the paper-state green token separately.
- **Typography pairing:** Precise grotesque display, sentence-case outcome headlines; mono micro-labels for dates, balances and version tags; tabular numbers everywhere money appears. Nothing bounces with money — type and motion both stay calm.
- **Hero copy (invented example):** Headline: "Know if you can make payroll in six weeks." Sub: "Ledgerline turns your invoices and bills into a rolling 13-week cash forecast, updated nightly from your accounting tool." CTA: "Start free trial" + secondary "See a sample forecast". Reassurance line only if true: card requirement, trial length, security standard — each verified with the client.
- **Section order:** Hero (outcome + dashboard crop with the line drawing through it) → customer logos (real only) → problem chapter (line dips: late invoices, tax lump, payroll) → solution bento (forecast, alerts, scenarios) → how it works in 3 steps along the line → integrations → security/compliance note (only true claims) → pricing with fees transparent → testimonials with firm type and size → FAQ (data access, cancellation, accuracy limits) → final CTA → footer with legal.
- **Motion plan:** Headline line-mask reveal; Stroke and line draw (the cash-flow line, scrubbed); Counter and chart draw (forecast chart draws once, honestly, with labelled axes); Section reveal (calm power2); Chat FAQ and accordion (keyboard-complete); Marquee and ribbon (integrations, slow, pausable). No elastic, no magnetic gimmicks on the signup button.
- **Texture / depth / 3D:** Fine grid on dark sections, hairline borders, subtle glass only on floating alert cards over the dashboard. Fake 3D: dashboard tilted 6–8 degrees maximum (readability first), alert cards at two depths. No WebGL; the product UI is the visual.
- **Proof to collect (do not invent):** named firms with size/sector and the decision the forecast changed; real integration list; real security certifications; pricing and eligibility exactly as charged. Never invent returns, savings percentages or user counts.
- **CTA / conversion:** Dual CTA (trial + sample) because cautious buyers want to see before signing up; fees visible before account creation; sample forecast needs no email gate, or the gate is stated plainly.
- **Mobile adaptation:** Dashboard crop becomes a single forecast card, line still draws; bento stacks with the alert card first; pricing table becomes stacked tiers with the recommended tier labelled in text, not colour alone; sticky trial CTA after the pricing section only, so it never covers fees.
- **Award-level vs generic:** Generic version — "AI-powered financial platform to supercharge growth", glass cards, invented logos, pricing behind a call. Award version — one money moment (payroll in six weeks), the line as a threaded device, fees and limits stated plainly; trust is the spectacle.

---

## 3. Photographer portfolio — "MARA VOSS" (invented example)

- **Topic playbook:** 3. Portfolio and personal brand.
- **Brand concept name:** MARA VOSS — documentary wedding and editorial photographer (invented name, invented person).
- **One-line concept device:** The contact sheet — the site is one film contact sheet come alive, frames numbered in mono, the selected frame always enlarged.
- **Palette (invented example):** Base warm black `#141210`; paper `#EFE9DF` for about/pricing sections; ink `#1A1713`; accent darkroom red `#C93A2E` used only for frame numbers, the selected-frame marker and the enquiry CTA. The photographs bring all other colour.
- **Typography pairing:** Name at 14–18vw in a condensed grotesque, tight leading; editorial serif italic for pull quotes and captions; mono for frame numbers, dates and locations. Role as micro-label under the name.
- **Hero copy (invented example):** Headline is the name itself: "MARA VOSS". Micro-label: "Documentary photographer — weddings & editorial". Sub-line: "Unposed days, printed honestly. Now booking [real season/places the client supplies]." CTA: "Check your date" + quiet "See selected work".
- **Section order:** Hero (giant name, portrait cut-out layered between type lines, one hero frame marked selected) → selected work as contact-sheet grid with hover/tap enlargement → three full stories with context (place, brief, outcome) → about with proof → services and starting prices → testimonials with names and venues → FAQ (travel, delivery time, backup gear) → enquiry CTA with date checker → footer repeating the name and frame number 36/36.
- **Motion plan:** Headline line-mask reveal (name); Image mask and clip reveal (frames develop in, slight exposure settle); Layered parallax (portrait over type); Custom cursor that teaches (desktop only: cursor becomes "VIEW" over frames, native pointer retained); Testimonial deck (keyboard and button controls); Giant footer stretch (name settles, restrained). Intro under 2 seconds total.
- **Texture / depth / 3D:** Film grain at low opacity over dark sections, sprocket-hole edge detail on the contact sheet, matte paper on light sections. Depth from layered frames and portrait-over-type; no 3D — the work is flat and proud of it.
- **Proof to collect (do not invent):** real weddings/publications with permission; named testimonials with venue and date; real starting prices and travel area; awards only if actually won, named precisely.
- **CTA / conversion:** One enquiry route, repeated in nav, after selected work and in footer; date-check form asks date, place, guest count — three fields, forgiving validation, response-time promise only if kept.
- **Mobile adaptation:** Name stacks in two lines, portrait below; contact sheet becomes two-column grid, tap to enlarge in a lightbox with swipe and close button; hover previews removed; enquiry CTA sticky after the work section.
- **Award-level vs generic:** Generic version — template gallery, "Capturing your special moments", no prices, contact buried. Award version — the contact-sheet device is ownable and threaded (frame numbers to 36/36), stories carry context, starting prices respect the visitor's time.

---

## 4. Restaurant — "NONNA'S TABLE" / "TAVOLO" (invented example)

- **Topic playbook:** 6. Restaurant, cafe and hospitality.
- **Brand concept name:** TAVOLO — neighbourhood Italian restaurant, one room, one long table (invented name, invented restaurant).
- **One-line concept device:** The long table — a single table line runs the length of the page; every section is a place setting along it.
- **Palette (invented example):** Base warm cream `#F6EEDD`; ink charcoal-green `#1E2B22`; accent tomato `#D64524`; support olive `#7A8450`. Tomato reserved for reserve CTA, prices' markers and the table line's place settings; contrast of tomato on cream checked for large text/UI, body copy stays ink.
- **Typography pairing:** Characterful display serif for dish names and headlines; grotesque body; mono micro-labels for course numbers, hours and prices aligned in columns. Hours and location set large enough to read at arm's length.
- **Hero copy (invented example):** Headline: "One long table. Dinner like family." Sub: "Handmade pasta, a short menu that changes with the market, and seats for [real capacity] a night in [real neighbourhood]." CTA: "Reserve a table" + secondary "See tonight's menu". Hours and address in the hero footer strip, not buried.
- **Section order:** Hero (signature plate cut-out over giant dish word, table line entering) → tonight's menu highlights with prices → story (the room, the cook, the market) → full menu as editorial HTML list (never PDF-only) → gallery of room and plates → private hire at the long table → reviews with names → location, hours, directions → reservation CTA → footer with phone as a tap link.
- **Motion plan:** Headline line-mask reveal; Stroke and line draw (table line with place settings appearing per section); Image mask and clip reveal (plates); Marquee and ribbon (opening hours and market specials, readable speed); Section reveal (gentle); hover image on menu rows (desktop enhancement, dish name and price always visible). Eases power3, no bounce — appetite, not slapstick.
- **Texture / depth / 3D:** Linen and paper-menu texture, steam over the hero plate, hand-drawn marks in margins. Fake 3D: plate cut-out with soft anchored shadow over the dish word, ingredients floating at two depths. No WebGL; photography warm and close, food never grey.
- **Proof to collect (do not invent):** real reviews with names and platform links; real menu with current prices; chef background the client can document; press mentions only if real and linked.
- **CTA / conversion:** Reserve button in nav, hero, after menu and sticky on mobile; phone number tappable; reservation flow confirms instantly with date/time/party size echoed back; walk-in policy stated plainly.
- **Mobile adaptation:** Plate above headline, table line becomes a left spine; menu prices stay right-aligned and readable; sticky bottom bar with Reserve + Call + Directions; gallery swipeable with captions.
- **Award-level vs generic:** Generic version — dark moody stock interior, PDF menu, "An unforgettable culinary journey", hours in the footer. Award version — the long table is a threaded device, tonight's menu with prices is the hero's neighbour, and reserving takes one tap from anywhere.

---

## 5. Fashion luxury — "MAISON ARDOISE" (invented example)

- **Topic playbook:** 5. Fashion and luxury.
- **Brand concept name:** MAISON ARDOISE — slate-toned tailoring house, two collections a year (invented name, invented house).
- **One-line concept device:** The slate seam — one hairline seam stitch runs through campaign, collection and atelier sections; negative space does the rest.
- **Palette (invented example):** Base off-white `#F2EFE9`; ink near-black `#111114`; slate support `#4A4F57`; accent muted bronze `#A98A5B` as a hairline only, never a gold-gradient field. Radius 0–4px throughout; sharp corners are part of the identity.
- **Typography pairing:** Editorial serif, large and light, for collection words; refined grotesque body at small sizes with generous line-height; letter-spaced uppercase micro-labels. Type overlaps imagery sparingly and never at the cost of legibility.
- **Hero copy (invented example):** Headline: one word — "ARDOISE" — over the campaign image, with micro-label "Autumn collection — [real season/year]". Sub (small, below): "Tailoring cut from slate-grey cloth, made in [real place]." CTA: "View the collection" as a quiet underlined link-button; prices visible once inside the collection, not hidden to seem premium.
- **Section order:** Campaign hero (one image, one word, seam line entering) → collection story in three editorial chapters → featured pieces with prices and sizes reachable → craft/atelier (hands, cloth, seam close-ups) → editorial journal → stockists or appointment booking → newsletter → minimal footer with seam ending in the monogram crop.
- **Motion plan:** Image mask and clip reveal (slow expo wipes, 0.9–1.4s); Layered parallax (very slow, image scale inside mask); Marquee and ribbon (collection name, glacial, pausable); Section reveal (fade-rise, minimal travel); hover second image on pieces. No bounce, no magnetic buttons, no custom cursor unless it teaches drag on a lookbook rail.
- **Texture / depth / 3D:** Matte paper, fabric close-ups, film grain at very low opacity, hairline borders. Depth from layered editorial crops only; 3D solely if a product film is rendered beautifully — otherwise not at all. Restraint is the flex.
- **Proof to collect (do not invent):** real stockists, real atelier details (place, makers, cloth sources the house can document), real press with links, appointment availability that is actually bookable. No invented heritage dates.
- **CTA / conversion:** Quiet but unambiguous: shop the collection, book an appointment, join the list. Size, price and buy reachable within two taps from any piece; checkout calm, no pop-up discount theatre.
- **Mobile adaptation:** Campaign image full-bleed with the word below it (never light type stranded on a bright photo); pieces in a single column with price and size always visible; appointment CTA sticky only on collection pages; motion reduced to reveals.
- **Award-level vs generic:** Generic version — gold gradients, bubbly rounded cards, stock "luxury" imagery, prices hidden. Award version — one seam, one word, oceans of negative space, prices present; confidence shown by what is left out.

---

## 6. Architecture studio — "STUDIO MERIDIAN" (invented example)

- **Topic playbook:** 7. Real estate, architecture and interiors.
- **Brand concept name:** STUDIO MERIDIAN — small architecture practice for houses and cultural buildings (invented name, invented studio).
- **One-line concept device:** The section line — every project is introduced by its architectural section drawing, which draws itself and then fills with the photograph.
- **Palette (invented example):** Base gallery white `#FAFAF7`; ink `#16181A`; support warm concrete `#B8B2A7`; accent meridian blue `#2743C7` used for section lines, project numbers and links only. Two-colour discipline: white/ink carry the page, blue is the drawing ink.
- **Typography pairing:** Grotesque display for project names at large sizes; mono micro-labels for project number, place, year, status and area — numbers as graphic proof; serif italic sparingly for the studio's one moral sentence per project.
- **Hero copy (invented example):** Headline: "Buildings drawn in section. Built in daylight." Sub: "A [real size] practice designing houses and small cultural buildings in [real region]." CTA: "See selected projects" + quiet "Start a conversation". Hero visual: section line drawing itself over the lead project photograph.
- **Section order:** Hero (section draw over photograph) → selected projects (gallery, each with place/type/status/year) → one deep project story (drawing → model → built) → studio principles, one sentence each → process from first sketch to keys → people with real roles → recognition (real only) → enquiry CTA with project-type guidance → footer with studio address and registration details where applicable.
- **Motion plan:** Stroke and line draw (section lines, the signature); Image mask and clip reveal (photograph fills the drawing); Layered parallax (facades, slow); Pinned and horizontal section (one project sequence only, with progress and skip); Section reveal (calm expo); Counter and chart draw only for true figures (years, built projects) with sources the studio can show.
- **Texture / depth / 3D:** Stone, timber, light and shadow in photography; minimal UI texture; sharp corners. Depth: plan/section layered over photo, before/after slider where a renovation story exists. 3D model or tour only when it helps a client decide; renders always labelled as renders.
- **Proof to collect (do not invent):** built projects with place, year and client type; real awards/press with links; team credentials; typical budget guidance the studio is willing to publish. Never present renders as photographs.
- **CTA / conversion:** Enquiry form asks project type, place, rough budget band and timeline — four fields that qualify kindly; response promise only if kept; brochure download, if offered, states what is inside before any email gate.
- **Mobile adaptation:** Section draw simplifies to a fade-fill; projects single-column with mono metadata under each image; horizontal sequence becomes vertical chapters; enquiry CTA sticky after the projects section.
- **Award-level vs generic:** Generic version — full-bleed stock render, "We create timeless spaces", no locations, no process, contact form only. Award version — the section line is the practice's own language threaded through everything, projects carry place/year/status, and the moral sentence gives a form-led category a voice.

---

## 7. AI startup — "PROMPTFERRY" / "FERRY" (invented example)

- **Topic playbook:** 1. SaaS and tech product (AI variant; restraint rules from 8. Fintech apply to claims).
- **Brand concept name:** FERRY — AI agent that carries support tickets to resolution inside the helpdesk (invented name, invented product).
- **One-line concept device:** The crossing — one ticket visibly ferries across the page from "asked" to "resolved", and every section is a stop on the route.
- **Palette (invented example):** Base near-black `#0E0F0C`; paper `#F5F2EA` for pricing/FAQ; ink `#141511`; one hot accent signal lime `#C6F24E` on near-black (checked for contrast; darkened token for paper sections); support warm grey `#8A877C`. One hot accent, no purple-blue gradient, no glass-everywhere.
- **Typography pairing:** Tight grotesque display, sentence-case outcome headline; mono micro-labels for ticket IDs, timestamps and status; product UI text at readable sizes in screenshots — never a tiny unreadable dashboard.
- **Hero copy (invented example):** Headline: "Support tickets, carried to done." Sub: "Ferry drafts, checks and sends resolutions inside [real helpdesk integrations], with a human approving anything sensitive." CTA: "Book a demo" + secondary "Watch a ticket cross (2 min)". Any automation percentage appears only with a real, sourced basis — otherwise the claim stays qualitative.
- **Section order:** Hero (ticket card begins its crossing over the headline) → logos (real only) → the crossing in 4 stops (triage, draft, approve, resolve) with UI crops per stop → guardrails chapter (what it never does alone) → integrations → pricing with per-resolution or seat logic stated plainly → customer story with named team and real before/after the client can document → FAQ (data handling, languages, failure behaviour) → final CTA → giant footer, ticket arriving at "resolved".
- **Motion plan:** Headline line-mask reveal; Pinned and horizontal section (the crossing, one rationed signature sequence, progress + skip); Stroke and line draw (route line between stops); Badge and pill pop (status pills: asked → drafted → approved → resolved, small back.out); Counter and chart draw only for true metrics; Chat FAQ and accordion. No WebGL world — the demo story is the spectacle.
- **Texture / depth / 3D:** Subtle dot grid on dark, soft glow behind the ticket card, grain at very low opacity. Fake 3D: ticket card layered over UI crops at three depths, slight tilt kept readable. The product UI is the character; a fake UI the product does not have is an automatic content fail.
- **Proof to collect (do not invent):** named customers with team size and ticket volume they approve for publication; real integration list; real data-handling/security facts; demo that shows the actual product, including a failure-and-handoff moment.
- **CTA / conversion:** Demo-first (AI buyers need to see behaviour), with a self-serve trial only if it truly exists; pricing logic visible before the call; security page linked from hero, not buried.
- **Mobile adaptation:** The crossing becomes vertical stops with the ticket card sticky at top shrinking to a status pill; UI crops become single readable cards; demo CTA sticky after the guardrails chapter; horizontal pin removed entirely.
- **Award-level vs generic:** Generic version — "Revolutionise support with cutting-edge AI", orb gradient, invented deflection stats. Award version — one ticket's journey as the threaded device, guardrails as a chapter (fear removal), pricing logic plain; niche credibility beats a WebGL world.

---

## 8. Fitness coach — "COACH REN" / "REN STRENGTH" (invented example)

- **Topic playbook:** 13. Sports and fitness (personal-coach variant of 3. Portfolio).
- **Brand concept name:** REN STRENGTH — one-to-one strength coaching for busy beginners (invented name, invented coach).
- **One-line concept device:** The bar path — one chalk line traces the path of a perfect lift through hero, programme weeks and booking.
- **Palette (invented example):** Base chalk white `#F7F5F0`; ink iron black `#17181A`; accent volt `#D8E021` used as field behind the coach cut-out and for CTA (ink text on volt, contrast checked); support steel grey `#6E7278`. Club-colour energy, but the page stays readable.
- **Typography pairing:** Condensed uppercase display for lift names and week numbers, slight italic skew only on the hero word; grotesque body; tabular mono for loads, sets and schedule times.
- **Hero copy (invented example):** Headline: "Strong in 12 weeks. Two sessions a week." Sub: "One-to-one coaching for beginners who have tried apps and quit — in person in [real area] or live online." CTA: "Book a free assessment" + secondary "See the 12 weeks". Price signal in hero or immediately below: real per-month or per-block price, no "DM for prices".
- **Section order:** Hero (coach cut-out over giant word, chalk bar-path line) → who it is for / not for → the 12 weeks as a rising line with week chapters → how coaching works (assessment, sessions, check-ins) → client results with names, starting point and timeframe (real, consented) → pricing blocks → timetable/availability → FAQ (injuries, equipment, missed sessions) → booking CTA → footer.
- **Motion plan:** Headline line-mask reveal; Stroke and line draw (bar path, scrubbed through the 12 weeks); Counter and chart draw only for true, consented results; Marquee and ribbon (lift names, fast but pausable); Badge and pill pop (week markers); Section reveal (quick power3). Overshoot allowed in small doses — fan energy — but booking flow itself stays calm.
- **Texture / depth / 3D:** Chalk dust, gym floor, knurling close-ups; photography frozen at peak effort, real clients only with consent (no stock gym photos pretending to be clients). Fake 3D: coach layered over type and volt field, stat cards floating at two depths. No WebGL.
- **Proof to collect (do not invent):** qualifications and insurance the coach actually holds; named client results with consent, starting point and duration; real availability and prices; reviews from a real platform, linked.
- **CTA / conversion:** Free assessment only if genuinely free and genuinely an assessment; booking shows real slots; price, session length and cancellation policy visible before payment; sticky Book button on mobile.
- **Mobile adaptation:** Coach cut-out above headline, bar path becomes vertical spine; 12 weeks as swipeable week cards; pricing stacked with per-session maths shown; sticky booking bar with price.
- **Award-level vs generic:** Generic version — stock deadlift photo, "Transform your body, transform your life", no prices, no timetable. Award version — the bar path threads the whole programme, the offer is specific (12 weeks, two sessions), results carry starting points, and price plus availability respect the visitor.

---

## 9. Wedding planner — "JUNE & LEDGER" (invented example)

- **Topic playbook:** 16. Local business and services (celebration variant; restraint from 5. Fashion).
- **Brand concept name:** JUNE & LEDGER — wedding planning that pairs romance with a spreadsheet brain (invented name, invented planner).
- **One-line concept device:** The running order — the whole site is one beautiful wedding-day running order, timed down the margin from 09:00 to last dance.
- **Palette (invented example):** Base ivory paper `#FAF6EE`; ink deep plum-brown `#2E2128`; accent marigold `#E3A008` for time markers and CTA (ink text on marigold, contrast checked); support sage `#9AA88F`. Pastels never carry body text; contrast checked ruthlessly.
- **Typography pairing:** Editorial serif display for names and vows-adjacent lines; grotesque body for logistics; mono micro-labels for times (09:00, 14:30) running down the margin — the device is typographic, so type discipline is the design.
- **Hero copy (invented example):** Headline: "A wedding that runs like clockwork. Feels like a party." Sub: "Full planning and on-the-day coordination in [real region], for couples who want the spreadsheet handled and the day unscripted." CTA: "Check your date" + secondary "See real weddings". Starting price signal near the CTA: "Planning from [real figure]" or an honest range.
- **Section order:** Hero (couple photograph, running-order times entering down the margin) → real weddings as timed chapters → services (full planning, partial, on-the-day) with from-prices → how it works, month by month → budget honesty chapter (what planning costs, what it saves, no invented savings claims) → testimonials with names, venue and date → FAQ (travel, supplier conflicts, rain plans) → date-check CTA → footer, last line "23:59 — last dance".
- **Motion plan:** Headline line-mask reveal; Image mask and clip reveal (wedding photographs, slow); Stroke and line draw (timeline spine with time markers); Testimonial deck (button + keyboard controls); Section reveal (gentle expo); Marquee and ribbon only for venue names the planner has genuinely worked at. No bounce; celebration with composure.
- **Texture / depth / 3D:** Linen paper, letterpress-style rules, real wedding photography with permission. Depth from layered photo cards like a table plan; no 3D. Stock wedding photos passed off as the planner's weddings are an automatic content fail.
- **Proof to collect (do not invent):** real weddings with couple permission, venue and date; named testimonials; supplier relationships that actually exist; insurance/registration where applicable; real from-prices and travel area.
- **CTA / conversion:** Date checker first (date, venue/area, guest count, service level) with honest already-booked response; response-time promise only if kept; consultation call length stated.
- **Mobile adaptation:** Times move to a top rule per section instead of the margin; photographs full-bleed between chapters; services stacked with from-prices visible; sticky Check-your-date bar after the weddings section.
- **Award-level vs generic:** Generic version — blush gradient, stock bride, "Your dream day, made magical", no prices, contact form only. Award version — the running order is an ownable device that also proves competence, real weddings carry venues and dates, and budget honesty answers the objection every couple actually has.

---

## 10. Climate nonprofit — "ONE DEGREE" (invented example)

- **Topic playbook:** 11. Nonprofit, culture and cause.
- **Brand concept name:** ONE DEGREE — community climate adaptation charity (invented name, invented organisation).
- **One-line concept device:** The thermometer line — one temperature line climbs the page; every programme section is a way the community bends it back down.
- **Palette (invented example):** Base paper `#F8F6F0`; ink `#17201C`; signal accent heat red `#D93B26` reserved for the temperature line and donate CTA (contrast checked on paper; white text on red verified at button size); support river blue `#2C5F7C` for programme sections. One signal colour for donate actions, accessible contrast non-negotiable.
- **Typography pairing:** Strong grotesque display for the one number that matters; editorial serif for human stories and pull quotes; mono micro-labels for place names, dates and data sources. Donation amounts set large and tabular.
- **Hero copy (invented example):** Headline: "One degree hotter. One street at a time, cooler." Sub: "We help [real place/community] plant shade, fix flood-prone homes and cut energy bills — funded by people who live here." CTA: "Donate" + secondary "See where money goes". Any impact figure in the hero carries its source and date beside it, or does not appear.
- **Section order:** Hero (one human story, one number with source, thermometer line entering) → impact proof with sources → programmes (shade, flood, energy) as line-bending chapters → stories with names and consent → how funds are used, with real proportions from published accounts → partners (real logos only) → volunteer/visit routes → FAQ (registration, Gift Aid/tax where applicable, reporting) → donate CTA with amount-impact mapping → footer with charity registration details.
- **Motion plan:** Headline line-mask reveal; Stroke and line draw (temperature line, scrubbed, bending at each programme); Counter and chart draw for sourced impact figures only, axes and sources labelled; Image mask and clip reveal (documentary photography, respectful pace); Section reveal (calm); Chat FAQ and accordion. No playful bounce on hardship; no guilt-theatre animation.
- **Texture / depth / 3D:** Documentary photography as the system, paper/print texture, archival material where the community's history matters. Depth from layered archival images and a place map; 3D only if it aids access to a place or object. Grain may honour documentary photos, never aestheticise poverty.
- **Proof to collect (do not invent):** published accounts and registration number; impact figures with methodology and date; stories with informed consent and dignity; partner agreements that exist; exactly what a donation amount does, costed honestly.
- **CTA / conversion:** Donate flow in as few steps as the payment provider allows; amount buttons show real impact equivalents; one-off vs monthly choice plain, no pre-ticked upsells; volunteer route given equal dignity for those who cannot give money.
- **Mobile adaptation:** Thermometer line becomes a left spine with the number sticky at top; donate amounts as large tap targets; stories single-column with captions; sticky Donate bar that never covers the amount-impact text.
- **Award-level vs generic:** Generic version — stock polar bear, "Save our planet before it's too late", vague impact, donate friction. Award version — one mechanical metaphor (the line that bends) carries the argument, one place and named people carry the emotion, and every number shows its source; clarity is the creativity.

---

## Cross-example patterns worth stealing

- **The device is always a line, object or ritual from the work itself:** roast curve, cash-flow line, contact sheet, long table, slate seam, section line, ticket crossing, bar path, running order, thermometer line. None of them is a gradient, an orb or a glass panel. If the device could belong to any brand, it belongs to none.
- **Commerce and clarity live inside the theatre:** price beside the CTA, fees before signup, sizes reachable, hours in the hero strip, donation impact beside the amount. Award ambition never taxes the primary action (Usability is 30 percent).
- **Motion is rationed and named:** each example uses five to seven recipes from `motion-recipes.md`, with one hero moment and one scroll signature. The rest is quiet section reveals. Motion soup appears in none of them.
- **Eases match tone:** bounce only for the coach and small status pops; calm expo/power2 for finance, luxury, architecture and the nonprofit. Tone mismatch is an anti-pattern, not a style choice.
- **Fake 3D everywhere, WebGL nowhere in these ten:** layered cut-outs, anchored shadows, pre-rendered angles and parallax at two or three depths. Real 3D must argue its case against performance and fallback cost every time.
- **Proof is a shopping list, not an invention:** every example names what to collect and where it sits. The structure is complete before the proof arrives; placeholders are labelled until it does.
- **Mobile is edited, not shrunk:** devices rotate (line becomes spine), pins are removed, sticky CTAs appear where money or booking is the point, hover detail becomes always-visible.
- **The generic version is named in each example** so the contrast can be checked during QA: if the build drifts toward the generic description, the rubric scores will show it in Design and Creativity first.

## Using an example without copying it

1. Pick the example nearest the topic, then read the matching playbook in `topic-playbooks.md` for audience, pitfalls and section logic.
2. Keep: device logic (one threaded line/object/ritual), section order, motion rationing, proof placement, mobile edits.
3. Change: brand name, palette, type pairing, device execution, every word of copy, every number.
4. Collect the real proof listed; label anything missing as a concept placeholder in the page.
5. Score with `qa-rubric.md` and run the pre-delivery gate before delivery. An example followed well should land at good-client-site level or above; the device execution and real content decide whether it reaches Honorable Mention level (6.5) or beyond.

## Benchmark Traceability

- [INFERRED] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — practitioner patterns/recipes synthesised from Awwwards winners, Ayzz analysis, and component libraries; no standalone benchmark score claimed.
