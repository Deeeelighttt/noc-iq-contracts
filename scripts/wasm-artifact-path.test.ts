import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";
import { EXPECTED_WASM_PATH, BUILD_COMMAND } from "./check-wasm-size";

const root = join(__dirname, "..");
const read = (file: string) => readFileSync(join(root, file), "utf8");

describe("WASM artifact path", () => {
  it("is the release artifact of the sla_calculator crate", () => {
    expect(EXPECTED_WASM_PATH).toBe(
      "sla_calculator/target/wasm32-unknown-unknown/release/sla_calculator.wasm",
    );
    expect(read("sla_calculator/Cargo.toml")).toContain('name = "sla_calculator"');
    expect(BUILD_COMMAND).toContain("-p sla_calculator");
  });

  for (const file of ["README.md", "docs/wasm-size-ci-gate.md", "docs/contributor-verification-guide.md"]) {
    it(`${file} quotes the path the script reads`, () => {
      expect(read(file), `${file} must mention ${EXPECTED_WASM_PATH}`).toContain(EXPECTED_WASM_PATH);
    });
  }
});
