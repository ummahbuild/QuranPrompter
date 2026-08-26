# System Architecture

```text
                    ┌─────────────────┐
                    │ Projection      │
                    │ engine/display  │
                    └───────┬─────────┘
                            │
┌──────────────┐      ┌─────▼─────────┐      ┌──────────────┐
│ Buttons +    │─────▶│ Main MCU/SoC  │◀────▶│ Content      │
│ rotary       │      │               │      │ storage      │
└──────────────┘      │ Quran engine  │      └──────────────┘
                      │ timing engine  │
                      │ UI renderer    │
                      │ state/power    │
                      └─────┬───────┬─┘
                            │       │
                         I²S│       │USB
                            ▼       ▼
                      ┌────────┐  ┌────────┐
                      │ Class-D│  │ Update │
                      │ amp    │  │/debug  │
                      └───┬────┘  └────────┘
                          ▼
                       Speaker

                          ▲
                          │
                     Power system
                          ▲
                          │
                        LiPo
```

## Architectural boundaries

### Content engine
Returns canonical Arabic, optional transliteration/translation and metadata by stable IDs.

### Playback engine
Abstracts codec/seek/play/pause and reports monotonic playback position.

### Timing engine
Maps current playback position to āyah/phrase/word timing for the selected reciter.

### Renderer
Generates projected frames independent of physical projector driver.

### Input manager
Normalizes rotary/buttons into semantic actions.

### State store
Persists safe settings and last playback location.

### Integrity layer
Validates manifests/checksums/signatures before official content is trusted.

### Hardware drivers
Keep projector/audio/storage specifics isolated so alternative boards can be supported.
