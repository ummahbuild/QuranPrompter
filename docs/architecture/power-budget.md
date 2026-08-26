# Power Budget

The projector is expected to dominate power use.

## Measure independently

- MCU idle / render / decode,
- storage read,
- amplifier at multiple volumes,
- projector at brightness steps,
- USB charging overhead,
- sleep state.

## Modes

### Audio only
Projector off; aggressive display/pipeline sleep.

### Balanced
Projection active with adaptive brightness and low UI frame rate.

### Battery saver
Lower projector brightness; longer idle blanking; reduced nonessential effects.

### Charging
Document whether full-brightness projection while charging is thermally safe.

## Required prototype measurement

Create CSV logs under `prototypes/<stage>/measurements/` with:

`timestamp, mode, battery_voltage, current_ma, power_w, projector_level, audio_level, mcu_temp, battery_temp, enclosure_temp`
