#pragma once
#include <cstdint>

struct VerseRef { uint16_t surah; uint16_t ayah; };
struct TimingSpan { uint32_t start_ms; uint32_t end_ms; };

// Platform-specific implementations should validate pack integrity before exposing trusted content.
class ContentPack {
 public:
  virtual ~ContentPack() = default;
  virtual bool IsTrusted() const = 0;
  virtual const char* Arabic(VerseRef ref) = 0;
  virtual const char* Translation(VerseRef ref, const char* lang) = 0;
  virtual const char* Transliteration(VerseRef ref) = 0;
};
