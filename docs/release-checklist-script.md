# Release checklist script

`tooling/releaseChecklist.ts` runs the release gates and reports all of them.

## Command

From the repository root:

```bash
CARGO_TARGET_DIR=sla_calculator/target cargo build --manifest-path sla_calculator/Cargo.toml --target wasm32-unknown-unknown --release
npx ts-node tooling/releaseChecklist.ts
```

## Prerequisites and inputs

- Rust toolchain with the `wasm32-unknown-unknown` target, Node.js and `ts-node`.
- A release WASM at
  `sla_calculator/target/wasm32-unknown-unknown/release/sla_calculator.wasm`.
  The script does not build it, and a plain workspace build writes to the root
  `target/` instead, hence `CARGO_TARGET_DIR` above.
- `CHANGELOG.md` with a `## [Unreleased]` section.
- A committed working tree.

## Gate order and required artifacts

| # | Gate | Needs |
| ---: | --- | --- |
| 1 | `cargo test passes` | `sla_calculator` sources |
| 2 | `WASM artifact exists` | the release WASM |
| 3 | `WASM size < 100 KB` | the release WASM |
| 4 | `CHANGELOG.md has Unreleased section` | `CHANGELOG.md` |
| 5 | `No uncommitted changes` | `git diff --exit-code` (unstaged changes only) |

## Expected output and failure signals

Each gate prints `✓ <label>` or `✗ <label> — <reason>`. All gates run even after a
failure. Success ends with `All checks passed. Safe to tag.` and exit code 0.
Otherwise it prints `<n> check(s) failed. Fix before tagging.` and exits 1.
