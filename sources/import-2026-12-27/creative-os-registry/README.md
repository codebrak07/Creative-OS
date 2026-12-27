# Creative OS component source registry

`component-sources.json` tells Creative OS which website to take what from:
67 sources verified 2026-12-25, each with category, free status
(`"true"` / `"partial"` / `"false"`), licence, copyable-code flag, tech,
best-for, take, avoid, install method and notes — plus a `routing` object
mapping 35 needs (hero-text-effect, scroll-choreography, webgl-scene,
button, icon, palette, ...) to at most 2 ordered source ids each.

Rule: copyable-code sources only in component routing; inspiration-only
sources are reference, never assets. Never bundle paid, Commons-Clause or
proprietary source into Creative OS — use it in end products under its
licence, or re-implement the pattern in original Creative OS code.

## Drop it into the Creative-OS repo (after Aalekh approves repo edits)

1. Copy `component-sources.json` to `src/registry/component-sources.json`
   in the Creative-OS repo.
2. Export it from the registry entry, e.g. add to `package.json` exports:
   `"./registry/component-sources": "./src/registry/component-sources.json"`
   and re-export from the registry index so the MCP server and agents can
   answer "which website do I take X from?" with the routing table.
3. Ship it in the next release (planned v3.2.0) with a changelog line:
   "Added component source registry: 67 verified free/partial sources with
   licence bright lines and need-based routing."

Human-readable twin: `component-source-registry.md` in the
award_winning_websites skill references (Section 1 studios pointer,
Section 2 inspiration/component, Section 3 copyable-code sources).

Not yet applied to the repo: the cloned repo triggered an execution-risk
check, so repo edits and npm/GitHub publishing still need Aalekh's
explicit approval and sign-in.
