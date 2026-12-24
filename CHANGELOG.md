# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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
