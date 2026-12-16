# Event schema generator

Generates TypeScript types for contract events from the catalog documented at the
top of `sla_calculator/src/event_schema.rs`. The script is
`sdk/scripts/generate-types.ts`; the parser is `sdk/src/event-schema-doc.ts`.

## Command

```bash
cd sdk
npm install
npm run generate:types                     # writes src/generated-types.d.ts
npm run generate:types /tmp/preview.d.ts   # or another output path
```

## Prerequisites and inputs

- Node.js 20 (the version CI uses) and the SDK dev dependencies.
- `sla_calculator/src/event_schema.rs`: each event is a `//! ## name (`symbol`)`
  heading followed by a `//! - payload: (field: Type, ...)` line.
- Supported payload types: `u32`, `i32`, `u64`, `i64`, `u128`, `i128`, `bool`,
  `Symbol`, `String`, `Address`, and `Vec<...>` or `Option<...>` of these.

## Expected output

On success it prints `Wrote generated types to <path>`. Commit the changed
`sdk/src/generated-types.d.ts`.

## Failure signals

| Signal | Meaning |
| --- | --- |
| `UnmappedEventTypeError` | A payload field has no TypeScript mapping or no `name: Type` form |
| `MissingEventSchemaError` | A documented event has no payload line |
| CI: `Generated bindings are out of date` | Run the command and commit the result |
