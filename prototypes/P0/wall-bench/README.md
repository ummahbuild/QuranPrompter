# QuranPrompter • P0 wall and audio bench
Decision record, 12 December 2026 | Proposed gates, no measured hardware results

Baseline [requirements](../../../docs/product/requirements.md), [power log](../../../docs/architecture/power-budget.md), [sample](../../../content/samples/example-reciter/manifest.json). The sample explicitly lacks redistribution rights, review and a real digest. Reject it in release mode. The original simulator remains the interaction reference. This directory adds a sample-clock lookup, physical volume study and a way to reject unsuitable engines before PCB work.

## Build and sourcing • one of each unless stated

| Part and primary reference | Role and selection gate |
|---|---|
| [Espressif ESP32-S3-WROOM-1-N16R8](https://www.espressif.com/sites/default/files/documentation/esp32-s3-wroom-1_wroom-1u_datasheet_en.pdf) on DevKitC | 16 MB flash and 8 MB PSRAM. Keep radios disabled. Add 16 GB microSD via 3.3 V SPI for content. At 48 kb/s mono, 30 hours costs 648 MB before container and artwork. |
| [TI DLPDLCR2000EVM](https://www.ti.com/tool/DLPDLCR2000EVM) and [guide Rev C](https://www.ti.com/lit/ug/dlpu049c/dlpu049c.pdf) | 640 × 360 reference with parallel RGB. Use supported BeagleBone Black host for initial wall tests if available. EVM stays outside shell. Confirm interface levels, sync polarity, blanking and I²C setup before wiring. |
| [TI DLPDLCR230NPEVM](https://www.ti.com/tool/DLPDLCR230NPEVM) | 1080p comparison if small marks fail. 9× active pixel count. Use separate supported host. Do not infer size, efficiency or optical performance from resolution. |
| [ADI MAX98357A](https://www.analog.com/media/en/technical-documentation/data-sheets/MAX98357A-MAX98357B.pdf) breakout + 4 Ω, ≥3 W full-range driver | Standard I²S, 5 V audio rail. 3.2 W headline into 4 Ω at 5 V is not a clean continuous listening target. Compare with powered reference speaker using the same spoken clip. Limit gain by measured distortion. |
| Encoder with press, previous/next, mode, projection, volume rocker | Debounced GPIO expander on I²C with IRQ. Long mode opens spoken help. USB service via dev board. Use separate vendor-rated EVM supply and metered dev/audio supply. No cell in bench build. |

## Interfaces and scheduling

1. Boot muted and dark. Mount content read-only. Check signed index, allowed edition, publisher, license, review, sizes, SHA-256 of every selected file and reciter/timing pairing. Verify a new inactive pack before switching a redundant versioned pointer. Preserve prior approved pack on failure. Use synthetic numbered slides and generated tones until approval.
2. Decode Opus to 48 kHz mono. Feed I²S in duplicate 16-bit slots at 3.072 MHz BCLK, 48 kHz LRCLK. Reserve 8 × 480 stereo frames (15,360 bytes) in internal DMA memory. Keep decode above display priority. On starvation freeze position, mute, refill then resume. Count only consumed content frames, subtract codec pre-skip once.
3. Convert reviewed start/end times to half-open frame intervals. Bind after validation. Use at() with last presented frame, zero blanks the verse area. Keep overlay state separate from transport. Pause freezes sample count. Seek or repeat flushes queued samples and invalidates prior render jobs by epoch. Persist pack ID, cue and frame with CRC on pause and chapter change.
4. P0 split host receives epoch, cue ID, mode and sequence over USB serial, ACKs after swap and blanks on heartbeat loss over 500 ms. Preload the same hashed, shaped Arabic slides on both ends. Discard stale epochs. Never mirror Arabic glyphs. Render separate optional translation and transliteration layers. Audio-only bypasses host. A display fault announces fallback, a pack fault enters ErrorSafe.
5. Integrated feasibility gate before layout. RGB565 double buffering needs 921,600 bytes. At 60 Hz active traffic alone is 27.65 MB/s. Measure actual panel timing including blanking, PSRAM contention, SD reads and pin availability with octal PSRAM. Require zero DMA underruns over 30 minutes or retain an external video controller. No direct EVM pin compatibility assumed.

## Power and shell

Illustrative rail loads in watts. MCU/decode 0.30, storage 0.10, controls 0.05, amplifier input 0.55, engine scenarios 2/3/4.5. At 3.7 V × 4.5 Ah × 0.80 usable × 0.88 conversion = 11.72 Wh delivered. Audio gives 11.72 h, projection 3.91/2.93/2.13 h. For 12 h audio stay ≤0.977 W. At 1 W base load the engine must average ≤2.91 W for 3 h or ≤1.34 W for 5 h. A 5 Ah pack gives 13.02 Wh under the same assumptions. Off target ≤0.1 mA at pack. These exclude bench host and conversion outside the modeled boundary. Measure complete integrated loads before claiming runtime.

[shell.scad](shell.scad) is an unpowered 72 × 72 × 36 mm Core gauge. Origin front left bottom. 2 mm walls, 0.4 mm lip clearance per side, lens axis x36 z21, rear cable slot, top encoder and speaker. Flip lid onto rim. Reserve front for optics, rear for controls and a separated acoustic cup. Keep cell away from heat spreader. No bosses, optical baffle or cell retention until STEP, focus travel, ray cone, vent clearances and pack swelling allowance are known. Check full assembly under 170 g. Reject interference or clipped cone. Never enclose a powered EVM in this model.

## Verification sequence

From this directory run `g++ -std=c++17 -Wall -Wextra -Werror -DSELF_TEST core.cpp -o /tmp/qp && /tmp/qp` and `openscad -o /tmp/qp.stl shell.scad`. Host assertions and CGAL simple geometry passed. All below pending.

| Test | Procedure and pass condition |
|---|---|
| Timing | Record 100 tone/slide transitions with common audio and photodiode clock. Absolute skew p95 ≤100 ms, max ≤200 ms including 10 seeks and 10 repeats. No stale cue or audible dropout. |
| Wall | At 0.5/1/2.5 m and 10/50 lux record image width, lens setting, white/black luminance and watts. Two Arabic readers independently compare 20 approved dense lines per cell at projection distance. Zero missing marks or substitutions, ≥4.5:1 measured contrast. Report failed cells separately. |
| UX | Five new users offline each complete existing one-minute acceptance sequence unaided. Repeat navigation with projection off. Toggle both secondary layers without audio interruption. |
| Integrity | Try wrong reciter, bad digest, overlapping cues, removed card and interrupted update. No unverified audio/text. Prior valid pack remains bootable after update interruption. |
| Electrical | Log existing CSV columns at 1 Hz and scope rail peaks during boot, loud audio and maximum brightness. Run each mode to stable temperature for at least 60 min. Require no reset, no vendor limit exceeded, exterior ≤40 °C at 25 °C ambient as project gate. Stop on excursion. Later verify actual 12 h and 3 h runs with approved pack. Charging and thermal protection require separate engineering review. |

## Supplier message • optical engine
Hello, we are evaluating an offline Arabic text projector. Please send your exact LED engine and controller revisions, dimensioned STEP with lens axis and focus travel, RGB timing and logic levels, I²C sequence, minimum throw, image width and measured contrast at 0.5/1/2.5 m. For ≥640×360 please report total controller plus engine watts at each brightness, startup peak and duration, cooling, noise, optical safety reports and test conditions. Can it average under 2.91 W? Please itemize sample, 100 and 1,000 unit pricing, MOQ, tooling, lead time, warranty and change notice. Information only. Do not ship or incur charges.

您好！我们正在评估一款离线阿拉伯文投影设备。请提供 LED 光机及控制板的准确型号和版本、标注镜头光轴及调焦行程的 STEP 和尺寸图、RGB 时序及逻辑电平、I²C 初始化流程、最短投射距离，以及在 0.5、1、2.5 米处的画面宽度和实测对比度。分辨率至少为 640×360。请说明各亮度档下光机与控制板的总功耗、启动峰值及持续时间、散热要求、噪声、光学安全报告和测试条件。平均总功耗能否低于 2.91 瓦？请分别列出样品、100 台及 1000 台的报价、起订量、模具费、交期、质保及变更通知政策。仅咨询，请勿发货或产生费用。
