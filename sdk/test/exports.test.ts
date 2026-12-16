import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";
import * as sdk from "../src/index";

const root = join(__dirname, "..");
const readme = readFileSync(join(root, "README.md"), "utf8");
const index = readFileSync(join(root, "src", "index.ts"), "utf8");

/** Every name in an `export { ... }` or `export type { ... }` list of index.ts. */
const exported = new Set(
  [...index.matchAll(/export\s+(?:type\s+)?\{([^}]*)\}/g)].flatMap((m) =>
    m[1]
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean),
  ),
);

/** Names the README imports from the package, plus those listed under "## Types". */
function documentedNames(): string[] {
  const imported = [
    ...readme.matchAll(/import\s+\{([^}]*)\}\s+from\s+"@noc-iq\/sla-calculator-sdk"/g),
  ].flatMap((m) => m[1].split(","));
  const types = readme.split("\n## Types")[1]?.split("\n## ")[0] ?? "";
  const listed = [...types.matchAll(/`([A-Z][A-Za-z0-9_]*)`/g)].map((m) => m[1]);
  return [...new Set([...imported, ...listed].map((n) => n.trim()).filter(Boolean))];
}

describe("documented exports", () => {
  it("finds documented names in the README", () => {
    expect(documentedNames()).toContain("SLACalculatorClient");
    expect(documentedNames()).toContain("SLAConfig");
  });

  it("exports every documented name from src/index.ts", () => {
    expect(documentedNames().filter((name) => !exported.has(name))).toEqual([]);
  });

  it("exposes the runtime helpers", () => {
    for (const name of [
      "SLACalculatorClient",
      "TimeoutError",
      "decodeContractEvent",
      "decodeContractError",
      "validateCursor",
      "encodeHistoryRequest",
      "decodeHistoryRequest",
      "toScVal",
      "fromScVal",
      "generateTypeDefinitions",
      "CANCELLED_ERROR_CODE",
    ]) {
      expect((sdk as Record<string, unknown>)[name], name).toBeDefined();
    }
  });
});
