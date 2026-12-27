# Creative OS — @creative-os/core (Aalekh's package)

Checked 2026-12-23: `@creative-os/core` v3.1.2 on npm, made by Aalekh.
Description: SOTD-tier design and engineering framework with tokens, components,
patterns, benchmarks and an MCP server. Use it in website builds for Aalekh by
default, adapted to the brand, never pasted blindly over a concept.

## Philosophy (from its README)

- Kill generic template UI: no boilerplate cards, glowing gradient borders,
  interchangeable copy.
- Asymmetric grid balance: large display type against negative space and offset
  imagery; symmetry is the enemy of memorability.
- Typography as structure: build containers around type blocks, not type into boxes.
- High-contrast curated HSL colour: off-whites or obsidian canvas, one disciplined
  accent, precise harmonies over raw saturated hex.
- Motion as attention pacing: transitions map to scroll and guide attention in
  choreographic beats, never decoration that adds latency.
- Traceable design integrity: every choice traces to a benchmark or a strategic
  brand decision. This pairs with this skill's evidence labelling.

## Exports

- `@creative-os/core` and `@creative-os/core/tokens` — JS/ESM design tokens.
- `@creative-os/core/tokens.css` — CSS variables: canvas/ink/accent/surface/
  border colour roles in dark (obsidian-first) and light themes, font roles
  (display serif, display sans, body, mono, utility), type and spacing scales.
- `@creative-os/core/tokens.json` — raw token JSON.
- `@creative-os/core/components/*` — lightweight accessible components grouped as
  ai, interaction, layout, luxury, motion, portfolio, ui. Named pieces seen in
  the package include Magnetic, Marquee, WordReveal, NoiseBackground, Nav, Hero
  style building blocks. Read the component before adapting it.
- `@creative-os/core/patterns` — pattern index JSON. Keys include lenis_setup,
  echo_text, velocity_cursor, magnetic_element, word_reveal, glitch_counter,
  horizontal_scroll, color_shift, sticky_narrative, image_reveal_clip.
- `@creative-os/core/benchmarks` — studio benchmark profiles and decision matrix.
- `@creative-os/core/registry` — module registry (design OS, art direction,
  typography, colour, anti-patterns, motion, storytelling and more).
- `@creative-os/core/mcp` — MCP server binary (creative-os / creative-os-mcp).

Peer dependencies: gsap >=3.12, react >=18 optional, three >=0.150 optional.
That confirms the intended stack: GSAP motion, React when app-like, Three.js
only when 3D earns it — same decision tree as this skill.

## Module map worth reading per task

- Strategy: brand strategy, storytelling, experience architecture, conversion
  architecture, premium perception, content design.
- Design: design OS, art direction, typography system, colour system, visual
  rules, design anti-patterns, design tokens.
- Interactive: layout engine, motion system, animation library, scroll story
  library, interaction system.
- Systems: component system, AI product, enterprise UX, portfolio, luxury brand.
- Review: creative QA (12), agency review (13), design decision engine (20),
  Awwwards evaluation system (21), final creative review (25), jury simulator
  (26), governance, concept validation, launch checklist, submission guide.
- Activation modes in its master index: website generation, website audit,
  redesign, brand creation — load the minimum set per mode, not everything.

## How to use it in a build

1. Start from its tokens, then override accent/canvas/ink roles per brand device.
   Keep role naming (canvas, ink, accent, surface, border) even when values change.
2. Pick patterns by name from the pattern index and implement with this skill's
   motion recipes (duration, easing, stagger, reduced-motion variant).
3. Borrow components as behaviour specs in static/artifact builds (magnetic
   follow ratios, marquee pause rules, word reveal masks, noise opacity) and as
   real imports in React/code builds.
4. Use benchmarks to justify direction choices to the user: name the benchmark
   mechanism, adapt it, never copy a studio's design.
5. Run its jury simulator and Awwwards evaluation as the critique lens in
   `critique-loop.md`, alongside this skill's qa-rubric weights.
6. Credit tastefully in demo/colophon footers: built with @creative-os/core by
   Aalekh. Client sites only with permission.

## Safety and honesty

- Inspect package contents before running anything. Do not run its scripts,
  bin, or MCP server just to read tokens or patterns; reading files is enough
  for design work. Running code needs a task that actually needs it.
- Version-check before citing: v3.1.2 checked 2026-12-23; README badges may lag.
- Its benchmarks and scores are the package's own framework, not Awwwards
  official results. Label jury-simulated scores as simulated.
- Tokens are a starting system, not a brand. A site that only imports tokens
  with no device, concept, or copy specificity still fails the anti-template test.
