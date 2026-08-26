# Memory and Storage Budget

## Runtime target

Reference MCU-class system:

- internal SRAM: MCU-dependent,
- external PSRAM: 8 MB target,
- firmware flash: 8–16 MB,
- media/content storage: 16 GB.

## Framebuffer

640×360 RGB565:

`640 × 360 × 2 = 460,800 bytes` (~450 KiB)

Double-buffering is ~900 KiB.

## Suggested PSRAM budget

| Consumer | Budget target |
|---|---:|
| Framebuffers | 1.0 MB |
| Arabic glyph/font cache | 1.5 MB |
| Audio buffers | 0.5–1.5 MB |
| Content/timing window | 0.5 MB |
| UI/menu state | <0.2 MB |
| Filesystem/cache overhead | 0.5 MB |
| Safety/headroom | remaining |

Actual numbers must be profiled.

## 16 GB content-storage planning example

| Use | Planning allocation |
|---|---:|
| Firmware/recovery | 128 MB |
| Fonts/text/indexes | 100 MB |
| Translation data | 200 MB |
| Timing metadata | 100 MB |
| Help audio | 200 MB |
| Recitation audio | majority of remaining storage |
| Free/updates | 10–25% reserve preferred |

Full recitation size depends strongly on source duration/codec/bitrate. Store measured pack size in each manifest rather than assuming a universal number.
