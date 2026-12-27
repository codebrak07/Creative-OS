# Component source registry — Creative OS knows where to take what

Checked 2026-12-25. Final clean merged list: Section 1 studios (pointer), Section 2 inspiration + component websites, Section 3 copyable-code sources. Machine-readable twin: `creative-os-registry/component-sources.json`. Rule: if a site does not give copyable code, it does not enter component routing — it stays inspiration-only. Max 2 sources per need; name the library used in every build; GSAP for choreography.

## Section 1 — Studios to study (pointer)
Full guide: `studios-to-study.md`. Study order: basement.studio, Locomotive, Lusion, Metalab, Pentagram, then Immersive Garden, Active Theory, Cuberto, Resn, Hello Monday, Clay, Ramotion, Work & Co, ustwo, Fantasy, Tubik, Fireart, Koto, AREA 17. Motion must have a job; one spectacle, strict typography; systems beat pages.

## Routing table — need -> go here first -> take this
| Need | First | Second | Take |
|---|---|---|---|

| hero-text-effect | React Bits | Aceternity UI | hero/text moments, re-tokenised |
| hero-background | React Bits | Shadertoy | hero/text moments, re-tokenised |
| landing-sections | Magic UI | HyperUI | landing parts bin |
| app-micro-motion | Animate UI | Motion Primitives | animate existing shadcn app |
| app-primitives | shadcn/ui | Animate UI | base layer; @creative-os registry distribution model |
| broad-motion-layer | SmoothUI | Animata | default free motion layer |
| ai-chat-ui | Kokonut UI | SmoothUI | free-core AI components |
| scroll-choreography | GSAP | Codrops | default animation choreography engine |
| award-interaction | Annnimate | Osmo | structural award motion across frameworks |
| page-transition | Osmo | Annnimate | technique study in end products |
| webgl-scene | Drei (pmndrs) | Three.js Examples | ready R3F helpers |
| shader-background | Shadertoy | React Bits | only MIT/CC0/permissive shaders commercially |
| slider-carousel | Smooothy | React Bits | slider engine under WebGL scenes |
| button | Uiverse | Animata | micro-interaction snippets |
| loader | Uiverse | LottieFiles | micro-interaction snippets |
| shadow | CSS Scan | Neumorphism.io | shadow/button examples |
| glass-card | Glassmorphism.com | ReactDrops | glass CSS values |
| svg-background | Haikei | BGJar | SVG backgrounds |
| css-animation | Animista | CSShake | copy keyframes |
| hover-effect | Hover.css | Uiverse | hover patterns |
| tailwind-sections | HyperUI | Preline UI | free Tailwind sections |
| dashboard-ui | Flowbite | TailGrids | core components |
| rtl-dark-sections | Meraki UI | HyperUI | RTL/dark patterns |
| icon | Lucide | Iconify | default icon set |
| animated-icon | Lordicon | LottieFiles | animated icon embeds |
| illustration | unDraw | Storyset | downloaded illustrations |
| lottie | LottieFiles | Lordicon | JSON/embed per licence |
| palette | Maxibestof.one | Details.so | palette reference data |
| premium-detail | Details.so | Codrops | detail taxonomy; reference search |
| landing-inspiration | Land-book | Lapa Ninja | patterns and taste, adapted |
| app-flow-reference | Mobbin | Refero | patterns and taste, adapted |
| award-inspiration | Awwwards | Recent.design (formerly Godly) | patterns and taste, adapted |
| fast-options | 21st.dev | Collect UI | breadth search via MCP |
| playful-micro-interaction | Fancy Components | useLayouts | spice-rack effects, restyled |
| unusual-portfolio-interaction | Skiper UI | Fancy Components | inspiration, occasional free piece with attribution |

## Section 2+3 — All sources
| Source | Category | Free | Licence | Copyable | Best for | Take | Avoid |
|---|---|---|---|---|---|---|---|

