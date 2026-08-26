# Projected UI

The wall is the primary visual interface.

## Normal reading

```text
                 93:1

             وَالضُّحَىٰ

              Wad-duhaa

       By the morning brightness
```

## Temporary overlay

When the user changes volume:

```text
VOLUME

████████████░░░░

7 / 10
```

Overlays auto-dismiss after inactivity.

## Main navigation

```text
SELECT SURAH

  34  Saba
  35  Fatir
▶ 36  Ya-Sin
  37  As-Saffat
  38  Sad
```

## Display modes

- Arabic
- Arabic + translation
- Arabic + transliteration
- Arabic + transliteration + translation
- Translation dominant
- Memorize
- Listen (projection off)

## Projection UX constraints

- Never render critical status solely by color.
- Avoid small peripheral UI.
- Long āyāt need dynamic wrapping rather than shrink-to-unreadable behavior.
- Arabic receives typographic priority.
