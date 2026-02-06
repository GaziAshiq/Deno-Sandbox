import { assertEquals, assertThrows } from "jsr:@std/assert";
import {
  buildQuery,
  describeValue,
  findUser,
  formatCurrency,
  getProperty,
  getStatusMessage,
  parseConfig,
  safeJsonParse,
} from "./exercises.ts";

// === 1. findUser ===
Deno.test("findUser - returns name for existing user", () => {
  assertEquals(findUser(1), "Alice");
  assertEquals(findUser(2), "Bob");
});

Deno.test("findUser - returns empty string for user with empty name", () => {
  assertEquals(findUser(3), ""); // Not null! Empty string is valid
});

Deno.test("findUser - returns null for non-existent user", () => {
  assertEquals(findUser(999), null);
  assertEquals(findUser(-1), null);
});

// === 2. describeValue ===
Deno.test("describeValue - handles string", () => {
  assertEquals(describeValue("hello"), "string: hello");
  assertEquals(describeValue(""), "string: ");
});

Deno.test("describeValue - handles number", () => {
  assertEquals(describeValue(42), "number: 42");
  assertEquals(describeValue(0), "number: 0");
  assertEquals(describeValue(-3.14), "number: -3.14");
});

Deno.test("describeValue - handles boolean", () => {
  assertEquals(describeValue(true), "boolean: true");
  assertEquals(describeValue(false), "boolean: false");
});

// === 3. parseConfig ===
Deno.test("parseConfig - uses defaults for empty object", () => {
  assertEquals(parseConfig({}), { timeout: 3000, retries: 3, debug: false });
});

Deno.test("parseConfig - uses provided values", () => {
  assertEquals(parseConfig({ timeout: 5000, retries: 5, debug: true }), {
    timeout: 5000,
    retries: 5,
    debug: true,
  });
});

Deno.test("parseConfig - preserves zero values (not falsy default)", () => {
  assertEquals(parseConfig({ retries: 0 }).retries, 0);
  assertEquals(parseConfig({ timeout: 0 }).timeout, 0);
});

Deno.test("parseConfig - handles null as 'use default'", () => {
  assertEquals(parseConfig({ retries: null }).retries, 3);
});

// === 4. formatCurrency ===
Deno.test("formatCurrency - USD format", () => {
  assertEquals(formatCurrency(1234.56, "USD"), "$1,234.56");
  assertEquals(formatCurrency(0, "USD"), "$0.00");
});

Deno.test("formatCurrency - EUR format", () => {
  assertEquals(formatCurrency(1234.56, "EUR"), "€1.234,56");
});

Deno.test("formatCurrency - BDT format", () => {
  assertEquals(formatCurrency(1234.56, "BDT"), "৳1,234.56");
});

// === 5. safeJsonParse ===
Deno.test("safeJsonParse - parses valid JSON", () => {
  assertEquals(safeJsonParse('{"a": 1}'), { a: 1 });
  assertEquals(safeJsonParse("[1, 2, 3]"), [1, 2, 3]);
  assertEquals(safeJsonParse("null"), null);
  assertEquals(safeJsonParse('"hello"'), "hello");
});

Deno.test("safeJsonParse - returns null for invalid JSON", () => {
  assertEquals(safeJsonParse("not json"), null);
  assertEquals(safeJsonParse("{invalid}"), null);
  assertEquals(safeJsonParse(""), null);
});

// === 6. getProperty ===
Deno.test("getProperty - returns existing property", () => {
  assertEquals(getProperty({ a: 1, b: 2 }, "a", 0), 1);
  assertEquals(getProperty({ name: "Alice" }, "name", "unknown"), "Alice");
});

Deno.test("getProperty - returns default for missing property", () => {
  assertEquals(getProperty({ a: 1 }, "b", 999), 999);
  assertEquals(getProperty({}, "x", "default"), "default");
});

Deno.test("getProperty - handles undefined value vs missing key", () => {
  // Key exists but value is undefined — should return default
  assertEquals(getProperty({ a: undefined } as Record<string, number | undefined>, "a", 42), 42);
});

// === 7. getStatusMessage ===
Deno.test("getStatusMessage - returns message for each status", () => {
  assertEquals(getStatusMessage("pending"), "Your request is pending review");
  assertEquals(getStatusMessage("approved"), "Your request has been approved");
  assertEquals(getStatusMessage("rejected"), "Your request has been rejected");
});

// === 8. buildQuery ===
Deno.test("buildQuery - basic SELECT", () => {
  assertEquals(buildQuery("users", ["id", "name"]), "SELECT id, name FROM users");
});

Deno.test("buildQuery - with WHERE clause", () => {
  assertEquals(
    buildQuery("orders", ["id", "total"], "status = 'active'"),
    "SELECT id, total FROM orders WHERE status = 'active'"
  );
});

Deno.test("buildQuery - rejects invalid table name", () => {
  assertThrows(() => buildQuery("users; DROP TABLE", ["id"]));
  assertThrows(() => buildQuery("user-table", ["id"])); // hyphen not allowed
});

Deno.test("buildQuery - rejects invalid column name", () => {
  assertThrows(() => buildQuery("users", ["id", "name; --"]));
});
