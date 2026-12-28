import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// Guards the published package shape: dual types (d.ts for ESM, d.cts for
// CJS) and no sourcemaps bloating the tarball. `npm test` builds first.
test("exports point at matching ESM/CJS types that exist", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  const entry = pkg.exports["."];
  assert.equal(entry.import.types, "./dist/esm/index.d.ts");
  assert.equal(entry.require.types, "./dist/cjs/index.d.cts");
  for (const target of [
    entry.import.types,
    entry.import.default,
    entry.require.types,
    entry.require.default,
  ]) {
    assert.ok(existsSync(target), `missing ${target}`);
  }
  // Inside .d.cts files, relative specifiers must resolve to .d.cts siblings.
  const dcts = readFileSync("dist/cjs/index.d.cts", "utf8");
  assert.ok(!/from\s+["']\.\/[^"']+\.js["']/.test(dcts), "stale .js specifier in index.d.cts");
});

test("dist ships no sourcemaps", () => {
  for (const dir of ["dist/esm", "dist/cjs"]) {
    const maps = readdirSync(dir).filter((f) => f.endsWith(".map"));
    assert.deepEqual(maps, [], `${dir} contains sourcemaps`);
  }
});
