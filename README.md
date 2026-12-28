# @mohmad-dev/arabic-helpers-js

[![Tests](https://img.shields.io/github/actions/workflow/status/mohmad-dev/arabic-helpers-js/tests.yml?branch=main&label=tests&style=flat-square)](https://github.com/mohmad-dev/arabic-helpers-js/actions)
[![License](https://img.shields.io/github/license/mohmad-dev/arabic-helpers-js?style=flat-square)](LICENSE)

Framework-agnostic TypeScript/JavaScript helpers for Arabic text and
Egyptian data — the small utilities every Arabic/RTL product ends up
rewriting: Egyptian and Saudi mobile numbers, Arabic dates, Arabic-Indic digits,
Arabic slugs,
text normalization for search, EGP money formatting, and correct Arabic
pluralization.

Zero runtime dependencies. Works in Node.js, browsers, Next.js, React,
Vue, or anywhere JavaScript runs. Ships ESM + CommonJS builds with
TypeScript types included.

This is the TypeScript/JavaScript sibling of the PHP package
[`mohmad-dev/arabic-helpers`](https://packagist.org/packages/mohmad-dev/arabic-helpers),
with identical semantics — use whichever matches your stack, or both
when your frontend and backend need to agree.

## Requirements

- Node.js 18+ (or any modern browser/bundler)

## Installation

```bash
npm install @mohmad-dev/arabic-helpers-js
```

## Quickstart

```js
const { EgyptianMobile, formatEgp, slugify } = require("@mohmad-dev/arabic-helpers-js");

EgyptianMobile.normalize("0101 234 5678"); // "+201012345678"
formatEgp(1234.5);                         // "1,234.50 ج.م."
slugify("أفضل عيادات");                    // "afdl-ayadat"
```

The [plain Node.js example](examples/node.mjs) shows how to use these
helpers together with digits conversion and pluralization.
The [React Native example](examples/react-native.md) formats a price and validates
an Egyptian mobile number in a form.
The [Vue 3 example](examples/vue.md) demonstrates Arabic currency, date and plural formatting in a reactive component.

## Usage

Import the namespace objects (mirroring the PHP classes), individual
named functions, or the `Arabic` shortcut facade:

```ts
import {
  EgyptianMobile,
  SaudiMobile,
  ArabicDate,
  Digits,
  ArabicText,
  Slug,
  Money,
  Plural,
  Arabic,
  slugify,
  formatEgp,
} from "@mohmad-dev/arabic-helpers-js";
```

CommonJS works too: `const { EgyptianMobile } = require("@mohmad-dev/arabic-helpers-js");`

### Egyptian mobile numbers

```ts
EgyptianMobile.normalize("0101 234 5678");        // "+201012345678"
EgyptianMobile.normalize("+20 111 234 5678");     // "+201112345678"
EgyptianMobile.normalize("٠١٢١٢٣٤٥٦٧٨");          // "+201212345678" (Arabic-Indic digits)
EgyptianMobile.normalize("01312345678");          // null (not a valid prefix)
EgyptianMobile.isValid("01512345678");            // true
EgyptianMobile.toLocal("+201012345678");          // "01012345678"
EgyptianMobile.formatLocal("01012345678");        // "0101 234 5678"
EgyptianMobile.formatInternational("01012345678");// "+20 101 234 5678"
EgyptianMobile.operator("01012345678");           // "Vodafone Egypt" (original range;
                                                  // portability may have moved it)
```

Valid prefixes: `010` Vodafone Egypt, `011` e& Egypt, `012` Orange
Egypt, `015` WE. Local, `+20`, `0020`, bare country-code and bare
national forms are all accepted, with spaces, dashes, dots,
parentheses, and Arabic-Indic digits. Invalid input returns `null`
(or `false` from `isValid`); `null`/`undefined` are accepted.

### Saudi mobile numbers

```ts
SaudiMobile.normalize("0501 234 567");          // "+966501234567"
SaudiMobile.normalize("+966 54 123 4567");      // "+966541234567"
SaudiMobile.normalize("٠٥٨١٢٣٤٥٦٧");            // "+966581234567" (Arabic-Indic digits)
SaudiMobile.normalize("0511234567");            // null (not a valid prefix)
SaudiMobile.isValid("0571234567");              // true
SaudiMobile.toLocal("+966501234567");           // "0501234567"
SaudiMobile.formatLocal("0501234567");          // "0501 234 567"
SaudiMobile.formatInternational("0501234567"); // "+966 50 123 4567"
SaudiMobile.operator("0501234567");             // "STC" (original range;
                                                // portability may have moved it)
```

Valid prefixes: `050`/`053`/`055` STC, `054`/`056` Mobily,
`058`/`059` Zain, `057` Virgin Mobile. Local, `+966`, `00966`, bare
country-code and bare national forms are all accepted, with spaces,
dashes, dots, parentheses, and Arabic-Indic digits.

### Gulf mobile numbers (UAE, Kuwait, Qatar, Bahrain, Oman)

Bare local numbers are ambiguous across the 8-digit countries, so pass
the ISO country code — or use the international prefix and let it be
detected.

```ts
import { GulfMobile } from "arabic-helpers";

GulfMobile.normalize("0501234567", "AE");  // "+971501234567"
GulfMobile.normalize("51234567", "KW");    // "+96551234567"
GulfMobile.normalize("+974 7123 4567");    // "+97471234567"
GulfMobile.detectCountry("+96891234567");  // "OM"
GulfMobile.isValid("51234567");            // false (country required)
```

### Arabic dates

```ts
ArabicDate.format(new Date(2026, 11, 25));                        // "25 ديسمبر 2026"
ArabicDate.format(new Date(2026, 11, 25), { withWeekday: true });// "الجمعة، 25 ديسمبر 2026"
ArabicDate.format(new Date(2026, 0, 5), { variant: "standard" }); // "5 كانون الثاني 2026"
ArabicDate.format(new Date(2026, 11, 25), { arabicDigits: true });// "٢٥ ديسمبر ٢٠٢٦"
ArabicDate.monthName(8);                                          // "أغسطس"
ArabicDate.monthName(8, "standard");                              // "آب"
ArabicDate.weekdayName(new Date(2026, 11, 25));                   // "الجمعة"
```

Egyptian month names (يناير، فبراير، مارس…) are the default; the
`standard` variant uses the Levantine/Gulf names (كانون الثاني، شباط،
آذار…). Gregorian dates only — no Hijri conversion. Dates are read in
local time.

### Digits

```ts
Digits.toWestern("السعر ٢٥٠ جنيه");       // "السعر 250 جنيه"
Digits.toArabicIndic("سنة 2026");          // "سنة ٢٠٢٦"
Digits.toExtendedArabicIndic("2026");      // "۲۰۲۶"
Digits.containsArabicDigits("رقم ٥");      // true
Digits.fromExtendedArabicIndic("۲۰۲۶");  // "2026"
Digits.toWestern("١٢٣ ۴۵۶");  // "123 456" (mixed scripts)
```

Arabic-Indic digits (١٢٣, U+0660–U+0669) are common in Egypt and the Levant, while extended Arabic-Indic digits (۱۲۳, U+06F0–U+06F9) are used in Persian and Urdu. `toWestern` converts both scripts — even mixed in one string — and `fromExtendedArabicIndic` handles the extended set explicitly.  

### Arabic text normalization (for search & matching)

```ts
ArabicText.normalize("أحمد إبراهيم آمن");                    // "احمد ابراهيم امن"
ArabicText.normalize("بِسْمِ اللَّهِ");                      // "بسم الله" (diacritics removed)
ArabicText.normalize("على مصطفى");                           // "علي مصطفي" (ى -> ي)
ArabicText.normalize("مدرسة", { normalizeTaMarbuta: true }); // "مدرسه" (ة -> ه, opt-in)
ArabicText.normalize("سنة ٢٠٢٦", { normalizeDigits: true });// "سنة 2026"
ArabicText.containsArabic("hello مرحبا");                    // true
ArabicText.arabicRatio("اب cd");                             // 0.5
```

Every rule is an option: alef forms, ya, ta marbuta, hamza,
diacritics (tashkeel), tatweel, digits, whitespace collapsing.

### Slugs

```ts
Slug.slugify("أفضل عيادات الأسنان");        // "afdl-ayadat-alasnan"
Slug.slugify("Laravel شرح كامل");            // "laravel-shrh-kaml"
Slug.slugify("عيادة ٢٠٢٦");                 // "ayada-2026"
Slug.slugify("أفضل عيادات", "_");            // "afdl_ayadat"
slugify("أفضل عيادات", { separator: "_" });  // "afdl_ayadat"
```

Arabic letters are transliterated so slugs stay ASCII and shareable.
It is a practical approximation for readable URLs, not scholarly
romanization.

### EGP money formatting

```ts
Money.formatEgp(1234.5);                          // "1,234.50 ج.م."
Money.formatEgp(1234.5, { arabicDigits: true });  // "١٬٢٣٤٫٥٠ ج.م."
Money.formatEgp(99, { decimals: 0 });             // "99 ج.م."
Money.formatEgp(99, { symbol: "EGP" });           // "99.00 EGP"
Money.formatPiasters(150);                        // "1.50 ج.م."
formatEgp("٢٥٠");                                 // "250.00 ج.م." (string amounts work)
```

Formatting only — keep amounts as integer piasters or use a money
library for arithmetic.

### Arabic pluralization

Arabic has six CLDR plural categories. `Plural` picks the right form
for any count:

```ts
const forms = {
  zero: "لا منتجات",
  one: "منتج واحد",
  two: "منتجان",
  few: "منتجات",   // 3–10
  many: "منتجًا",   // 11–99
  other: "منتج",   // 100, 101, 200, …
};

Plural.label(0, forms);    // "لا منتجات"
Plural.label(1, forms);    // "منتج واحد"
Plural.label(2, forms);    // "منتجان"
Plural.label(5, forms);    // "5 منتجات"
Plural.label(25, forms);   // "25 منتجًا"
Plural.label(100, forms);  // "100 منتج"
Plural.label(5, forms, { arabicDigits: true }); // "٥ منتجات"
Plural.category(103);      // "few"
```

### Shortcuts

```ts
Arabic.normalizeText("أحمد");                // "احمد"
Arabic.slug("أفضل عيادات");                  // "afdl-ayadat"
Arabic.normalizeMobile("0101 234 5678");     // "+201012345678"
Arabic.normalizeSaudiMobile("0501 234 567"); // "+966501234567"
Arabic.arabicDate(new Date(2026, 11, 25));   // "25 ديسمبر 2026"
Arabic.egp(250);                             // "250.00 ج.م."
Arabic.plural(3, forms);                     // "3 منتجات"
```

Individual named functions are also exported for tree-shaking:
`normalizeEgyptianMobile`, `egyptianMobileToLocal`,
`isValidEgyptianMobile`, `egyptianMobileOperator`,
`formatEgyptianMobileLocal`, `formatEgyptianMobileInternational`,
`normalizeSaudiMobile`, `saudiMobileToLocal`, `isValidSaudiMobile`,
`saudiMobileOperator`, `formatSaudiMobileLocal`,
`formatSaudiMobileInternational`, `arabicMonthName`,
`arabicWeekdayName`, `formatArabicDate`,
`toWesternDigits`, `toArabicIndicDigits`,
`toExtendedArabicIndicDigits`, `containsArabicDigits`,
`normalizeArabicText`, `removeDiacritics`, `containsArabic`,
`arabicRatio`, `slugify`, `formatEgp`, `formatPiasters`,
`pluralCategory`, `pluralForm`, `pluralLabel` — plus the option/form
types (`NormalizeArabicTextOptions`, `FormatEgpOptions`,
`PluralForms`, `PluralCategory`, …).

## API overview

| Namespace | Main functions | Purpose |
| --- | --- | --- |
| `EgyptianMobile` | `normalize`, `isValid`, `toLocal`, `formatLocal`, `formatInternational`, `operator` | Egyptian mobile numbers (010/011/012/015) |
| `SaudiMobile` | same as above | Saudi mobile numbers (05x) |
| `ArabicDate` | `format`, `monthName`, `weekdayName` | Gregorian dates in Arabic |
| `Digits` | `toWestern`, `toArabicIndic`, `toExtendedArabicIndic`, `containsArabicDigits` | Digit conversion |
| `ArabicText` | `normalize`, `removeDiacritics`, `containsArabic`, `arabicRatio` | Search-oriented normalization |
| `Slug` | `slugify` | ASCII slugs from Arabic |
| `Money` | `formatEgp`, `formatPiasters` | EGP formatting |
| `Plural` | `label`, `form`, `category` | CLDR Arabic plurals |
| `Arabic` | `normalizeText`, `slug`, `normalizeMobile`, `normalizeSaudiMobile`, `arabicDate`, `egp`, `plural` | Shortcut facade |

## Limitations

- Plural `forms` must contain all six keys (`zero`, `one`, `two`, `few`, `many`, `other`); a missing key throws `Plural forms must include '<key>'.`
- Dates are Gregorian only (no Hijri) and read in local time.
- Mobile operator names reflect the original number ranges; number portability may differ.
- Slugs are a readable approximation, not scholarly romanization.
- Money helpers format only; they do no arithmetic.

### Number words (تفقيط), Hijri dates, ordinals, durations

```ts
import {
  numberToArabicWords, formatHijriDate, arabicOrdinal, formatArabicDuration,
} from "arabic-helpers";

numberToArabicWords(1234);                 // "ألف ومئتان وأربعة وثلاثون"
numberToArabicWords(3, { gender: "feminine" }); // "ثلاث"
formatHijriDate(new Date());               // "1 رمضان 1445 هـ" (Umm al-Qura, via Intl)
arabicOrdinal(21);                         // "الحادي والعشرون"
arabicOrdinal(1, { gender: "feminine" });  // "الأولى"
formatArabicDuration(5400);                // "ساعة و30 دقيقة"
```

### Search, text metrics, keyboard-layout fix

```ts
import {
  matchesArabicSearch, filterArabicSearch, truncateArabicText,
  arabicReadingTimeLabel, englishToArabicKeyboard,
} from "arabic-helpers";

matchesArabicSearch("عيادات الأسنان", "اسنان");   // true (alef/ta-marbuta/digits folded)
filterArabicSearch(clinics, "اسنان", (c) => c.name); // ranked, best first
truncateArabicText("عيادات الأسنان الحديثة", 12);   // "عيادات…" (grapheme-safe)
arabicReadingTimeLabel(article);                    // "5 دقائق قراءة"
englishToArabicKeyboard("hgl]vsi");                 // "المدرسه" (wrong-layout fix)
```

### IBAN, privacy masking, Arab currencies

```ts
import { isValidIban, formatIban, maskMobileNumber, formatArabicCurrency } from "arabic-helpers";

isValidIban("SA03 8000 0000 6080 1016 7519");  // true (mod-97 + country length)
formatIban("SA0380000000608010167519");          // "SA03 8000 0000 6080 1016 7519"
maskMobileNumber("0101 234 5678");               // "+20 10• ••• 5678" (OTP screens)
formatArabicCurrency(1234.5, "SAR");             // "1,234.50 ر.س."
formatArabicCurrency(12.5, "KWD");               // "12.500 د.ك." (3 decimals)
```

### Next.js (App Router)

The package is plain ESM/CJS with zero runtime dependencies and no
browser-only or Node-only APIs, so the same helpers work in Server
Components, Route Handlers, and Client Components — no
`transpilePackages` or dynamic import needed.

Server Component — format prices and build shareable slugs on the
server, so the HTML arrives already localized:

```tsx
// app/products/page.tsx
import { Money, Slug } from "arabic-helpers";

export default async function ProductsPage() {
  const products = await getProducts(); // your data layer
  return (
    <ul dir="rtl" lang="ar">
      {products.map((p) => (
        <li key={p.id}>
          <a href={`/products/${Slug.slugify(p.name)}`}>{p.name}</a>
          {" — "}
          {Money.formatEgp(p.price, { arabicDigits: true })}
        </li>
      ))}
    </ul>
  );
}
```

Route Handler — normalize a phone number and a search query before
they hit your database, so `٠١٠١٢٣٤٥٦٧٨`, `0101 234 5678`, and
`+201012345678` all match the same customer:

```ts
// app/api/search/route.ts
import { ArabicText, EgyptianMobile } from "arabic-helpers";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const phone = EgyptianMobile.normalize(searchParams.get("phone") ?? "");
  const query = ArabicText.normalize(searchParams.get("q") ?? "");
  // phone: "+201012345678" or null when invalid
  // query: diacritics/tatweel removed, alef/ya unified for matching
  return Response.json({ phone, query });
}
```

Client Component — validate as the user types; the helpers are pure
functions, so they are safe to run on every keystroke:

```tsx
"use client";
import { useState } from "react";
import { EgyptianMobile } from "arabic-helpers";

export function PhoneField() {
  const [value, setValue] = useState("");
  const valid = EgyptianMobile.isValid(value);
  return (
    <label>
      رقم الموبايل
      <input
        dir="ltr"
        inputMode="tel"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-invalid={value !== "" && !valid}
      />
      {value !== "" && !valid && <span>رقم غير صحيح</span>}
    </label>
  );
}
```

## Development

```bash
npm install
npm test        # builds ESM + CJS, then runs the node:test suite
npm run build   # tsc dual build into dist/
```

## Contributing

Issues and pull requests are welcome — see
[CONTRIBUTING.md](CONTRIBUTING.md). Real-world edge cases (dialects,
number formats, plural forms) are especially valuable.

## Related packages

- [`@mohmad-dev/egypt-id-js`](https://www.npmjs.com/package/@mohmad-dev/egypt-id-js) — parse & validate 14-digit Egyptian National IDs (الرقم القومي)
- [`@mohmad-dev/bidi-guard`](https://www.npmjs.com/package/@mohmad-dev/bidi-guard) — Arabic i18n & bidi QA for CI: locale drift, CLDR plurals, digit mix-ups
- [`@mohmad-dev/rtlguard`](https://www.npmjs.com/package/@mohmad-dev/rtlguard) — RTL / CSS logical-properties / bidi checker for CI (Next.js, React, Laravel)
- [`@mohmad-dev/webhook-verify`](https://www.npmjs.com/package/@mohmad-dev/webhook-verify) — webhook signature verification for Stripe, GitHub, Shopify, Slack & more (Edge-ready)
- [`@mohmad-dev/shipproof`](https://www.npmjs.com/package/@mohmad-dev/shipproof) — pre-ship release gate: secret/manifest/CI audit with a verifiable proof receipt

## License

MIT — see [LICENSE](LICENSE).

---

## بالعربي

مكتبة TypeScript/JavaScript خفيفة من غير أي dependencies، بتجمع
الأدوات اللي كل منتج عربي بيحتاجها وبيعيد كتابتها كل مرة. دي النسخة
الموازية لمكتبة PHP
[`mohmad-dev/arabic-helpers`](https://packagist.org/packages/mohmad-dev/arabic-helpers)
بنفس السلوك بالضبط، فتقدر تستخدمها في الفرونت والباك مع بعض:

- **أرقام الموبايل السعودية**: تحويل أي صيغة (محلي، `+966`، `00966`،
  أرقام عربية ٠٥٠) لصيغة موحدة `+966...` والتحقق من البادئات
  050 / 053 / 054 / 055 / 056 / 057 / 058 / 059، مع معرفة المشغّل الأصلي.
- **التواريخ بالعربي**: أسماء الشهور المصرية (يناير…ديسمبر) أو القياسية
  (كانون الثاني…كانون الأول) وأيام الأسبوع، مع أرقام عربية اختيارية.
- **أرقام الموبايل المصرية**: تحويل أي صيغة (محلي، `+20`، `0020`،
  أرقام عربية ٠١٢) لصيغة موحدة `+20...` والتحقق من البادئات
  010 / 011 / 012 / 015.
- **الأرقام**: تحويل بين الأرقام الغربية (0123) والعربية (٠١٢٣).
- **تطبيع النص العربي** للبحث: توحيد الألف والياء، إزالة التشكيل
  والتطويل، وتحويل التاء المربوطة اختياريًا.
- **روابط (Slugs)** من عناوين عربية بحروف لاتينية قابلة للمشاركة.
- **تنسيق الجنيه المصري**: `1,234.50 ج.م.` أو بالأرقام العربية
  `١٬٢٣٤٫٥٠ ج.م.`.
- **الجمع العربي الصحيح** حسب قواعد CLDR: منتج واحد، منتجان،
  5 منتجات، 25 منتجًا، 100 منتج.

التثبيت: `npm install @mohmad-dev/arabic-helpers-js` — شوف قسم Installation فوق.

المساهمات مرحب بها، خصوصًا حالات حقيقية من لهجات وبلاد عربية مختلفة.


## More helpers

- `hasArabic`, `arabicLetterRatio`, `isMostlyArabic` — detect Arabic script in mixed text.
- `compareArabic`, `sortArabic`, `sortByArabic` — Arabic collation ordering.
- `formatRelativeArabic`, `relativeFromNow` — "أمس", "بعد ساعتين", and friends.
- `formatHijri`, `hijriParts` — Hijri calendar formatting via `Intl`.
- `formatCompactArabic`, `formatPercentArabic` — compact numbers and percents.
- `maskPhone` — mask the middle of a phone number for display.
- `truncateArabic`, `graphemeLength` — truncate without splitting combining marks.
- `arabicInitials`, `firstName` — name initials for avatars and cards.
