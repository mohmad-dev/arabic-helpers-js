// From the repository root, with Node.js 20 or later, build the local package:
//   npm ci
//   npm run build
//   node examples/node.mjs
//
// Expected output:
// Quantity input: 3
// Product slug: hqyba-sfr-2
// Quantity label: ٣ حقائب
// Unit price: ١٬٢٣٤٫٥٠ ج.م.
// Valid Egyptian mobile format: true
// Normalized mobile: +201012345678
// Valid incomplete mobile format: false

import {
  formatEgp,
  isValidEgyptianMobile,
  normalizeEgyptianMobile,
  pluralLabel,
  slugify,
  toWesternDigits,
} from "@mohmad-dev/arabic-helpers-js";

const productName = "حقيبة سفر ٢";
const quantity = Number(toWesternDigits("٣"));
const bagForms = { few: "حقائب", many: "حقيبةً", other: "حقيبة" };
const sampleMobile = "٠١٠١ ٢٣٤ ٥٦٧٨";

console.log("Quantity input:", quantity);
console.log("Product slug:", slugify(productName));
console.log("Quantity label:", pluralLabel(quantity, bagForms, { arabicDigits: true }));
console.log("Unit price:", formatEgp(1234.5, { arabicDigits: true }));
console.log("Valid Egyptian mobile format:", isValidEgyptianMobile(sampleMobile));
console.log("Normalized mobile:", normalizeEgyptianMobile(sampleMobile));
console.log("Valid incomplete mobile format:", isValidEgyptianMobile("٠١٠١"));
