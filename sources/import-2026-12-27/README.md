# Import Archive — `sources/import-2026-12-27/`

## Provenance
- **Archive:** `creative-os-uiux-skills.zip`
- **Size:** `4,447,740` bytes
- **SHA-256:** `486bf8178829dc0c7e59a48284e05c50d8a71997283c8a1ce1b4750f44d82b67`
- **Import Date:** `2026-12-27`
- **Spare Staging Copy:** `~/Downloads/creative-os-import-2026-12-27/` (everything is archived inside Creative OS; Downloads is only a spare copy)

## Contents
- **Non-promoted reference docs (11 files):**
  - `00-UIUX-MASTER.md` (`11,379` bytes — load on website/UI-UX tasks only, NOT always-load)
  - `manifest.json`, `README-FEED-TO-CREATIVE-OS.md`, `creative-os-registry/ATTRIBUTION.md`, `creative-os-registry/README.md`
  - `skills/award_winning_websites/references/`: `creative-os.md`, `ayzz-colour-type.md`, `critique-loop.md`
  - `ayzz-analysis/`: `awwwards-notes.md`, `coverage.md`, `deepening-notes.md`
- **`raw-archive/` (138 files — evidence only, NOT active docs):**
  - `ayzz-analysis/raw/` (41 JSON files), `ayzz-analysis/raw2/` (57 JSON files)
  - `ayzz-analysis/` root data: `all-posts.json`, `pagination-summary.json`, `records.json`, `selected-media.json`, `understanding-log.json`, `analyze2.txt` (6 files)
  - `ayzz-analysis/` Python scripts (8 `.py` files: `analyze1.py`, `analyze2.py`, `analyze3.py`, `analyze_understanding.py`, `digest.py`, `fetch_understanding.py`, `paginate.py`, `select_media.py`)
  - `skills/award_winning_websites/references/`:
    - **24 incomplete creator stubs (`creator-*.md`)** + `creators-synthesis-3.md`
    - `component-sources.json` (byte-identical archive copy of promoted `registry/component-sources.json`, SHA-256 `1cb05e9c0bb12480b8860f24cce5543a55e6a9ceb4d594153ad3b0c62f94bcdf`)

## Usage & Safety Rules
- **Evidence only:** `raw-archive/` is **NOT** auto-loaded by `00_CREATIVE_OS_INDEX.md`. Agents should search it only on demand when verifying raw evidence.
- **24 incomplete creator files:** These hit **HTTP 429 (0 posts)** during the original scrape. **Do not cite them as analysed.** They are preserved solely for re-scraping later.
- **Python scripts:** Kept solely for future re-scraping/analysis reference. **Do NOT execute any `.py` script without explicit user approval.**
- **npm exclusion:** `sources/` is excluded from the `@creative-os/core` npm package (`package.json` `"files"` allowlist).
