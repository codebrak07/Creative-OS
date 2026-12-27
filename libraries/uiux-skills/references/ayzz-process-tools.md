# Ayzz — design process and tools workflow

Detail file for `ayzz-complete-archive.md`. Open when running his full process or choosing tools/platform. Labels OBS/LIVE/INF/REC/SELF are defined in the main archive and must not be stripped when reusing a claim. Evidence checked 23 December 2026; captions paraphrased, none reproduced verbatim. Original § numbers kept throughout. Map: §1.3–1.5,§3 `ayzz-evidence-counts.md`; §20 `ayzz-coverage-method.md`; §4.3,§10 `ayzz-components.md`; §5.2–5.13 `ayzz-section-variants.md`; §6 `ayzz-motion-measured.md`; §7–8 `ayzz-texture-depth.md`; §9 `ayzz-colour-type.md`; §11–12 `ayzz-process-tools.md`; §13,§17–18 `ayzz-business-blueprint.md`; §14–16 `ayzz-projects-chronology.md`.

## 11. Design process

### 11.1 Consolidated start-to-end process (OBS)

Merged from Two26, Evermark, skincare, coffee, logistics, Taurus Arena,
and how-these-are-built walkthroughs:

1. **Understand before designing.** What the brand is, what the website
   must achieve, what the user must do. Discovery questions: what do you
   do, who is it for, why should they care, who are you competing with.
   Personality questionnaire where branding is included (Evermark
   adjectives: confident, reliable, international, professional,
   precise). Audience/user-type mapping where segments differ.
2. **Audit redesigns for conversion leaks.** Text-block hero, glitchy
   interaction, no CTA, weak case studies, referral visitors losing
   trust. Diagnose before redesigning (§16 checklist).
3. **Competitor matrix and gap.** Everyone looks the same, so find the
   memorable angle. AI builders may be tested first as a foil; human
   research wins in his narrative.
4. **Sitemap first for conversion.** Pages/sections in Figma/FigJam,
   decided by what deserves homepage attention. Client approval before
   wireframes/design where possible; the Relume workflow (§12.5) keeps
   the same approval gates.
5. **Moodboards, often three directions.** Design styles to choose from
   plus the client's own inspiration where needed. Clients choose
   visually what they cannot articulate as premium or modern. Taurus
   Arena: three directions, client picked the premium/easy-to-read
   blend. Skipped when branding already defined personality (Evermark).
   Moodboard mentions: 61 inspected, 60 in 2026.
6. **Brand system.** Logo sketches on paper to Illustrator refinement,
   colour enhancement from existing brand, type selection, guidelines
   with palette (HEX/CMYK) and specimen. Client assets — founders
   illustration, squiggle stroke, cats, candlestick motif, pixel grid —
   incorporated as the repeatable device (§4.3).
7. **Design homepage story first, then inner pages.** Hero, proof,
   work/services, testimonials, FAQ, CTA; then services, divisions,
   catalog, tracking, contact, case studies. Decide 3D versus 2D and
   where motion adds value at this stage, not after build.
8. **Motion prototype.** Figma Smart Animate/custom curves, Figma
   Motion, or After Effects. One prototype serves three jobs: client
   sees behaviour, portfolio/social showcase, developer reference
   without explaining every animation. Animated prototype recorded and
   sent to client/developer as the motion spec.
9. **Build by platform rule.** Webflow for most agency sites, Framer for
   landing pages with full client control, Shopify for e-commerce,
   custom React for complex interaction/content control. Layer GSAP
   ScrollTrigger/SplitText/DrawSVG, Lenis, Barba where used (§12).
10. **Integrate and prove responsive.** Forms, CRM, tracking (Evermark
    plus Odoo order tracking). Responsive phone demo as proof in the
    showcase itself: animated does not mean unresponsive. CALMM
    supplement example shows loading capsule, floating-island hero
    product, ingredient grid, identical animations on mobile.
11. **Launch proof loop.** Case-study reel/carousel, awards submission,
    testimonial, referral-trust asset.

