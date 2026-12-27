# Creative OS UI/UX Skills Pack

Prepared for Aalekh Maheshwari on 25 December 2026.
Feed this whole folder into Creative OS. It contains the complete UI/UX
knowledge BRAK built by analysing @ayzz.thedesigner's work, 19 Awwwards
winners, component libraries, and real website builds with Aalekh.

## What is inside
- `00-UIUX-MASTER.md` — the distilled master: every UI/UX lesson in one
  file. Start here, and load this first in any agent context.
- `skills/award_winning_websites/` — the full skill: SKILL.md plus 40+
  reference files, 10,600+ lines. Ayzz complete archive, measured motion,
  texture/depth/3D, colour/type, components, section variants, Awwwards
  winner deep-dives, 30 topic playbooks, motion recipes, QA rubric,
  critique loop, and the Creative OS integration reference.
- `skills/bounded_website_critique/` — the critique loop: score every
  feature like an Awwwards jury, improve, re-critique, honest capped score.
- `ayzz-analysis/` — the raw evidence: all analysed Ayzz posts, per-post
  understanding records, selected media, and analysis scripts/outputs.
- `manifest.json` — machine-readable index of every file in this pack.

## How to feed it into Creative OS
1. Copy `skills/award_winning_websites/references/` into Creative OS under
   `libraries/uiux-skills/` (or ingest as MCP knowledge documents).
2. Map the references to Creative OS modules:
   - design/ ← design-system, ayzz-colour-type, texture-depth-3d, ayzz-texture-depth
   - motion/ ← motion-recipes*, ayzz-motion-measured
   - components/ ← components-library, components-detail-*, ayzz-components
   - layout/patterns ← layout-sections, ayzz-section-variants, topic-playbooks*
   - review/ ← qa-rubric, critique-loop, awwwards-patterns-and-failure-modes
   - strategy/ ← ayzz-business-blueprint, copy-conversion, process-workflow
3. Register `00-UIUX-MASTER.md` as the always-loaded summary so agents get
   the full system in one read, then pull references only when needed.
   This keeps token cost O(1) per task instead of re-reading everything.
4. Use `ayzz-analysis/` as evidence and examples, not as instructions.
   Credit @ayzz.thedesigner as the studied reference where you publish
   derived analysis, and keep the raw post data out of the public npm
   package unless you have the rights to redistribute it.

## Licence note
The skills and master file in this pack were written for Aalekh and are his
to use in Creative OS. The Ayzz raw analysis describes a third party's
public work; treat it as research evidence, not as content to republish.

## Component source registry (added 25 Dec 2026)
- `creative-os-registry/component-sources.json` — 67 verified component/
  inspiration sources with licence, copyable-code flag, take/avoid and
  need-based routing (max 2 sources per need). Drop into the Creative-OS
  repo at `src/registry/component-sources.json` and export it (see
  `creative-os-registry/README.md`). Human twin:
  `skills/award_winning_websites/references/component-source-registry.md`.
  Map to Creative OS module: registry/ + components/ + motion/.
