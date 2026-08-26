# Governance

QuranPrompter is initially maintainer-led while architecture and sacred-content safety processes stabilize.

## Principles

- Technical decisions are documented through ADRs.
- Qur’an-content decisions have a stricter review path than ordinary code.
- No single supplier-specific architecture is considered permanent until prototype evidence supports it.
- Contributors should be able to reproduce official hardware from public source files.

## Roles

### Maintainer
May merge ordinary code/docs/hardware contributions and coordinate releases.

### Hardware reviewer
Reviews electrical/mechanical changes with safety, manufacturability and testability implications.

### Content reviewer
Reviews provenance, attribution and content-package metadata.

### Qur’an text reviewer
Specialist review role for any proposed canonical Arabic-corpus change.

## Decisions

Major architectural changes should add or update an ADR under `docs/architecture/decisions/`.