| [shadcn/ui](https://ui.shadcn.com) | motion-react | true | MIT | yes | base primitives, registry model | base layer; @creative-os registry distribution model | unstyled generic look |
| [React Bits](https://reactbits.dev) | motion-react | partial | MIT + Commons Clause (free); Pro paid | yes | hero text, backgrounds, cursors | hero/text moments, re-tokenised | bundling beyond Commons Clause; WebGL weight; generic look |
| [Details.so](https://details.so) | inspiration-only | partial | Proprietary; Vault code paid | no | exact premium detail, footer/transition reference | detail taxonomy; reference search | redistributing Vault code; details.mo is not real |
| [Magic UI](https://magicui.design) | motion-react | partial | MIT free; Pro paid | yes | landing sections, marquee, beams, tickers | landing parts bin | demo look; generic SaaS |
| [Aceternity UI](https://ui.aceternity.com) | motion-react | partial | Own licence, not MIT; no resale/redistribution as library | yes | dramatic hero, spotlight, 3D card | one big hero moment in end products | bundling into Creative OS; heavy effects |
| [21st.dev](https://21st.dev) | motion-react | partial | Per-author licences vary | yes | fast options, compare versions | breadth search via MCP | bulk import; unreviewed licence/a11y |
| [Motion Primitives](https://motion-primitives.com) | motion-react | true | MIT | yes | app micro-motion, morphing dialog, dock | refined micro-interactions | beta status |
| [Animate UI](https://animate-ui.com) | motion-react | partial | Licence not verified 2026-12-25 - confirm before reliance | yes | animated app primitives, tabs, dialogs | animate existing shadcn app | adopting before licence check |
| [Cult UI](https://cult-ui.com) | motion-react | partial | Free set MIT; paid lines vary | yes | AI/agent UI, device mockups, cards | app pieces with personality | paid/free boundary per item |
| [Kokonut UI](https://kokonutui.com) | motion-react | partial | Free core MIT; Pro proprietary, no library-building | yes | AI chat, agent UI, prompt inputs | free-core AI components | any Pro code in Creative OS |
| [Skiper UI](https://skiper-ui.com) | motion-react | partial | Freemium; free attribution, premium proprietary/murky | yes | unusual portfolio interactions | inspiration, occasional free piece with attribution | premium redistribution; missing deps |
| [Fancy Components](https://fancycomponents.dev) | motion-react | true | MIT | yes | playful micro-interactions, text effects | spice-rack effects, restyled | verbatim borrowed look |
| [UI Layouts](https://ui-layouts.com) | motion-react | partial | Core MIT/free; Pro paid | yes | layouts, blocks, effects | specific layout search | uneven quality; Pro boundary |
| [SmoothUI](https://smoothui.dev) | motion-react | true | MIT | yes | broad free motion layer, blocks, templates | default free motion layer | reduced-motion uneven per piece |
| [Animata](https://animata.design) | motion-react | true | MIT | yes | product UI polish, widgets, scroll | accessible animated product pieces | URL installs clunky |
| [Eldora UI](https://eldoraui.site) | motion-react | true | MIT (repo listings), beta | yes | landing pieces, mockups | landing parts bin | 150+ claim; 55 installable |
| [useLayouts](https://uselayouts.com) | motion-react | true | MIT | yes | tabs, stacks, nav, drag reveal | small animated interactions | presentational only, add a11y |
| [Awwwards](https://awwwards.com) | inspiration-only | partial | Reference only - no rights to featured work | no | award ceiling, jury criteria | patterns and taste, adapted | copying featured design/assets |
| [Recent.design (formerly Godly)](https://recent.design) | inspiration-only | true | Reference only - no rights to featured work | no | fresh motion taste | patterns and taste, adapted | copying featured design/assets |
| [Siteinspire](https://siteinspire.com) | inspiration-only | true | Reference only - no rights to featured work | no | filtered comparable references | patterns and taste, adapted | copying featured design/assets |
| [Mobbin](https://mobbin.com) | inspiration-only | partial | Reference only - no rights to featured work | no | real app flows, onboarding/paywall patterns | patterns and taste, adapted | copying featured design/assets |
| [Refero](https://refero.design) | inspiration-only | partial | Reference only - no rights to featured work | no | web product screens, agent styles | patterns and taste, adapted | copying featured design/assets |
| [Land-book](https://land-book.com) | inspiration-only | partial | Reference only - no rights to featured work | no | landing structure | patterns and taste, adapted | copying featured design/assets |
| [Lapa Ninja](https://lapa.ninja) | inspiration-only | partial | Reference only - no rights to featured work | no | landing volume research | patterns and taste, adapted | copying featured design/assets |
| [One Page Love](https://onepagelove.com) | inspiration-only | partial | Reference only - no rights to featured work | no | one-scroll narrative | patterns and taste, adapted | copying featured design/assets |
| [Httpster](https://httpster.net) | inspiration-only | true | Reference only - no rights to featured work | no | typographic restraint | patterns and taste, adapted | copying featured design/assets |
| [Collect UI](https://collectui.com) | inspiration-only | true | Reference only - no rights to featured work | no | component-type ideas | patterns and taste, adapted | copying featured design/assets |
| [GSAP](https://gsap.com) | gsap-scroll | true | 100% free incl former Club plugins (2025) | yes | scroll choreography, timelines | default animation choreography engine | hand-rolled easing loops |
| [GSAP Demo Hub](https://demos.gsap.com/explore/) | gsap-scroll | true | GSAP free; demo-code licence not stated | yes | canonical patterns, magnetic buttons, card stacks | pattern reference | assuming every demo licence |
| [Osmo](https://osmo.supply) | gsap-scroll | false | Proprietary subscription; no repackage/redistribute | yes | award interactions, page transitions | technique study in end products | React drop-in expectation (none); bundling source |
| [Annnimate](https://annnimate.com) | gsap-scroll | partial | Proprietary; no resell/redistribute as library | yes | menus, transitions, scroll sections | structural award motion across frameworks | bundling source |
| [Made for Award](https://www.madeforaward.com) | gsap-scroll | partial | Proprietary; no resale/redistribution of source | yes | award heroes, sliders, cursors, transitions | free components in end products | bundling source; template plan inconsistency |
| [Codrops](https://tympanus.net/codrops) | gsap-scroll | true | MIT demos unless stated; assets may differ | yes | learn award techniques, scroll/hover/text effects | technique, rebuilt originally | prototype-grade a11y/perf; per-demo asset licences |
| [Motion Examples](https://motion.dev/examples) | motion-react | partial | Motion MIT; Motion+ examples paid | yes | springs, gestures, layout, scroll | free examples + library API | assuming 450+ all free |
| [ReactDrops](https://reactdrops.dev) | motion-react | true | ReactDrops Component License 1.0 - no redistribution | yes | liquid glass, physics, galleries | effects in end products | labelling MIT; bundling source |
| [Smooothy](https://smooothy.federic.ooo) | motion-react | true | MIT (package metadata) | yes | buttery draggable sliders/carousels | slider engine under WebGL scenes | confusing with smooth-scroll (Lenis) |
| [Three.js Examples](https://threejs.org/examples/) | 3d-webgl | true | MIT code; assets may differ | yes | 3D scenes, particles, post-processing | reference implementations | shipping example assets unchecked |
| [Drei (pmndrs)](https://pmndrs.github.io/drei) | 3d-webgl | true | MIT | yes | Float, Html, controls, materials | ready R3F helpers | calling it examples gallery |
| [Shadertoy](https://www.shadertoy.com) | 3d-webgl | partial | Per-shader; default CC BY-NC-SA 3.0 non-commercial | yes | shader backgrounds, raymarching study | only MIT/CC0/permissive shaders commercially | copying default-licence shaders commercially |
| [Spline Community](https://community.spline.design) | 3d-webgl | partial | Community scenes CC BY 4.0 attribution; code export Pro | no | no-code 3D scenes, hero objects | remix + embed with credit | direct code copy; free watermark |
| [Uiverse](https://uiverse.io) | css-html | partial | MIT elements | yes | buttons, loaders, toggles, cards | micro-interaction snippets | 7,000+ count unverified; repo says 3,000+ |
| [HyperUI](https://hyperui.dev) | tailwind-sections | true | MIT | yes | marketing/app/ecommerce sections | free Tailwind sections | no React versions; Tailwind v3 unsupported |
| [Flowbite](https://flowbite.com) | tailwind-sections | partial | Core MIT; Pro EULA | yes | app UI, modals, tables, dropdowns | core components | labelling whole library MIT |
| [daisyUI](https://daisyui.com) | tailwind-sections | true | MIT | yes | semantic themed components | fast themed UI | copy-paste-only expectation |
| [Preline UI](https://preline.co) | tailwind-sections | partial | Free MIT + Fair Use (no competing products); Pro proprietary | yes | large app/marketing catalogue | free components in end products | building competing library from it |
| [Mamba UI](https://mambaui.com) | tailwind-sections | true | MIT | yes | landing blocks | landing sections | older Tailwind code |
| [Meraki UI](https://merakiui.com) | tailwind-sections | partial | Components MIT; templates proprietary | yes | RTL + dark sections | RTL/dark patterns | template licence |
| [Kometa UI Kit](https://kitwind.io/products/kometa) | tailwind-sections | true | MIT-like except sublicensing/selling; no derivative kits | yes | startup marketing sections | section patterns | plain-MIT claim; ancient Tailwind |
| [TailGrids](https://tailgrids.com) | tailwind-sections | partial | Free core MIT/open-source reported; Pro commercial | yes | SaaS/dashboard blocks | free blocks | Pro bundling |
| [UIdeck](https://uideck.com) | tailwind-sections | partial | Proprietary; free personal use reported | no | landing templates | template reference/purchase | free=commercial assumption |
| [CSS Scan](https://getcssscan.com) | small-effects | partial | Proprietary paid extension; free galleries | yes | inspect/copy live CSS, shadows, buttons | shadow/button examples | calling it component library |
| [CSSButtons.io](https://cssbuttons.io) | small-effects | true | MIT via Uiverse (reported) | yes | buttons | button snippets via Uiverse | listing separately from Uiverse |
| [Neumorphism.io](https://neumorphism.io) | small-effects | true | Source BSD-3; generated CSS licence unstated | yes | soft-UI shadows | generated shadow CSS | claiming generated licence |
| [Glassmorphism.com](https://glassmorphism.com) | small-effects | partial | Licence unknown/unverified | yes | frosted glass panels | glass CSS values | claiming MIT/free-commercial |
| [Haikei](https://haikei.app) | small-effects | true | Proprietary terms; outputs commercial, no credit | yes | waves, blobs, gradients | SVG backgrounds | building similar generator |
| [BGJar](https://bgjar.com) | small-effects | partial | Free CC BY 4.0 attribution; paid removes | yes | geometric SVG backgrounds | backgrounds with attribution | redistribution as-is |
| [SVGBackgrounds](https://www.svgbackgrounds.com) | small-effects | partial | Proprietary; free attribution, paid no attribution | yes | patterns, backgrounds | premium patterns | redistribution without extended licence |
| [Animista](https://animista.net) | small-effects | true | FreeBSD for generated CSS | yes | entrance/attention animations | copy keyframes | dropping FreeBSD notice |
| [Hover.css](https://ianlunn.github.io/Hover) | small-effects | partial | MIT personal/open-source; commercial paid since v2.2.0 | yes | hover effects | hover patterns | free-commercial assumption |
| [CSShake](https://github.com/elrumordelaluz/csshake) | small-effects | true | MIT | yes | shake animations | error/playful shake | reduced-motion handling yourself |
| [Lucide](https://lucide.dev) | icons | true | ISC; Feather-derived MIT | yes | outline UI icons | default icon set | dropping notices; brand icons removed |
| [Iconify](https://iconify.design) | icons | true | Framework MIT; each icon set own licence | yes | any icon set one API | icon search/API | blanket-MIT assumption |
| [Lordicon](https://lordicon.com) | icons | partial | Free with credit; PRO no attribution proprietary | yes | animated icons | animated icon embeds | standalone redistribution |
| [unDraw](https://undraw.co) | illustrations | true | unDraw custom licence, no attribution | no | empty states, onboarding scenes | downloaded illustrations | packs/competing service/AI training |
| [Storyset](https://storyset.com) | illustrations | partial | Freepik: free with attribution; Premium removes | no | customisable scenes | illustrations with attribution | no-attribution free use |
| [LottieFiles](https://lottiefiles.com) | animation-assets | partial | Per-animation; free Lottie Simple License reported | yes | animated illustrations, loaders | JSON/embed per licence | assuming all free commercial |
| [Maxibestof.one](https://maxibestof.one/colors/palettes) | palettes | partial | No palette licence stated; Pro paid | no | colour palettes, section/interaction reference | palette reference data | claiming licence in featured work |

## Free-only shortlist (safest for Creative OS)
shadcn/ui, SmoothUI, Motion Primitives, Animata, Fancy Components, useLayouts, Eldora UI, GSAP + demos, Codrops demos (MIT unless stated), Three.js examples, Drei, HyperUI, daisyUI, Mamba UI, Uiverse elements (MIT), Animista (FreeBSD notice), CSShake, Lucide, Iconify framework (per-set licence), Smooothy, Haikei outputs, unDraw (custom licence).

## Licence bright lines
- Never bundle into redistributed Creative OS: Aceternity, React Bits beyond MIT+Commons-Clause, 21st.dev per-author code, Details.so Vault, Kokonut Pro, Skiper premium, Osmo/Annnimate/MadeForAward/ReactDrops source, Preline (competing-product bar), Kometa derivative kits, Flowbite/TailGrids Pro, UIdeck templates.
- Attribution required: Spline community (CC BY 4.0), Storyset free, BGJar free, SVGBackgrounds free, Lordicon free, Skiper free.
- Non-commercial trap: Shadertoy default CC BY-NC-SA — commercial only if shader states permissive licence.
- Not free-commercial: Hover.css (paid commercial since v2.2.0).
- Unknown licence, do not claim: Glassmorphism.com, Maxibestof palettes, Animate UI (confirm), Neumorphism generated CSS.
- Inspiration sites grant no rights to featured work; adapt patterns, never copy assets/branding.

## Corrections to the shared list
details.so real, details.mo does not resolve. React Bits 220+ not 238; Animata 167; Eldora 55 installable; Iconify 300,000+ not 200,000+; Uiverse 7,000+ unverified (repo 3,000+); CSSButtons.io merged into Uiverse; Kometa at kitwind.io, old Tailwind, not plain MIT; Osmo is Webflow/HTML GSAP, not React, and paid; Motion examples 450+ but many Motion+ paid; Spline community is remix+embed, no direct code copy; unDraw/Storyset are asset downloads, not code; Maxibestof is paid inspiration/palettes, no code.

## Benchmark Traceability

- [DIRECT] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — verified external component source catalogue (checked 2026-12-25; canonical JSON at `registry/component-sources.json`).
