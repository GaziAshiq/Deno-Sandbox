import { assertEquals } from "jsr:@std/assert";
import {
  ex1_age,
  ex1_balance,
  ex1_isStudent,
  ex1_username,
  ex2a_middleName,
  ex2b_nickname,
  ex2c_user,
  ex3_receipt,
  ex4_type1,
  ex4_type2,
  ex4_type3,
  ex4_type4,
  ex4_type5,
  ex5a_greeting,
  ex5b_counter,
  ex5c_numbers,
  ex5d_mixed,
  ex6a_looseEqual,
  ex6b_strictEqual,
  ex6c_nullZero,
} from "./exercises.ts";

// === Exercise 1: Basic Types ===
Deno.test("ex1 - username is a non-empty string", () => {
  assertEquals(typeof ex1_username, "string");
  assertEquals(ex1_username !== "TODO", true, "Replace TODO with your name");
  assertEquals(ex1_username.length > 0, true);
});

Deno.test("ex1 - age is a positive number", () => {
  assertEquals(typeof ex1_age, "number");
  assertEquals(ex1_age > 0, true, "Set your actual age");
});

Deno.test("ex1 - isStudent is a boolean", () => {
  assertEquals(typeof ex1_isStudent, "boolean");
});

Deno.test("ex1 - balance is a number with decimals", () => {
  assertEquals(typeof ex1_balance, "number");
  assertEquals(ex1_balance !== 0, true, "Set a balance with decimals like 150.75");
});

// === Exercise 2: null vs undefined ===
Deno.test("ex2a - middleName is string or undefined", () => {
  // Should be undefined (not assigned) or a string
  assertEquals(
    ex2a_middleName === undefined || typeof ex2a_middleName === "string",
    true
  );
});

Deno.test("ex2b - nickname is string or null", () => {
  assertEquals(
    ex2b_nickname === null || typeof ex2b_nickname === "string",
    true
  );
});

Deno.test("ex2c - converted undefined to null", () => {
  assertEquals(ex2c_user, null);
});

// === Exercise 3: Template Literals ===
Deno.test("ex3 - receipt uses template literal correctly", () => {
  assertEquals(ex3_receipt, "2x TypeScript Course = $99.98");
});

// === Exercise 4: typeof operator ===
Deno.test("ex4 - typeof string", () => {
  assertEquals(ex4_type1, "string");
});

Deno.test("ex4 - typeof number", () => {
  assertEquals(ex4_type2, "number");
});

Deno.test("ex4 - typeof boolean", () => {
  assertEquals(ex4_type3, "boolean");
});

Deno.test("ex4 - typeof null (the gotcha!)", () => {
  // This is a famous JavaScript quirk - typeof null returns "object"
  assertEquals(ex4_type4, "object");
});

Deno.test("ex4 - typeof undefined", () => {
  assertEquals(ex4_type5, "undefined");
});

// === Exercise 5: Type Inference ===
Deno.test("ex5a - greeting value is correct", () => {
  assertEquals(ex5a_greeting, "hello");
});

Deno.test("ex5b - counter is a number", () => {
  assertEquals(typeof ex5b_counter, "number");
  assertEquals(ex5b_counter, 0);
});

Deno.test("ex5c - numbers array has correct values", () => {
  assertEquals(ex5c_numbers, [1, 2, 3]);
  // Inferred type is number[]
});

Deno.test("ex5d - mixed array has correct values", () => {
  assertEquals(ex5d_mixed, [1, "two", 3]);
  // Inferred type is (string | number)[]
});

// === Exercise 6: Equality ===
Deno.test("ex6a - null == undefined (loose equality)", () => {
  assertEquals(ex6a_looseEqual, true); // They ARE loosely equal
});

Deno.test("ex6b - null === undefined (strict equality)", () => {
  assertEquals(ex6b_strictEqual, false); // They are NOT strictly equal
});

Deno.test("ex6c - null == 0", () => {
  assertEquals(ex6c_nullZero, false); // null is only loosely equal to undefined
});
