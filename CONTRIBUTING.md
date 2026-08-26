# Contributing to QuranPrompter

Thank you for helping build an open, repairable, offline Qur’an appliance.

## Before contributing

Read:

1. `docs/product/requirements.md`
2. `docs/architecture/system-architecture.md`
3. `docs/quran-content/content-policy.md`
4. the relevant area document for your contribution.

## Contribution lanes

See `docs/contributing/contribution-lanes.md`.

## Pull request expectations

### Firmware/software PRs

Include:

- what changed and why,
- tests or reproducible verification,
- memory/power implications when relevant,
- hardware assumptions,
- screenshots for projected UI changes.

### Hardware/electronics PRs

Include:

- editable source files,
- PDF schematic/export as convenience,
- BOM impact,
- ERC/DRC results where applicable,
- photos or renders if physically tested,
- known unvalidated assumptions.

### CAD/mechanical PRs

Include:

- editable source CAD,
- STEP export,
- STL/3MF where printable,
- dimensional drawing,
- internal-clearance impact,
- manufacturing/process assumptions.

### Content PRs

Every new text, translation, audio or timing source must include:

- source URL/publisher,
- exact edition/version where known,
- license/redistribution status,
- attribution requirements,
- checksum,
- provenance manifest,
- validation output.

### Arabic Qur’an text changes

Do **not** casually modify the canonical Arabic corpus in a normal PR.

Such changes require the workflow in `docs/quran-content/arabic-text-review.md`, including source evidence, generated diff, integrity checks and specialist review.

## Keep concept and validated claims separate

Use these terms:

- `TARGET` — desired engineering outcome.
- `ASSUMPTION` — plausible but unverified.
- `MEASURED` — obtained from a physical or repeatable software test.
- `CONFIRMED` — supplier/document/source-backed fact.

Do not convert a target into a product claim without evidence.

## Style

- Prefer simple embedded architecture over unnecessary abstraction.
- Core operation must remain offline.
- Avoid introducing mandatory accounts/network services.
- Accessibility and repairability are product requirements, not optional polish.
- Avoid logging or analytics that conflict with the privacy model.

## Development setup

### Simulator

```bash
cd simulator
python3 -m http.server 8000
```

### Content tools

```bash
python3 tools/qpack-validator/validate_manifest.py content/samples/example-reciter/manifest.json
```

### Firmware

The firmware folder begins as a platform-neutral scaffold. The first hardware milestone should choose and document the embedded build system in an ADR.

## Issue labels

Suggested labels are documented in `.github/labels.yml`.

## Code of conduct

See `CODE_OF_CONDUCT.md`.
