# Product Requirements

## 1. Product definition

QuranPrompter is a compact dedicated appliance that plays Qur’an recitation while projecting synchronized Arabic, transliteration and/or translation onto a wall.

## 2. Functional requirements

### PR-001 Offline operation — MUST
All essential functionality must operate with no network connection after content is installed.

### PR-002 Immediate playback — MUST
A user must be able to power on and start/resume Qur’an playback with one primary control.

### PR-003 Wall projection — MUST
Reference design projects forward toward a wall or screen from ordinary table/shelf placement.

### PR-004 Arabic display — MUST
Correct RTL Arabic rendering with Qur’anic diacritics and marks supported by the selected corpus/font.

### PR-005 Translation — MUST
At least one attributable translation architecture; user can enable/disable it.

### PR-006 Transliteration — SHOULD
User can enable/disable transliteration independently.

### PR-007 Synchronized advancement — MUST
Projected text advances with recitation at minimum at āyah boundaries.

### PR-008 Phrase/word highlighting — SHOULD
Architecture must support reciter-specific phrase/word timings even if V1 ships with āyah-level timing.

### PR-009 Audio-only mode — MUST
Projection can be disabled while all playback/navigation remains usable.

### PR-010 Physical navigation — MUST
Core functions cannot require touchscreens or phones.

### PR-011 Spoken feedback — MUST
Device can speak concise state/help prompts through its speaker.

### PR-012 Quiet guidance — MUST
Spoken feedback can be reduced or disabled so it does not constantly interrupt recitation.

### PR-013 Help — MUST
Contextual help available without internet.

### PR-014 Repeat — MUST
Repeat current āyah; configurable count required.

### PR-015 Range repeat — SHOULD
Repeat selected sequence of āyāt.

### PR-016 Resume — MUST
Persist last location, reciter, text mode, volume, projection state, brightness and repeat state where appropriate.

### PR-017 Bookmarks — SHOULD
Store multiple local bookmarks.

### PR-018 Multiple reciters — SHOULD
Storage/content architecture supports multiple full recitations.

### PR-019 Multiple translations — MUST architecture / SHOULD factory content
Translation packs are modular and attributable.

### PR-020 USB update — MUST
Firmware/content can be updated without network access.

### PR-021 Recovery — SHOULD
Failed update must not unnecessarily brick device.

### PR-022 Content integrity — MUST
Arabic corpus and official packs verified by hashes; release bundles should support signatures.

## 3. Physical requirements

| ID | Requirement | Reference target |
|---|---|---|
| ME-001 | Pocketable enclosure | ~72×72×36 mm Core |
| ME-002 | Weight | <170 g Core |
| ME-003 | Projector orientation | forward / slightly raised |
| ME-004 | Manual focus | preferred V1 |
| ME-005 | Speaker | ~3 W mono |
| ME-006 | Battery | 4,000–5,000 mAh Core |
| ME-007 | Charging | USB-C |
| ME-008 | Primary input | rotary encoder + press |
| ME-009 | Additional buttons | previous, next, text, repeat, help; volume rocker |
| ME-010 | Passive thermal design | no fan target |

## 4. Projection requirements

- Minimum target resolution: 640×360.
- Useful throw target: ~0.5–2.5 m.
- Optimize for Arabic readability, not video.
- Test dots, diacritics, waqf marks and thin strokes.
- Prefer manual focus in V1.
- Keystone should be minimized mechanically; limited software correction may be used.

## 5. Performance requirements

- Boot target: <3–5 s.
- UI response to buttons: perceptually immediate (<100 ms target for basic navigation).
- Audio playback must not glitch during menu overlays.
- Frame update need not be video-rate; text UI may run at low FPS to save power.

## 6. Battery targets

Unvalidated design targets:

- 12+ hours audio-only.
- 3–5 hours continuous projection.
- 6–10 hours mixed usage.

All marketing claims require physical measurement on production-like hardware.

## 7. Privacy requirements

Reference V1:

- no account,
- no telemetry,
- no camera,
- no microphone,
- no mandatory Wi-Fi,
- no mandatory Bluetooth.

## 8. Accessibility requirements

- controls differentiable by touch,
- spoken navigation available,
- high-contrast projected layouts,
- adjustable font scale within optical limits,
- no status communicated by color alone,
- audio-only operation possible,
- help available without internet.

## 9. Content requirements

No third-party content is accepted without documented source/licensing/provenance.

See `docs/quran-content/`.

## 10. Non-goals for V1

- Android/Linux general-purpose UI,
- streaming services,
- app ecosystem,
- voice recognition,
- microphone-based recitation scoring,
- cloud analytics,
- cinema-quality video projection,
- touchscreen.
