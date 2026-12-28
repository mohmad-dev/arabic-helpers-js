import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

test("plain Node.js example prints the expected output", () => {
  const example = fileURLToPath(new URL("../examples/node.mjs", import.meta.url));
  const output = execFileSync(process.execPath, [example], { encoding: "utf8" });

  assert.strictEqual(output, [
    "Quantity input: 3",
    "Product slug: hqyba-sfr-2",
    "Quantity label: ٣ حقائب",
    "Unit price: ١٬٢٣٤٫٥٠ ج.م.",
    "Valid Egyptian mobile format: true",
    "Normalized mobile: +201012345678",
    "Valid incomplete mobile format: false",
    "",
  ].join("\n"));
});