Paper sketching/wireframes still opens several 2026 cases; wireframing
mentions are 8 of 38 total in 2023 foundations, but sketch-first logo
and layout work persists inside agency cases.

### 11.2 Anti-romantic UX position

- OBS: The full textbook UX cycle — research, surveys, personas,
  wireframes, usability testing — almost never happens with real
  service clients because of time, budget, and awareness. Clear CTAs,
  strong messaging, smart hierarchy, clean layout, and solid standard
  UI/UX rules matter more. Heavier research belongs to product
  companies with dedicated researchers. Service-based versus
  product-based business is the frame.
- INF/REC: Do not prescribe research theatre as his method, and do not
  use his position as an excuse to skip evidence where a product
  genuinely needs it. His pipeline is discovery questions plus sitemap
  plus moodboard plus hierarchy/conversion design. Research-before-
  pixels mentions: 72 inspected, 66 in 2026 — research means competitor
  matrix and brief clarity, not a research department.

### 11.3 Designed backwards for animation

- OBS: Finish the static design first, duplicate the frame, move
  elements to before states (off-frame, opacity 0, smaller, rotated),
  let Smart Animate/GSAP interpolate. Reinforced by Smart Animate (39),
  custom curves (26), and Figma Motion (17) mention counts.
- INF: This is why motion feels composed: every animation has a designed
  end state and a deliberate start state. Decorating a finished page
  with generic fade-ups is the opposite method and reads as such.

### 11.4 Design the hero five times

- OBS: Explicit agency saying: if the hero section has not been
  designed five times, experimentation is insufficient. Same
  content/product, different layout, CTA, hierarchy, poster-like
  compositions. When stuck, study award sites and strong heroes, then
  experiment again.
- INF: Five heroes is a divergence quota, not five colour swaps. Vary
  focal object, type scale, proof placement, CTA hierarchy, and depth
  structure. Choose by focal-point clarity and headline specificity,
  the same criteria he uses in critiques.

### 11.5 Inspiration hierarchy and copy-to-learn

- OBS earlier advice: screenshot a design you admire and recreate it
  detail by detail — font, alignment, spacing — to learn.
- OBS later refinement: intermediate designers stay intermediate because
  Dribbble/Behance feeds are full of intermediate work. Take inspiration
  from live award sites, curated live-site galleries, and larger
  studios' client work instead. If using Dribbble/Behance, follow agency
  profiles, not personal ones. He reports controlling an intern's
  inspiration sources produced visible improvement within a month
  (SELF for the intern result).
- OBS: One-variable demonstrations are the teaching method: same layout
  and palette, different colour application (60-30-10); same screen,
  default versus soft shadow; same brief, AI builder versus human
  process. The contrast is the lesson.
- OBS: Iteration over perfection, daily practice, challenge series as
  the skill-acquisition model. Day-N series mentions: 54 total (2024:
  22 · 2025: 15 · 2026: 12); the 30-days tutorial pattern is the 2024
  engine.
- REC: Copy-to-learn stays in the practice file. Shipped work copies the
  system and invents the device (§4.2); it does not ship another
  studio's hero with colours changed.

### 11.6 AI workflow inside the process

- OBS: One-prompt AI websites look sloppy/generic and clients reject
  them. Component-library copy-paste sites look duplicated and erode
  trust for serious brands. AI is for structure, assets, and speed
  inside a directed process, not for creative direction.
- OBS structured workflow: brand guidelines plus moodboard first, then
  detailed prompt (product, audience, tone), Relume for sitemap, edit
  structure, wireframes with chosen templates, client approval, style
  guide (colour/type/UI), client approval, refine in Figma. AI provides
  structure; designer controls customisation, branding, polish.
- OBS: Figma prototyping handles roughly 70–80% of web animation;
  shaders and complex effects still need code. Newer workflow adds
  copy-paste animation component libraries as inspiration/adaptation
  starting points for developers, explicitly not exact-section copying.
