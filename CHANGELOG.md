# Changelog

## [0.4.3] - 2026-12-29

### Fixed

- `formatArabicCurrency` now rejects inherited `Object.prototype` names
  (`"constructor"`, `"toString"`, `"__proto__"`, ...) as currency codes with
  a `RangeError`, instead of formatting with an `undefined` symbol.

## [0.4.2] - 2026-12-29

### Fixed

- CommonJS TypeScript consumers now get CJS-flavored types
  (`dist/cjs/index.d.cts` via `exports["."].require.types`) instead of
  the ESM declarations, which could masquerade as CJS under
  `moduleResolution: node16`/`nodenext`.
- Sourcemaps are no longer generated or shipped, cutting the published
  tarball from 151 files / 364 kB unpacked to 122 files / 281 kB.

### Added

- Runnable plain-Node example, a React Native example, and a Vue 3
  usage example in the repo docs (#12, #13, #14). Examples are not
  shipped in the npm tarball.

## v0.4.1 — 2026-12-28

- Docs/metadata: expanded npm keywords and description, and added
  Related packages cross-links for discoverability. No runtime changes.

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.0] - 2026-12-27

### Added

- Egyptian national ID helpers (`egyptian-id` module).
- Arabic collation/sorting, relative time, compact numbers and percents, Arabic-script detection, phone masking, grapheme-safe truncation, and name initials / first-name helpers.
- `numberToArabicWords()` / `NumberWords`: Arabic number words
  (تفقيط) for integers up to 999,999,999,999, masculine/feminine.
- `formatHijriDate()` / `HijriDate`, `hijriDateParts()` and
  `hijriMonthName()`: richer Hijri (Umm al-Qura) formatting via
  `Intl`, alongside the existing `formatHijri()` / `hijriParts()`.
- `englishToArabicKeyboard()` / `arabicToEnglishKeyboard()`:
  fix text typed with the wrong keyboard layout.
- `matchesArabicSearch()` / `filterArabicSearch()` /
  `scoreArabicSearch()` / `tokenizeArabicSearch()`: forgiving
  Arabic search matching and ranking for client-side lists.
- `countArabicWords()`, `arabicReadingTimeMinutes()` /
  `arabicReadingTimeLabel()`, `truncateArabicText()`
  (grapheme-safe, word-boundary aware).
- IBAN validation expanded to 16 Arab countries (mod-97 +
  official lengths), Arabic-digit support, `ibanCountries()` and
  the `Iban` namespace; `maskIban()` kept.
- `arabicOrdinal()`: ordinal words for ranks 1-99,
  masculine/feminine.
- `formatArabicDuration()`: human durations with correct plural
  forms ("ساعة و30 دقيقة").
- `maskMobileNumber()` / `maskEmail()` / `maskArabicName()`:
  privacy masking for OTP screens and confirmations.
- `formatArabicCurrency()`: SAR/AED/KWD/QAR/BHD/OMR/JOD/MAD/EGP
  formatting with each currency's real subunit decimals.
- `parseArabicNumber()` and `removeBidiControls()` (plus the
  `removeBidiControls` / `normalizePresentationForms` options on
  `normalizeArabicText()`).

## [0.3.0] - 2026-12-26

### Added

- `GulfMobile`: normalize/validate UAE, Kuwait, Qatar, Bahrain and
  Oman mobile numbers to E.164, with country detection from the
  international prefix. Ported from the PHP package with identical
  semantics.
- `Arabic.normalizeGulfMobile()` facade shortcut.

## [0.2.0] - 2026-12-25

### Added

- `SaudiMobile`: normalize/validate Saudi mobile numbers
  (050/053/054/055/056/057/058/059) to E.164 and local formats,
  operator lookup, human-readable grouping, Arabic-Indic digit
  support — mirroring the PHP package's v0.2.0.
- `ArabicDate`: Arabic Gregorian month/weekday names with Egyptian
  (default) and standard Levantine/Gulf variants, optional weekday
  prefix and Arabic-Indic digits.
- `Arabic.normalizeSaudiMobile()` and `Arabic.arabicDate()` facade
  shortcuts, plus named function exports for both modules.
- 30 new tests (112 total).

## [0.1.0] - 2026-12-24

### Added

- Initial release: TypeScript/JavaScript port of the PHP package
  `mohmad-dev/arabic-helpers`, with identical semantics and zero
  runtime dependencies (ESM + CommonJS builds, types included).
- `EgyptianMobile`: normalize/validate Egyptian mobile numbers
  (010/011/012/015) to E.164 and local formats, operator lookup,
  human-readable grouping, Arabic-Indic digit support.
- `Digits`: convert between Western, Arabic-Indic and Extended
  Arabic-Indic digits.
- `ArabicText`: search-oriented normalization (alef, ya, ta marbuta,
  hamza, diacritics, tatweel, digits, whitespace) plus
  `containsArabic()` and `arabicRatio()`.
- `Slug`: ASCII URL slugs from Arabic and mixed titles via
  transliteration.
- `Money`: EGP formatting with Western or Arabic digits/separators,
  and piasters conversion.
- `Plural`: CLDR Arabic plural categories and count labels.
- `Arabic` facade with shortcuts for the common operations, plus
  individual named function exports for tree-shaking.
- `node:test` test suite (82 tests, ported from the PHP package) and
  GitHub Actions CI (Node 20 and 22).
