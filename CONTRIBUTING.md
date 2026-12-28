# Contributing

Thanks for helping improve arabic-helpers! Contributions in English or
Arabic are both welcome.

## Getting started

```bash
git clone https://github.com/mohmad-dev/arabic-helpers-js.git
cd arabic-helpers-js
npm install
npm test
```

Requirements: Node.js 20+ for development (the published package runs
on Node 18+ and in browsers). `npm test` builds the ESM + CommonJS
output with `tsc` and runs the built-in `node:test` suite — no extra
test dependencies.

## Guidelines

- **Keep the core framework-agnostic and dependency-free.** No runtime
  dependencies, and no React/Next.js/Vue-specific code in `src/`.
  Framework integrations belong in separate packages.
- **Stay in sync with the PHP sibling.** This package mirrors
  [`mohmad-dev/arabic-helpers`](https://github.com/mohmad-dev/arabic-helpers)
  semantics; behavior changes should ideally land in both.
- **Every change needs tests.** Add cases to the matching file in
  `test/`; bug fixes should include a test that fails before the fix.
- **Real-world examples win.** If you hit an edge case in production
  (a dialect spelling, a phone format, a plural form), include an input
  with the same shape in your issue or test — but fabricate it first:
  never paste real personal data (names, phone numbers, IDs).
- **Match the existing style:** strict TypeScript, small pure
  functions, namespace objects mirroring the PHP classes, options
  objects instead of positional flags, doc comments with examples.
- Run `npm test` before opening a pull request; CI runs the suite on
  Node 20 and 22.

## Good first issues

Issues labeled [`good first issue`](https://github.com/mohmad-dev/arabic-helpers-js/labels/good%20first%20issue)
are scoped, self-contained, and include acceptance criteria. Comment to
claim one before starting so work is not duplicated.

## Reporting bugs

Open an issue with:

1. The input you passed (exact string, with any real personal data replaced by a fabricated equivalent).
2. What you expected.
3. What you got.
4. Node.js / browser version.

## Ideas especially welcome

- Phone number helpers for other Arab countries.
- Arabic date/number-to-words helpers.
- Hijri date formatting.
- Additional transliteration improvements for slugs.