- OBS: AI coding/component tools eliminate weak/template designers, not
  skilled ones. Startups launch with AI/templates first, then hire
  agencies when revenue and brand uniqueness matter. An April 2026 GSAP
  controversy post reinforces craft attribution over AI hype:
  impressive animated sites are built by talented designers, not
  generated in minutes.
- OBS: Asset expansion is the other sanctioned AI use: one product photo
  expanded into colourways, lifestyle scenes, and loops, then design
  around the system (§7.8). AI tool mentions are in §12.5.


---

---

## 12. Tools workflow

Mention counts: combined inspected mentions of 746, with caption count in
brackets where different. Mentions measure presence in content, not
production dependence; resource-list mentions are recommendations, not
stack proof. Label each tool accordingly.

### 12.1 Core design and build

| Tool | Mentions | Role evidenced | Label |
|---|---:|---|---|
| Figma | 355 [caption 337 word-boundary] | Design, prototyping, proposals, presentations, welcome docs | OBS core |
| Smart Animate | 39 | Backwards-designed motion prototype (§11.3) | OBS core |
| Figma Motion | 17, all 2026 | Keyframes/timeline, award-style homepage build, loader recreation | OBS 2026 |
| FigJam | 7 | Sitemap and structure work | OBS |
| Illustrator | 21 | Logo refinement after paper sketches | OBS |
| Photoshop | 34 | Asset/product image work | OBS |
| After Effects | 11 | Motion when Figma prototyping is not enough | OBS |
| Webflow | 21 [caption 9] | Most agency sites, animations, client control; Two26/Evermark shipped | OBS/LIVE core |
| Framer | 22 [caption 13] | Landing pages with full client control | OBS |
| GSAP | 22 [caption 14 word / 19 substring, all 2026] | ScrollTrigger, SplitText, DrawSVG production motion | OBS/LIVE core |
| Lenis | 4 | Smooth scroll; Two26 values in §6.2 | OBS/LIVE |
| Barba | 2 | Page transitions, choreography not evidenced | OBS named |
| Shopify | 11 | E-commerce platform rule | OBS |
| React | 11 | Custom complex interaction/content control | OBS |
| Next.js | 2 | Named rarely; code-first equivalent is INF | OBS rare |
| WordPress | 0 | Absent from inspected content | OBS absence |
| Tailwind | 0 | Absent from inspected content | OBS absence |

- OBS: GSAP plugin evidence on Two26: SplitText, ScrollTrigger,
  DrawSVG used; MotionPath, CustomEase, CustomBounce loaded but unused
  (LIVE/teardown). ScrollTrigger drives services-line scrub and section
  reveals; SplitText drives headline/footer letter work; DrawSVG drives
  ribbons, strokes, and the services line.
- REC: Load only plugins actually called. Check current GSAP licensing
  before commercial use of historically club plugins. Unused-library
  weight is a named performance pitfall (§18.4).

### 12.2 Motion and 3D resources he recommends

| Resource | Mentions | Evidenced role |
|---|---:|---|
| Spline | 11 | 3D website animations, recommended toolbox |
| Lottie / LottieFiles | 11 | Animated icons |
| Rive | 6 | 2D interactive animation |
| Shader Gradient | 5 | Animated gradients |
| Unicorn Studio | 1 | WebGL effects, later resource lists |
| Blender | 3, caption only | Not evidenced as production stack |
| Tripo | 1 | Image-to-3D workflow, 3.52M views (§8.6) |
| Origami Studio, Phase | Named in lists | Prototyping / 2D, recommendation level |
| Icons8 / Iconscout | Named in lists | Animated illustrations/icons |

- OBS: Free-animation-resources posts (July 2025: 31,628 likes,
  1,129,819 views; September 2025 WebGL/prototyping list) bundle Spline,
  Rive, Shader Gradient, Lottie, Unicorn, Origami, and Phase as a
  toolbox. Recommendation is not shipped-stack proof.
