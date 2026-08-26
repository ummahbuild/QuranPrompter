# Firmware

This scaffold is intentionally platform-neutral until the first bench tests validate processor/projector choices.

Suggested subsystem boundaries:

- `app/` state machine
- `audio/` playback abstraction
- `content/` Qur’an/translation/timing access
- `controls/` semantic input events
- `display/` layout/rendering
- `drivers/` board-specific drivers
- `help/` spoken/projected assistance
- `memorization/` repeat/session logic
- `navigation/` sūrah/āyah/juz/bookmark navigation
- `power/` sleep/brightness/runtime policy
- `projection/` projector abstraction
- `storage/` filesystem/content packs
- `update/` signed update/recovery
- `tests/` host/unit tests

The first embedded implementation should add an ADR documenting framework/toolchain selection.
