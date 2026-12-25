# Using arabic-helpers-js with Next.js (App Router)

`arabic-helpers-js` is zero-dependency and has no browser-only APIs, so every helper works in Server Components, Route Handlers, Server Actions, and Client Components alike — no `"use client"` boundary is needed just to format a price or validate a phone number.

## Install

```bash
npm install arabic-helpers-js
```

## RTL layout

Set the document direction once in the root layout so Arabic pages render right-to-left:

```tsx
// app/layout.tsx
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
```

## Server Component: price, date, and phone display

```tsx
// app/products/[id]/page.tsx
import { formatEgp, formatArabicDate, normalizeEgyptianMobile } from "arabic-helpers-js";

export default async function ProductPage() {
  const product = { price: 1250, createdAt: new Date(), sellerPhone: "01001234567" };

  return (
    <main>
      <p>{formatEgp(product.price)}</p>
      <p>{formatArabicDate(product.createdAt)}</p>
      {/* Phone numbers are LTR even inside RTL text — isolate them: */}
      <p dir="ltr">{normalizeEgyptianMobile(product.sellerPhone)}</p>
    </main>
  );
}
```

## Arabic slugs for dynamic routes

```tsx
// app/blog/[slug]/page.tsx
import { slugify } from "arabic-helpers-js";

const slug = slugify("أفضل مطاعم القاهرة");
// Use it when generating links and in generateStaticParams().
```

## Validating an Egyptian mobile in a Server Action

```tsx
// app/actions.ts
"use server";

import { isValidEgyptianMobile, normalizeEgyptianMobile } from "arabic-helpers-js";

export async function subscribe(formData: FormData) {
  const phone = String(formData.get("phone") ?? "");
  if (!isValidEgyptianMobile(phone)) {
    return { error: "رقم موبايل غير صحيح" };
  }
  const normalized = normalizeEgyptianMobile(phone); // 01xxxxxxxxx
  // ...save `normalized`
  return { ok: true };
}
```

Accepting Arabic-Indic digits (`٠١٠٠…`) in the form works too, because the validators normalize digits before checking.