- INF: Choose by decision rule (§8.6), not by list membership. Spline
  for orbitable product, Unicorn/shader for atmosphere, Lottie/Rive for
  micro-animation, Tripo for fast image-to-3D, fake 2D by default.

### 12.3 Plugins, extensions, inspiration sources

- OBS: The word plugin appears in 59 inspected items (2024 peak: 28).
  Named examples are mostly one-off tutorial aids — bento-grid maker,
  beautiful-shadows, design-system/identity generator, pointer-tracking
  file, icon sets. Plugins are teaching shortcuts, not a fixed
  production stack.
- OBS: Chrome extensions are a recurring resource format: font
  identifier, mobile simulator, full-page capture.
- OBS inspiration sources by mentions: Awwwards 51, Pinterest 17,
  Fontshare 5, Freepik 10, Unsplash 7. Dribbble 79 combined and Behance
  73 combined are mostly caption hashtags (§1.4); his 2026 doctrine
  ranks live award sites and big-studio client work above those feeds
  (§11.5). Muzli is named for trends in agency-operations lists.

### 12.4 Agency operations stack

OBS from repeated top-10-tools format, 2026:

- Notion: single system for agency, projects, leads, SOPs, onboarding,
  timelines.
- Loom/Komodo: async client walkthroughs to save meeting hours.
- Cal/Calendly booking links: remove scheduling friction; minimum-price
  filter on the booking page qualifies leads (§13.3).
- Google Calendar: scheduling.
- Wise plus Payoneer: international payments, with the explicit rule
  never rely on one payment platform.
- ChatGPT: brainstorming/research in operations lists.
- Figma beyond design: proposals, presentations, welcome docs.
- Phone–PC file-transfer tool: asset movement.
- After Effects: motion overflow beyond Figma.
- Hiring/team mentions jump in 2026 (44 of 53), consistent with agency
  formalisation; talent sourced from design platforms.

### 12.5 AI tools and the Relume workflow

| Tool | Mentions | Evidenced role |
|---|---:|---|
| Claude | 25, all 2026 | AI workflow content; exact production role varies by post |
| ChatGPT | 10 | Brainstorming/research, operations lists |
| Lovable | 8, all 2026 | Usually the foil: AI builder tested against human process |
| Higgsfield | 3 | Asset generation demos |
| Blink | 2 | Asset/builder demos |
| Tripo | 1 | Image-to-3D (§8.6) |
| Relume | Named in workflow | Sitemap to wireframe to style guide with approval gates (§11.6) |
| Instories, Lovart, Pippit, Skywork | Single mentions | Sponsored/demo-reading asset generators, not stack |

- OBS: AI as a word: 167 combined mentions, 121 in captions. The volume
  is 2026 agency-era positioning (AI-versus-human claims, structured AI
  workflow), not evidence that shipped sites are AI-generated.
- INF: Encode AI as structure and asset expansion inside approval gates.
  Never encode one-prompt generation or copied components as his method
  for serious brands.

### 12.6 Platform decision summary

| Situation | Platform | Motion layer | Label |
|---|---|---|---|
| Agency/marketing site, animations, client editing | Webflow | GSAP ScrollTrigger/SplitText/DrawSVG + Lenis, Barba if transitions needed | OBS/LIVE |
| Landing page, full client control, lighter motion | Framer | Built-in reveals + one custom moment | OBS |
| E-commerce | Shopify | Custom sections, variant theatre, product media | OBS |
| Complex interaction / content control | Custom React | GSAP + Lenis, Three.js/Spline only for true 3D | OBS rule, INF detail |
| Content-heavy code-first equivalent | Astro/Next.js + CMS | Same GSAP/Lenis layer | INF/REC, not his evidenced default |

---

## Benchmark Traceability

- [SECONDARY] Import provenance: creative-os-uiux-skills.zip (SHA-256: 486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67) — derived from third-party @ayzz.thedesigner post/reel analysis (labelled OBS/LIVE/INF/REC/SELF in source).
