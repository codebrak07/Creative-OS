# Component and inspiration websites — verified guide for Creative OS

Checked 2026-12-25. Counts are site claims or registry counts as labelled; unverified items are marked, never invented.

# Inspiration websites + animated component libraries A — draft for Creative OS

Checked: **2026-12-25**. Gentle note on method: every URL below was checked with a scripted `curl -I -L` request, and claims were checked against official sites where readable, otherwise against recent secondary pages that explicitly say they read the official site. A `403`/`429` from curl usually means bot protection, not that the site is down — those are marked as such. Counts are recorded **only** where a site (or a dated report of the site) states them; anything else is marked *unverified*. Prices change often, so please re-check before paying.

## 1. Inspiration websites

| Site | URL / reachability (2026-12-25) | What it offers | Count claim (exact, if stated) | Pricing / licence | Best use for Creative OS | Risks |
|---|---|---|---|---|---|---|
| Awwwards | awwwards.com — 200 | Jury-scored award gallery (Site of the Day etc.), collections, Elements (loaders, scroll, footers, nav), Academy courses, studio directory | No total count verified | Free to browse; submission reported €65 / $65 per site (currency differs by source — verify); memberships from ~€6/mo billed annually | The quality ceiling: what “award-level” currently looks like; jury criteria as a critique rubric | Experimental work can hurt usability/performance if copied literally; pay-to-submit; no code |
| Recent (formerly Godly) | recent.design — 200; godly.website redirects here | Hand-picked standout websites/interfaces/branding/motion, animated/video thumbnail previews, launch videos, OG images, app icons | No count verified (secondary “1,000+” not confirmed on site) | Free; no price shown | Watching motion before clicking through; fresh, forward-looking landing/e-commerce taste | Trend-chasing; previews ≠ production quality; no code |
| Siteinspire | siteinspire.com — 429 to curl (bot protection; site itself is live in search results) | Long-running curated showcase, strong filtering by style, type, subject, platform | No count verified | Free | Fast comparable references (“minimal, big type, agency”) with calmer taste than Awwwards | Screenshots only; can skew clean/minimal; no code |
| Mobbin | mobbin.com — 200 | Real shipped iOS/web app screens + user flows, animations, collections, MCP for AI tools, copy to Figma | “Over 600,000 screens, 150,000 flows, 1,000 apps” (Mobbin's own comparison page, Nov 2026) | Limited free (no flows/search); Pro $10/mo billed yearly ($120/yr) or $15/mo quarterly; student from $5/mo; Team ~$192/seat/yr | Product UI truth: onboarding, paywalls, settings, empty states — patterns that survived real users | Paywall for the useful parts; screenshots are references, not assets — do not reuse app UI/branding directly |
| Refero | refero.design — 200 | Web + iOS product screens/flows, style metadata, Figma plugin, MCP, “styles” for agents | “145,000+ screens, 12,000+ flows, 400+ products” (per its site, Nov–Dec 2026 reports) | ~3% free; Pro $10/mo billed yearly ($120/yr); Lifetime $250 one-time (some older pages say $400 — verify); Team from ~$140/seat/yr | Web-product references + agent-readable style rules; lifetime option suits a solo builder | Smaller than Mobbin; price reports conflict, verify; same reference-not-asset rule |
| Land-book | land-book.com — 403 to curl (bot protection) | Curated landing/product/portfolio gallery updated daily; section, mobile, motion, headline feeds; filters by type | No total verified (secondary “2,900+ sections” unconfirmed) | Free limited (3 boards, ads); Pro $9/mo or $72/yr ($6/mo billed yearly); Copy to Figma on Pro | Landing-page structure and section-by-section comparison for SaaS/marketing pages | Generic SaaS look if copied; best filters behind paywall |
| Lapa Ninja | lapa.ninja — 403 to curl (bot protection) | Landing pages since 2015: full-page screenshots + recordings, by category/element, fonts, freebies/templates | “Over 7,300 landing page designs … 15,000+ full-page screenshots” (reported from site, Oct–Dec 2026) | Free to browse (5 boards × 20 saves, ads); Pro $9/mo unlimited boards, ad-free | Volume research: how 50 SaaS heroes/pricing pages solve the same problem | Quantity over curation; dated examples mixed in; no code |
| One Page Love | onepagelove.com — 200 | Hand-picked one-page sites since 2008 + one-page templates (sold separately); acquired by Some Studio Jul 2026 (reported) | No count verified | Free gallery; templates paid separately | Narrative density in one scroll — perfect for personal/anniversary/portfolio one-pagers | One-page constraint only; template quality varies |
| Httpster | httpster.net — 200 | Small, opinionated, hand-picked gallery; clean, typography-driven, minimal, sometimes offbeat | No count verified | Free; reportedly stopped taking submissions (Nov 2026 report) | Restraint and typographic taste; antidote to effects-heavy design | Small/slow-growing; minimal bias; check freshness |
| Collect UI | collectui.com — 200 | Daily UI inspiration sorted by component type (404s, sign-up, dashboards…) — reported 100+ categories | Category count secondary only; total unverified | Free | Component-level UI ideas by exact element type | Concept/Dribbble-style shots may never have shipped; check usability before copying |
| Codrops | tympanus.net/codrops — 403 to curl (bot protection; pages indexed and current, demos Dec 2026) | Tutorials + downloadable creative demos (GSAP, Three.js/WebGL, shaders, scroll/hover/text effects), Creative Hub, Webzibition showcase, case studies | Webzibition “over 2,000 websites” (secondary); demo total unverified | Free; downloadable demos MIT unless stated otherwise (official licence page); freebies: personal/commercial, no redistribution/resale; images/fonts may not be covered | The bridge from inspiration to code: learn *how* an award effect is built, then rebuild it your way | Demo code is prototype-grade (a11y, performance, cleanup on you); check each repo's LICENSE; heavy WebGL can hurt mobile |

### Notes — inspiration
- Use them in layers: **Awwwards/Recent** for the ceiling and motion, **Siteinspire/Httpster** for taste/restraint, **Land-book/Lapa Ninja** for landing structure, **Mobbin/Refero** for real product flows, **Collect UI** for single elements, **One Page Love** for one-scroll stories, **Codrops** when you need the technique, not just the look.
- None of these grant rights to the featured work. Treat everything as reference; combine several sources and adapt to the brand (Details.so's own FAQ says the same, kindly).
- Only Mobbin/Refero (and Details.so, below) are worth paying for early, and only if used weekly; the rest are free enough. Refero Lifetime ($250 reported) vs Mobbin Pro ($120/yr) is the main decision — verify current prices first.

## 2. Animated component libraries A

| Library | URL / reachability (2026-12-25) | What it offers | Count claim (exact, if stated) | Tech / install | Licence / pricing | Best use | Risks |
|---|---|---|---|---|---|---|---|
| React Bits | reactbits.dev — 200 | Animated text, animations/cursors, components, micro-interactions, WebGL/shader backgrounds; live demos with controls | Official GitHub: “220+ free animated components and backgrounds”; categories 33+39+48+34+67 = 221. **Aalekh's 238: not verified** on 2026-12-25 | React; 4 variants per component (JS/TS × CSS/Tailwind); copy-paste or shadcn CLI (`npx shadcn@latest add @react-bits/<Name>-TS-TW`) | Free library MIT + Commons Clause (reported); React Bits Pro paid (Starter reported $129 for 260 components; blocks/templates higher tiers) | Hero moments, text animation, backgrounds — the widest free animated set here, and CSS variants help non-Tailwind projects | Many backgrounds are WebGL/heavy — bundle + mobile GPU cost; reduced-motion handling uneven (one Sept 2026 audit: 67/212); easy to look “React Bits generic” if used unstyled |
| Details.so | details.so — 200, redirects to www.details.so/inspo | Inspo: hand-tagged details from live production sites (hero, footer, nav, transitions, preloaders, micro-interactions), natural-language search, boards; Vault: paste-ready code for transitions/buttons/sections; MCP (beta) for AI tools | “3,600+ examples” / “3,700+ hand-picked websites” (secondary, Dec 2026) — treat as approximate | Web app; Vault code reported as HTML/CSS/JS snippets + AI prompts (Max tier); MCP on paid plans | Free limited; Pro reported $9/mo annual (full Inspo + MCP), Max $19/mo annual (+ Vault code), Team $22/seat/mo, Lifetime reported $890 (another source €490 — **conflicting, verify on site**) | Finding one great footer/transition fast, and feeding references to an AI agent via MCP — very aligned with Creative OS | Paywall for full library/Vault; Vault code needs framework adaptation; reference ≠ licence to copy a site's design |
| Details.mo | details.mo — **000 / FAIL** (no response to curl, 2026-12-25) | Nothing reachable found; no search evidence of a design product at this domain | — | — | — | None — use details.so | Almost certainly a misremembered/typo domain. Do not link or cite details.mo |
| Magic UI | magicui.design — 200 | Animated landing components: marquee, bento grid, globe, beams, text effects, shiny/ripple buttons, device mockups | Site claim: “150+ animated components and effects”. **Aalekh's 150+ matches the claim**, but Dec 2026 counts of the registry/docs found ~78–80 distinct components (+177 examples) — the 150+ appears to include variants/examples | React + TypeScript + Tailwind + Motion; shadcn registry (`npx shadcn@latest add @magicui/<name>`), copy into your codebase | Free, MIT; Pro $199 one-time (50+ sections, 9 templates) | Polished SaaS landing sections that sit beside shadcn/ui with shared tokens | The single most copied look in SaaS — high generic risk; decorative, not app primitives (no forms/dialogs/tables); globe/3D pieces add weight |
| Aceternity UI | ui.aceternity.com — 200 | Showy landing components (3D card, background beams, hero parallax, spotlight, canvas cards), blocks, templates, micro-interactions; MCP access | Official pricing: “100+ free components”; official llms-full.txt (generated 2026-12-25): “115+ free animated components”, paid “185 premium blocks, 17 templates” (pricing page says 200+ blocks, 15+ templates — figures vary by page) | React/Next.js + Tailwind + Motion, TypeScript; copy-paste / shadcn CLI | Free components: free for personal/commercial under Aceternity's own licence (**not MIT** — no resale/redistribution as a library); All-Access one-time: $169/yr licence, $199 lifetime, $1,590 team (≤10) | Dramatic hero/background effects when a page needs one big moment | Licence is conditional — keep out of any redistributed Creative OS package; heavy effects; very recognisable “Aceternity look” |
| 21st.dev (21st) | 21st.dev — 200 | Community registry/marketplace of React components, blocks, templates, shadcn themes, shaders, icons; MCP so agents can search/install in-editor; prompts to rebuild in your repo | Site claim: “12,000+ components” (+ ~535–544 templates, ~1,083–1,094 themes, 138 apps in Dec 2026 crawls). **Aalekh's 12,000+ verified as the site's claim** | React + TypeScript + Tailwind, shadcn registry format; copy/install per component, MCP | Free to browse; free account ~2 copies/prompts a day (reported); Team reported $7.50/seat/mo yearly; per-author/template licences vary | Breadth: almost any section exists; agent-native workflow fits BRAK/Creative OS | Quality/a11y/maintenance vary by author — review every component; check each licence; volume can produce incoherent, generic mashups |
| Motion Primitives | motion-primitives.com — 403 to curl (bot protection/rate limit; docs indexed) | Small, refined animated primitives: morphing dialog/popover, dock, text effects, sliding numbers, spotlight, tilt, magnetic, infinite slider | 33 components counted in repo/registry by Dec 2026 reviews; site markets “30+” | React + Tailwind + Motion; copy-paste, own CLI, or shadcn registry URL; only deps are `motion` (+ `react-use-measure` for 3) | Free, MIT | Tasteful micro-interactions and Apple-like morphs with tiny footprint — quality over quantity | Still labelled beta; newest component Feb 2025 (momentum risk); own CLI reported buggy — prefer shadcn CLI/copy-paste; no layouts/theme system |
| Animate UI | animate-ui.com — 200 | v2: animated drop-in *primitives* for Radix UI, Base UI, React Aria (and Vue/reka-ui) — swap the import, keep your shadcn components/API/styles; CLI codemod animates a whole project; spring motion, reduced-motion respected | No official count verified (a third-party skill claims “580+” incl. icons/effects from v1 — **unverified, do not cite**) | React (+ Vue) + Motion; npm package `@animate-ui/react`, CLI `npx @animate-ui/cli@latest animate all`; v1 was shadcn-registry copy-paste | Pricing/licence **not verified** in this check — confirm on site/repo before commercial reliance | Making an existing shadcn app feel alive (tabs, accordions, toasts, switches) without redesigning it — a11y inherited from Radix/Base/Aria | Newer model (v2 package vs v1 registry — migration); adds a dependency layer; verify licence + maintenance before adopting as a Creative OS default |
| Cult UI | cult-ui.com (www) — 200 | Animated shadcn-compatible components: shader heroes, device mockups, kanban, globe, cards, AI/agent UI, illustrations | Site claim: “154 animated components” (58 recently added). **Aalekh's 154 verified as the site's claim**; registry directory lists 153, close enough to be timing | React + Tailwind + Motion (Framer Motion); shadcn registry `@cult-ui` (`npx shadcn@latest add @cult-ui/<name>`) | Free set MIT; paid lines reported inconsistently (AI SDK agent blocks one-time; former Pro $129 lifetime reportedly stopped selling 30 Sep 2026 with Pro components becoming free — verify) | App pieces with personality + AI-product UI patterns; device mockups for product pages | Paid/free boundary has moved — check licence per item; niche components can date quickly; registry includes examples, so distinct count may be lower |

### Notes — components A
- **Details.mo vs details.so:** details.so is the real, current product (200, redirects to /inspo, “the details behind the world's best websites”). details.mo did not resolve/respond at all on 2026-12-25 and has no design-product presence in search. Please use **details.so** everywhere; details.mo should be removed from Creative OS references.
- **Count corrections, gently:** React Bits 238 → official claim is **220+** (221 by category sum); Magic UI 150+ is the marketing claim but only **~78–80 distinct** components were countable in Dec 2026; 21st.dev **12,000+** and Cult UI **154** match their sites' claims. Always cite counts as “site claims X (checked 2026-12-25)”, never as audited totals.
- **Licence caution for Creative OS:** MIT sets (Magic UI, Motion Primitives, Cult UI free, Codrops demos) are safest to learn from/redistribute with notice. Aceternity (own licence), React Bits (MIT + Commons Clause — cannot sell the library itself), 21st.dev (per-author), and Details.so Vault code must **not** be bundled into a redistributed Creative OS package without checking terms.
- **Generic-look risk is the main quality risk**, bigger than bundle size: Magic UI + Aceternity + 21st.dev defaults are instantly recognisable. Creative OS should prescribe *one* earned effect per page, re-skinned with its own tokens/type, plus `prefers-reduced-motion` and mobile performance budgets — especially for WebGL backgrounds (React Bits/Aceternity) and globes.
- **Accessibility:** Animate UI (Radix/Base/Aria primitives, reduced-motion built in) and Motion Primitives (small, focused) start ahead; decorative libraries need manual focus, contrast, keyboard, and reduced-motion checks per component.

## Top recommendations for Creative OS

1. **Default stack:** shadcn/ui primitives + **Animate UI** for app motion + **Motion Primitives** for refined micro-interactions + **React Bits (TS-TW)** sparingly for hero/text/background moments. This gives taste with the least generic look.
2. **Use Magic UI / Aceternity / Cult UI as a parts bin, not a style** — one component at a time, always re-tokenised; never ship their demo look.
3. **Use 21st.dev for breadth and agent workflow**, with a mandatory review step (licence, a11y, bundle, coherence) before anything lands.
4. **Inspiration workflow:** Awwwards + Recent for ambition, Siteinspire + Httpster for restraint, Land-book/Lapa for landing structure, Mobbin *or* Refero for product flows, Details.so for the exact detail (footer/transition/preloader), Codrops to learn the technique. Pay for at most one of Mobbin/Refero and Details.so Pro, only if used weekly — verify prices first.
5. **Fix the references:** replace details.mo with details.so; change React Bits 238 → “220+ (site claim, checked 2026-12-25)”; annotate Magic UI 150+ as including variants/examples (~80 distinct).

## Unverified / to confirm before publishing
- Exact current prices where sources conflict: Awwwards submission currency, Refero Lifetime ($250 vs $400), Details.so plans/lifetime ($ vs €), Cult UI paid tiers after Sep 2026.
- Animate UI licence/pricing and official component count.
- Totals for Awwwards, Recent, Siteinspire, Land-book, One Page Love, Httpster, Collect UI (no official count found — left blank on purpose).
- React Bits Pro tier contents/prices beyond the reported $129 Starter.


---

# Animated component libraries — second half (draft for Creative OS)

Checked 25 December 2026 against official sites, official registry JSON where one
exists, and recent independent reviews only where the official site was silent.
All nine homepages returned HTTP 200 on a `curl -I -L` check. Counts below are
labelled by what was actually counted, because marketing totals, registry items,
examples and variants are often mixed together. Where sources disagree, that is
said plainly rather than smoothed over.

## At a glance

| Site | Stack | How you get the code | Registry / shadcn fit | Licence & price | Count, honestly stated | Best for |
|---|---|---|---|---|---|---|
| shadcn/ui (ui.shadcn.com) | React, TypeScript, Tailwind CSS; Radix or Base UI primitives | CLI copies source into your repo; copy-paste also works | It *is* the registry model; default `@shadcn` namespace | MIT, free | 65 `registry:ui` items in the official index checked today; blocks/charts sit outside that count | The base layer everything else plugs into |
| SmoothUI (smoothui.dev) | React 19, TypeScript, Tailwind v4, Motion, some GSAP | `npx shadcn@latest add @smoothui/<name>`, own CLI, or copy | Official shadcn registry namespace `@smoothui`; MCP + llms.txt | MIT, fully free, no paid tier found | Unstable: site metadata says 345, a v4 review counted 181 components + 34 blocks, registry JSON holds 476 items including variants/themes. Treat exact count as unverified | Broad free motion layer: primitives, blocks, templates |
| Kokonut UI (kokonutui.com) | React, TypeScript, Tailwind v4, Motion, lucide | `npx shadcn@latest add @kokonutui/<name>`, MCP, or copy | Namespace `@kokonutui`; registry JSON verified (148 items: 143 components, 4 hooks, 1 lib) | Free core MIT; Pro one-time, list $159 solo / $499 team, often shown discounted to $119 / $374 | Official brand page says 140+ free; registry shows 143 components, so that claim holds up | AI chat and agent interfaces, plus app UI around them |
| Skiper UI (skiper-ui.com) | React/Next.js, Tailwind, Motion (framer-motion), plus lenis/gsap/swiper in places | Free: `npx shadcn add @skiper-ui/<name>`; premium via licence-key registry or file download | Namespace `@skiper-ui`; public registry JSON verified with 37 free items | Freemium: Premium $129 one-time, Exclusive $549 (templates/Figma, long marked coming soon); free tier asks for attribution | 106 total in catalog reviews: 37 free, 69 premium | Distinctive, uncommon interactions; recreations of famous product moments |
| Fancy Components (fancycomponents.dev) | React, TypeScript, Tailwind, Motion; Matter.js in a few | shadcn CLI via `@fancy` registry, direct registry URL, or copy | Registry JSON verified: 158 items (45 ui, 99 blocks, 11 hooks, 3 lib) — blocks include many variants | MIT, fully free | About 40–45 core components; do not quote 158 as components | Playful microinteractions and text effects |
| UI Layouts (ui-layouts.com) | React/Next.js, Tailwind, Motion, some GSAP | Copy-paste and shadcn CLI; Pro adds blocks/templates and a visual builder | Registry JSON verified at `/r/registry.json` (338 items: 264 components, 74 blocks, variants included); exact public namespace unverified here | Core MIT/free; Pro one-time tiers seen at $119 / $198 / $449 | Marketing and directories say 60+ to 100+ free; registry item count is inflated by variants, so no single clean total | Wide grab-bag: components, effects, blocks, design tools |
| Animata (animata.design) | React, Tailwind v4, TypeScript source | `npx shadcn@latest add https://animata.design/r/<category>/<name>.json`, or copy | Registry-URL install verified in docs/llms.txt; no short namespace confirmed | MIT, free forever, no paid tier found | See correction below: homepage says 169+, llms.txt and GitHub say 167 | Product UI polish: buttons, cards, widgets, text, scroll |
| Eldora UI (eldoraui.site) | React, TypeScript, Tailwind, Motion | Copy-paste; `npx shadcn@latest add @eldoraui/<name>` per registry directory | Namespace `@eldoraui`; registry JSON verified (115 items: 39 ui, 16 blocks, 58 examples, style/lib) | Free and open source; MIT per repository listings; still labelled beta | See correction below: 150+ is marketing; installable ui+blocks in registry is 55 | Landing-page pieces, device mockups, templates |
| useLayouts (uselayouts.com) | React, Tailwind, Motion | `npx shadcn@latest add @uselayouts/<name>` or copy the .tsx | Namespace `@uselayouts` with `/r/{name}.json`; registry JSON verified (82 component items) | MIT, fully free, no attribution required | Site comparison page says 64; registry holds 82 items. Quote as roughly 64–82, growing | Small animated interactions: tabs, stacks, nav, drag, reveal |

## Per-site notes

### shadcn/ui — the base layer, and why the registry model matters

shadcn/ui is not an npm package you import and version-pin. It is a way of
distributing source code: a registry publishes JSON items describing files,
npm dependencies and other registry items they depend on, and the shadcn CLI
fetches that JSON and writes editable files into your own repository, using
`components.json` to know your aliases, Tailwind setup, style and which
registries you trust. Bare names resolve against the default `@shadcn`
registry; other libraries register a namespace such as `@smoothui`, configured
as a URL template with a `{name}` placeholder, and private registries can add
an auth header, which is how the paid tiers below deliver code through the
same CLI.

That matters for Creative OS for three gentle but important reasons. First,
ownership: once installed, the code is yours to restyle to Creative OS tokens,
with no runtime dependency on the library and no upgrade treadmill. Second,
composability: every library in this list that speaks the registry format can
sit side by side in one project, sharing the same Tailwind theme and `cn()`
helper, and coding agents can search and install from them through the shadcn
MCP server. Third, it is the natural distribution channel for Creative OS
itself: publishing a `@creative-os` registry would let anyone add a component
with one command, exactly the way these libraries do, instead of asking them
to adopt a package. The trade-offs are real too: you maintain the copied code,
updates are manual, and mixing registries that assume different primitives
(Radix vs Base UI) or Tailwind versions needs care. The components themselves
are accessible, composable primitives — dialogs, forms, tables, sidebars —
deliberately plain, which is why the animated libraries exist on top of it.
Risk: the default look is now so widespread that unstyled shadcn reads as
generic; Creative OS tokens and motion have to do the differentiating.

### SmoothUI

The broadest fully-free option here. Primitives, components, blocks and full
templates (chat, dashboard), React 19 and Tailwind v4, Motion with some GSAP,
official `@smoothui` registry, its own CLI as a fallback, MCP and llms.txt for
agents, and a stated reduced-motion commitment. Two cautions. The count is
genuinely unverified: homepage metadata claims 345, an October 2026 v4 review
counted 181 components plus 34 blocks, and the registry JSON contains 476
items once variants and themes are included — so quote a range or none at all.
And that same review found only 89 of 181 catalogued components flagged as
handling reduced motion, which sits awkwardly next to the homepage claim;
test the specific pieces Creative OS adopts. Bundle risk is the usual Motion
weight, plus occasional heavier pieces (the registry shows a few three.js and
d3 dependencies). Maintenance looks active, with a December 2026 CLI release.

### Kokonut UI

A focused, well-run registry with a clear centre of gravity: AI chat and agent
screens — prompt inputs, model pickers, tool-call traces, approval prompts,
citations, streaming states — with cards, inputs, buttons, backgrounds and
text effects around them. The free core is MIT and the registry count backs
the marketing: 143 components in the JSON against a 140+ claim, most pulling
in Motion and lucide-react. Agent support is strong (MCP server, setup.md,
llms.txt, Markdown docs). The watch-out is the Pro boundary: Pro is a separate
paid catalog delivered through a private registry with an API key, and its
licence forbids building component libraries from it or using it in open
source without permission — so for Creative OS, free MIT pieces are safe to
learn from and adapt with attribution of the licence, Pro pieces are not raw
material. Prices move with a standing discount code, so verify at purchase
time if it ever matters.

### Skiper UI

The most distinctive taste in the list — dynamic islands, image reveals,
cursor trails, token swaps, recreations of Apple/Vercel/Nike interactions —
and the most awkward fit for Creative OS. Only 37 of 106 components are free,
free use asks for attribution, the premium licence language is murky (reviews
note registry metadata suggesting MIT while site terms restrict copying and
ask commercial users not to ship components as-is), and one careful review
found four of five free installs broke a production build until undeclared
packages were added by hand. Dependencies sprawl beyond Motion into lenis,
swiper, gsap and number-flow. Lovely as inspiration and for the occasional
free piece with attribution kept; not a foundation, and nothing premium
should be redistributed inside Creative OS.

### Fancy Components

A small, charming, fully MIT set of playful microinteractions — letter swaps,
scrambles, typewriter and ticker text, cursor and physics pieces — by a single
author, installed through the `@fancy` registry or copied. The registry's 158
items break down into 45 ui pieces, 99 blocks (largely variants and demos),
11 hooks and 3 libs, so the honest size is roughly forty-odd core components.
That smallness is a virtue for Creative OS: easy to audit, easy to restyle,
mechanisms worth learning. Risks are the usual ones for effect libraries —
accessibility and reduced-motion handling vary by piece, a few items pull in
Matter.js, and effects copied verbatim will look like everyone else's. Treat
as a spice rack, not a system.

### UI Layouts

A wide front-end grab-bag: components, effects, blocks, plus design tools,
with a large verified registry (338 items including variants) and an MIT free
core on GitHub. Pro, sold separately, adds premium blocks, templates and a
visual builder at one-time tiers seen from $119 to $449. The breadth is the
appeal and the risk: quality and accessibility are uneven across such a large
catalog, counts in directories (60+, 100+) do not reconcile cleanly with the
registry, and the exact public namespace was not confirmed in this pass, so
install commands should be taken from each component page. Good for finding a
specific layout or effect quickly; check each piece's dependencies (Motion in
most, embla in carousels) and licence boundary between free and Pro before
reusing anything in Creative OS.

### Animata

Product-first animated components — buttons, cards, widgets, lists, loading
states, charts, text and scroll effects — free and MIT, installed by registry
URL or copy-paste, with llms.txt and Markdown docs for agents and documented
keyboard, screen-reader and reduced-motion patterns. That accessibility
attention makes it a comfortable fit. On the claimed count: Aalekh's 169+
matches the homepage headline, but Animata's own llms.txt and GitHub README
say 167, and older pages say 155+. The fair statement is "167 per its own
index, marketed as 169+" — close enough that nobody is being misled, but 167
is the defensible number. No paid tier, no namespace (URL installs are
slightly clunkier for agents than `@animata/...`), Tailwind v4 assumed.

### Eldora UI

Landing-page oriented pieces — cards, badges, testimonial sliders, globes,
terminals, text effects, device mockups, blocks and a portfolio template —
free, MIT per repository listings, with an `@eldoraui` registry. On the
claimed count: 150+ is the homepage headline, but the registry JSON checked
today holds 115 items of which only 39 are ui components and 16 are blocks;
58 are examples. So the installable library is closer to 55 pieces, and 150+
only works if examples and variants are counted. That gap, the lingering
beta label, and slower visible maintenance (directory data showed the last
commit a couple of months back) put it lower in the ranking — pleasant
pieces, but verify each one and do not quote 150+ as components.

### useLayouts

A small, honest, fully MIT library of animated interactions — discrete tabs,
card stacks, gooey navbars, drag and reveal pieces, pricing and paywall
cards — installed via `@uselayouts` or copied as a single .tsx, Motion as the
main dependency. Its own comparison page says 64 components; the registry
holds 82 items, so it is growing and either figure needs a date. The author
is refreshingly clear that these are presentational pieces, not accessible
primitives, so pair them with shadcn/ui for anything interactive that matters
and add focus and reduced-motion handling where Creative OS adopts them.
Small catalog, clean licence, easy to audit — a good citizen.

## Ranking for Creative OS integration

Ranked registry-first: clean shadcn compatibility, then licence clarity, then
breadth and maintenance.

1. **shadcn/ui** — adopt as the base layer and the distribution model. Creative
   OS should ship as a registry on top of it, not compete with it.
2. **SmoothUI** — best free motion layer: official registry, MIT, primitives
   to templates, active. Audit reduced-motion per piece; ignore its counts.
3. **Kokonut UI (free core)** — excellent registry hygiene and the strongest
   AI/agent component set; keep a bright line between MIT free and paid Pro.
4. **Animata** — MIT, product-UI focus, accessibility documented; URL installs
   are the only friction. Quote 167, not 169+.
5. **Fancy Components** — small MIT spice rack of microinteractions via
   `@fancy`; restyle hard so it does not read as borrowed.
6. **useLayouts** — clean MIT, tidy registry, presentational only; add the
   accessibility layer Creative OS promises.
7. **UI Layouts** — huge catalog and registry, but uneven, count-inflated and
   split by a Pro tier; cherry-pick with licence checks.
8. **Eldora UI** — free and registry-backed, but beta, slower-moving, and the
   150+ claim does not survive its own registry (55 installable ui/blocks).
9. **Skiper UI** — inspiration first, integration last: mostly paid,
   attribution on free pieces, murky licence, reported missing dependencies.

## Verified vs unverified

Verified directly today: all nine sites reachable (HTTP 200); registry JSON
item counts and type breakdowns for Kokonut UI, Skiper UI (free), Fancy
Components, UI Layouts, SmoothUI, Eldora UI, useLayouts and shadcn/ui;
Animata's 167 figure in its llms.txt; SmoothUI's homepage stack claims.

Taken from official pages or recent reviews, not independently re-tested:
prices (Kokonut Pro, Skiper Premium/Exclusive, UI Layouts Pro), SmoothUI's
reduced-motion coverage, Skiper's missing-dependency builds, maintenance
recency signals.

Unverified or conflicting, and marked as such above: SmoothUI's exact
component count (181 vs 345 vs 476 registry items), UI Layouts' public
namespace and clean free count, useLayouts' exact count (64 vs 82), and any
accessibility claim for individual effect components, which needs per-piece
testing before Creative OS adopts them.

## Decision guide — which site for which need (max 2 sources rule)

Aalekh's standing rule stays: check at most 2 sources per need, name the
library/component used in every build (or why none fit), GSAP for animation
choreography. Within that rule:

| Need | First source | Second source | Notes |
|---|---|---|---|
| Showpiece hero / text / background | React Bits (TS-TW) | Aceternity UI | Re-tokenise always; watch WebGL bundle/mobile GPU; reduced-motion audit |
| Landing sections (marquee, beams, tickers) | Magic UI | Eldora UI / UI Layouts | Parts bin only; generic SaaS look is the main risk |
| Inside the app (menus, tabs, dialogs) | Animate UI | Motion Primitives | Accessibility inherited from shadcn/Radix primitives |
| Broad free motion layer | SmoothUI (@smoothui) | Animata | MIT; audit reduced-motion per piece (SmoothUI uneven) |
| AI chat / agent UI | Kokonut UI free core | SmoothUI | Bright line: never build a library from Kokonut Pro |
| Playful micro-interactions | Fancy Components | useLayouts | Small, copyable, MIT |
| Unusual portfolio interaction | Skiper UI | Fancy Components | Skiper mostly paid, attribution on free, murky licence — last resort |
| Fast options / compare 20 versions | 21st.dev | Collect UI (ideas) | Mandatory per-component licence/a11y/bundle review |
| Exact premium detail | details.so (not details.mo) | Codrops demos | Reference only; Vault/paid code must not be redistributed |
| Real product flows | Mobbin OR Refero (pick one) | Collect UI | Screenshots are reference, never assets |
| Award ceiling / taste | Awwwards + Recent.design | Siteinspire + Httpster | Ambition first, restraint second |
| Landing structure in bulk | Land-book | Lapa Ninja | Structure, not styling |

Licence bright lines for Creative OS as a redistributed package: do not bundle
Aceternity (own licence), React Bits code beyond its MIT+Commons-Clause terms,
21st.dev per-author components, Details.so Vault code, Kokonut Pro, or Skiper
premium into Creative OS. Use them in client/site builds under their terms, or
re-implement the pattern in original Creative OS code.

## How this maps to Creative OS modules
- components/ ← shadcn/ui base + SmoothUI/Animate UI/Motion Primitives patterns, shipped as a `@creative-os` shadcn registry (registry JSON + components.json namespaces) so users install editable source, not a black-box dependency.
- motion/ ← GSAP choreography + React Bits/Aceternity hero patterns + Codrops techniques, rebuilt with reduced-motion and mobile budgets.
- design/ + tokens/ ← details.so detail taxonomy, gtamarashvili colour system, Httpster/Siteinspire restraint.
- review/ (jury/audit) ← Awwwards criteria, Mobbin/Refero real-flow checks, a11y/bundle/licence checks per borrowed component.
- strategy/ ← Mobbin/Refero flow evidence, Land-book/Lapa landing structure, studio study order in studios-to-study.md.

## Shortlist ranking for Creative OS integration (registry-first)
1. shadcn/ui — base layer and distribution model; ship `@creative-os` registry.
2. SmoothUI — best free MIT motion layer, official namespace, MCP/llms.txt.
3. Animate UI + Motion Primitives — app-grade animated primitives, a11y-first.
4. Kokonut UI free core — AI/agent interfaces.
5. React Bits — hero/text/background, sparingly, re-tokenised.
6. Animata, Fancy Components, useLayouts — MIT polish pieces.
7. Magic UI / Aceternity / Cult UI / Eldora / UI Layouts — parts bin, licence-checked.
8. 21st.dev — breadth and agent workflow, never bulk-import.
9. Skiper UI — distinctive but paid/attribution/licence risk; last.

## Benchmark Traceability

- [DIRECT] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — verified external component source catalogue (checked 2026-12-25; canonical JSON at `registry/component-sources.json`).
