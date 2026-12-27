# Creative OS

[![npm version](https://img.shields.io/npm/v/@creative-os/core.svg)](https://www.npmjs.com/package/@creative-os/core)
[![npm downloads](https://img.shields.io/npm/dt/@creative-os/core.svg)](https://www.npmjs.com/package/@creative-os/core)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/codebrak07/Creative-OS/blob/main/LICENSE)

**Obsidian-first. Single accent. Typography as structure. Space as premium.**

Creative OS is a design and engineering framework for building Awwwards-tier interfaces without generic, template-driven UI: design tokens, components, layout patterns, motion systems, review rubrics, and agent skills — structured so both humans and AI coding agents can load exactly what a task needs, nothing more.

## Install

```bash
npm install @creative-os/core
# or: pnpm add @creative-os/core · yarn add @creative-os/core · bun add @creative-os/core
```

Requires Node.js >= 18.

## Quick start

Design tokens are the entry point:

```js
// Tokens as JS
import tokens from "@creative-os/core";

// Tokens as CSS custom properties
import "@creative-os/core/tokens.css";

// Raw token JSON
import tokenJson from "@creative-os/core/tokens.json";
```

Components, patterns, benchmarks, and the component-source registry are exposed as subpath exports:

```js
import sources from "@creative-os/core/registry/component-sources";
```

```text
@creative-os/core                     tokens (JS)
@creative-os/core/tokens.css          tokens (CSS)
@creative-os/core/tokens.json         tokens (JSON)
@creative-os/core/components/*        components
@creative-os/core/patterns            layout patterns index
@creative-os/core/benchmarks          benchmark index
@creative-os/core/registry            registry index
@creative-os/core/registry/component-sources
@creative-os/core/mcp                 MCP server
```

## Design philosophy

- **Obsidian-first** — dark canvas by default, warm ivory text.
- **Single accent** — one accent color, under 5% of any surface.
- **Typography as structure** — display type set with `clamp()`, mono labels for metadata.
- **Space as premium** — generous spacing is the luxury signal, not decoration.
- **Metadata-driven** — every system file carries traceability to the benchmark or analysis behind it.

## What's inside

| Folder | What it holds |
| --- | --- |
| `tokens/` | Design tokens (JSON, CSS, JS) |
| `components/` | UI components (JSX + CSS modules) |
| `patterns/` | Layout pattern index |
| `benchmarks/` | Awwwards/agency benchmark index |
| `registry/` | Component registry + `component-sources.json` |
| `design/` | Color, typography, and design systems |
| `motion/` | Motion system + animation library |
| `interaction/` | Interaction design rules |
| `libraries/` | Layout patterns + UI/UX skills (below) |
| `review/` | Awwwards evaluation, jury simulator, bounded critique |
| `systems/` | Component and engineering systems |
| `strategy/` | Product/design strategy docs |
| `prompts/` | Agent prompt library |
| `creative-os-mcp/` | MCP server (`creative-os` / `creative-os-mcp` bin) |

Start at [`00_CREATIVE_OS_INDEX.md`](https://github.com/codebrak07/Creative-OS/blob/main/00_CREATIVE_OS_INDEX.md) — it maps every system and says what to load for which task.

## New in 3.2 — UI/UX skills pack

Version 3.2 adds an analysis pack built from studying top UI/UX artists and Awwwards-winning websites:

- **`libraries/uiux-skills/`** — award-winning-websites skill with 60 reference docs: motion recipes, hero/scroll systems, typography and color playbooks, creator and site deep-dives.
- **`registry/component-sources.json`** — 67 component sources routed across 35 needs (max 2 sources per need), so agents pick proven components instead of inventing them.
- **`review/bounded-website-critique/`** — structured website critique capped at 3 rounds, with honest evidence-based scoring.

These are **load-on-demand**: pull them in for website and UI/UX tasks, not on every task. The index registers exactly when.

## For AI agents

- Entry point: `00_CREATIVE_OS_INDEX.md`.
- Agent rule files ship in the package: `.antigravityrules`, `.claudecoderules`, `.cursorrules`, `.windsurfrules`.
- MCP server: run `creative-os` (or `creative-os-mcp`) from the package bin.
- Load discipline: index first, then only the systems the task touches. The UI/UX pack and master briefs are on-demand, never always-load.

## Scripts

```bash
npm run build    # build the MCP server
npm run audit    # QA audit over components
npm run verify   # benchmark traceability check
npm run perf     # performance check over components
```

## Full documentation

This README is the short version. The complete documentation lives in the repository:

- Repository: https://github.com/codebrak07/Creative-OS
- Full README: https://github.com/codebrak07/Creative-OS/blob/main/docs/README-FULL-v3.2.md
- Issues: https://github.com/codebrak07/Creative-OS/issues

## License

MIT © codebrak07 (Aalekh Maheshwari)
