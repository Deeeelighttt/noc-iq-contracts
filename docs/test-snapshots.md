# Maintaining test snapshots

Running the contract tests writes one JSON snapshot per test under
`sla_calculator/test_snapshots/`. The backend uses these as parity vectors.

The directory is listed in `.gitignore`, so snapshots are **not committed** and
`git diff` shows nothing for them. To review a change, compare two generated copies.

## When to regenerate

- After changing SLA calculation, rating or penalty logic.
- After changing default configs, the result schema or event payloads.
- After adding, renaming or removing a test.

## Update command

From the repository root:

```bash
cargo test --manifest-path sla_calculator/Cargo.toml
```

## Reviewing the diff

```bash
git checkout main
rm -rf sla_calculator/test_snapshots
cargo test --manifest-path sla_calculator/Cargo.toml
cp -R sla_calculator/test_snapshots /tmp/snapshots-main

git checkout -            # back to your branch
rm -rf sla_calculator/test_snapshots
cargo test --manifest-path sla_calculator/Cargo.toml
diff -ru /tmp/snapshots-main sla_calculator/test_snapshots
```

**Review every changed value.** A changed amount, status, rating or threshold that
you did not intend is a behaviour change the backend will see. Do not accept a new
snapshot just because the tests pass, and describe intended changes in the PR.
