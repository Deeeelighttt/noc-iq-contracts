import { describe, it, expect } from "vitest";
import {
  CursorValidationError,
  MAX_CURSOR_LENGTH,
  validateCursor,
  encodeHistoryRequest,
  decodeHistoryRequest,
} from "../src/cursor";

describe("validateCursor", () => {
  it.each([
    "a",
    "abc123",
    "A-Z_09",
    "eyJvZmZzZXQiOjUwfQ",
    "x".repeat(MAX_CURSOR_LENGTH),
  ])("accepts %s", (cursor) => {
    expect(() => validateCursor(cursor)).not.toThrow();
  });

  it.each([
    ["empty string", ""],
    ["too long", "x".repeat(MAX_CURSOR_LENGTH + 1)],
    ["base64 padding", "abc="],
    ["standard base64 characters", "a+b/c"],
    ["whitespace", "abc def"],
    ["trailing newline", "abc\n"],
    ["non-ASCII", "cursör"],
    ["null", null],
    ["undefined", undefined],
    ["number", 42],
    ["object", {}],
  ])("rejects %s with a typed error", (_label, cursor) => {
    let thrown: unknown;
    try {
      validateCursor(cursor);
    } catch (err) {
      thrown = err;
    }
    expect(thrown).toBeInstanceOf(CursorValidationError);
    expect((thrown as CursorValidationError).code).toBe("INVALID_CURSOR");
  });
});

describe("history request encoding", () => {
  it("round-trips with and without a cursor", () => {
    expect(decodeHistoryRequest(encodeHistoryRequest({ limit: 10 }))).toEqual({ limit: 10 });
    expect(decodeHistoryRequest(encodeHistoryRequest({ cursor: "abc", limit: 1 }))).toEqual({
      cursor: "abc",
      limit: 1,
    });
  });

  it.each([0, -1, 1.5, NaN])("rejects limit %s", (limit) => {
    expect(() => encodeHistoryRequest({ limit })).toThrow(CursorValidationError);
  });
});
