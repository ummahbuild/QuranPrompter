# `.qpack` Content Package Format

A `.qpack` is conceptually a signed archive containing a manifest and content files.

```text
manifest.json
LICENSE.txt
ATTRIBUTION.txt
checksums.json
text/        # where applicable
audio/       # where applicable
timings/     # where applicable
fonts/       # only if license permits
```

## Manifest minimum fields

- `schema_version`
- `id`
- `type`
- `name`
- `language`
- `version`
- `source`
- `license`
- `integrity`
- `review`

Reciter packs additionally include codec/bitrate/duration and timing provenance.
