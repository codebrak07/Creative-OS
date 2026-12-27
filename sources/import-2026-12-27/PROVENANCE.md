# Import Provenance — 2026-12-27

- **Archive:** `creative-os-uiux-skills.zip`
- **Size:** `4,447,740` bytes
- **SHA-256:** `486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67`
- **Source URL:** `https://drive.google.com/uc?id=1iAFyrarsPgAUHG8TYtXcON9Qjs6wvUY7&export=download`
- **Staging path (outside Creative OS):** `/Users/brak/Downloads/creative-os-import-2026-12-27/`
- **Extracted path:** `/Users/brak/Downloads/creative-os-import-2026-12-27/extracted/creative-os-uiux-skills/`
- **Backup path:** `/Users/brak/Desktop/help ide/creative-os-backup-2026-12-27-2138` (3,928 files)

## Reconciliation (214 total import files — all inside Creative OS)
- **Promoted (canonical homes, 65 files):**
  - `registry/component-sources.json` (1)
  - `libraries/uiux-skills/` (`SKILL.md`, `skill.yaml`, + 60 promoted references = 62)
  - `review/bounded-website-critique/` (`SKILL.md`, `skill.yaml` = 2)
- **Sources/Archive (`sources/import-2026-12-27/`, 149 files):**
  - Non-promoted active/meta docs (11): `00-UIUX-MASTER.md` (`11,379` bytes; load-on-website/UIUX-task only), `manifest.json`, `README-FEED-TO-CREATIVE-OS.md`, `creative-os-registry/ATTRIBUTION.md`, `creative-os-registry/README.md`, `creative-os.md`, `ayzz-colour-type.md`, `critique-loop.md`, `ayzz-analysis/awwwards-notes.md`, `ayzz-analysis/coverage.md`, `ayzz-analysis/deepening-notes.md`
  - `raw-archive/` (138, evidence only): `ayzz-analysis/raw/*` (41), `ayzz-analysis/raw2/*` (57), `ayzz-analysis/*.py` (8), `ayzz-analysis/*.json` + `analyze2.txt` (6), 24 HTTP-429 incomplete creator stubs + `creators-synthesis-3.md` (25), and byte-identical archive copy of `references/component-sources.json` (1)
- **Sum check:** `65 + 149 = 214` (all inside Creative OS; `~/Downloads/creative-os-import-2026-12-27/` is a spare copy only).

## Conflict Resolutions (Approved 2026-12-27)
1. **Color:** Obsidian-first + `<5%` accent remains default (`design/10_COLOR_SYSTEM.md`). 60-30-10 is opt-in only.
2. **Typography / Tokens:** `tokens/35_DESIGN_TOKENS.json` untouched. `0.88–0.94` leading is an optional hero override note only.
3. **Component Registry:** `component-sources.json` placed in `registry/` (matching repo layout); existing `components/` stays default.
4. **Critique Loop:** Capped at **3 rounds** by default (`review/bounded-website-critique/SKILL.md`); extra rounds require explicit user approval.
