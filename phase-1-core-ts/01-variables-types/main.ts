// =============================================================================
// Phase 1, Lesson 1: Variables, Primitives & Basic Types
// =============================================================================
// Goal: Build your mental model for TypeScript's type system
// Run with: deno run phase-1-core-ts/01-variables-types/main.ts
// Or from phase-1-core-ts/: deno task 01
// =============================================================================

// -----------------------------------------------------------------------------
// 1. let vs const — Variable Binding
// -----------------------------------------------------------------------------
// Python: Variables are just names pointing to objects. You can rebind anytime.
//   name = "Alice"
//   name = "Bob"  # Fine — rebinding the name
//
// TypeScript: `const` prevents rebinding, `let` allows it.

const PI = 3.14159; // Cannot reassign — like Python's convention for SCREAMING_CASE
let count = 0; // Can reassign
count = 1; // OK
// PI = 3.0;  // ERROR: Cannot assign to 'PI' because it is a constant

console.log("PI:", PI, "count:", count);

// Key difference: In Python, there's no language enforcement of constants.
// In TS, `const` is enforced at compile time.

// -----------------------------------------------------------------------------
// 2. Primitive Types — The Building Blocks
// -----------------------------------------------------------------------------
// Python has: str, int, float, bool, None
// TypeScript has: string, number, boolean, null, undefined, bigint, symbol

const greeting: string = "Hello, TypeScript!";
const year: number = 2025; // TS has ONE number type (no int vs float distinction)
const price: number = 19.99; // Same type as year
const isActive: boolean = true;

console.log(greeting, year, price, isActive);

// Type annotations are OPTIONAL when TypeScript can infer the type:
const inferredString = "I am a string"; // TS knows this is string
const inferredNumber = 42; // TS knows this is number

// Hover over these in your editor — you'll see the inferred types!
console.log("Inferred types:", inferredString, inferredNumber);

// -----------------------------------------------------------------------------
// 3. null vs undefined — The Two "Nothing" Types
// -----------------------------------------------------------------------------
// Python: Only `None` represents "nothing"
//
// TypeScript has TWO:
//   - undefined: "not yet assigned" or "property doesn't exist"
//   - null: "intentionally empty" — you explicitly set it

let notYetAssigned: string | undefined; // Declared but not assigned
console.log("notYetAssigned:", notYetAssigned); // undefined

const intentionallyEmpty: string | null = null; // Explicitly "no value"
console.log("intentionallyEmpty:", intentionallyEmpty); // null

// Why two? Historical reasons + semantic distinction:
// - undefined = absence (default state)
// - null = deliberate emptiness (you chose to set it)

// In practice: Many teams standardize on one. I recommend `undefined` in most cases
// because that's what TS naturally produces (optional params, missing properties).

// -----------------------------------------------------------------------------
// 4. Template Literals — String Interpolation
// -----------------------------------------------------------------------------
// Python: f"Hello {name}, you are {age} years old"
// TypeScript: `Hello ${name}, you are ${age} years old`

const userName = "Ashiq";
const userAge = 28;

// Python f-string equivalent:
const message = `Hello ${userName}, you are ${userAge} years old`;
console.log(message);

// Multi-line strings work too (like Python triple quotes):
const multiLine = `
  This is a multi-line string.
  No need for triple quotes.
  Variables work: ${userName}
`;
console.log(multiLine);

// -----------------------------------------------------------------------------
// 5. typeof Operator — Runtime Type Checking
// -----------------------------------------------------------------------------
// Python: type(x).__name__ or isinstance(x, str)
// TypeScript: typeof x (returns a string at runtime)

const someValue = "test";
console.log("typeof someValue:", typeof someValue); // "string"
console.log("typeof year:", typeof year); // "number"
console.log("typeof isActive:", typeof isActive); // "boolean"
console.log("typeof notYetAssigned:", typeof notYetAssigned); // "undefined"
console.log("typeof null:", typeof null); // "object" — infamous JS quirk!

// typeof is used for TYPE NARROWING (we'll cover this in Lesson 5)

// -----------------------------------------------------------------------------
// 6. Type Annotations vs Inference — When to Annotate?
// -----------------------------------------------------------------------------
// Python type hints: def greet(name: str) -> str:
// TypeScript: function greet(name: string): string

// RULE OF THUMB:
// - Let TS infer when it's obvious (variable assignments)
// - Annotate function parameters (TS can't infer what you'll pass)
// - Annotate return types for public APIs (documentation + safety)

// Inference works well here:
const items = [1, 2, 3]; // TS infers number[]
const first = items[0]; // TS infers number | undefined (with noUncheckedIndexedAccess)
console.log("items:", items, "first:", first);

// But function params NEED annotations:
function double(n: number): number {
  return n * 2;
}

console.log("double(5):", double(5));

// -----------------------------------------------------------------------------
// 7. Type System Philosophy — Compile-Time vs Runtime
// -----------------------------------------------------------------------------
// Python: Type hints are IGNORED at runtime. They're just documentation.
//   def greet(name: str) -> str:
//       return f"Hello {name}"
//   greet(123)  # Works at runtime! Type hint violated silently.
//
// TypeScript: Types are ENFORCED at compile time, then ERASED.
//   function greet(name: string): string { ... }
//   greet(123);  // Compile ERROR — won't even run

// This means:
// 1. All type errors are caught BEFORE your code runs
// 2. Zero runtime overhead — types don't exist in the output
// 3. You get autocomplete, refactoring, and documentation for free

// Try uncommenting this — your editor will show the error immediately:
// const wrong: string = 123;

// =============================================================================
// TRY THIS: Challenges
// =============================================================================
// 1. Create a variable `temperature` that can be either a number OR null.
//    Assign it a number, then reassign it to null.
//
// 2. Create a template literal that includes:
//    - Your name
//    - The current year (hardcoded or use `new Date().getFullYear()`)
//    - A calculated value (e.g., years until 2030)
//
// 3. Write a function `describe` that takes a `value: unknown` and returns
//    a string describing its type using `typeof`.
//    Example: describe(42) → "This is a number"
//
// Uncomment and complete below:

// Challenge 1:
// let temperature: ??? = ???;
// temperature = ???;

// Challenge 2:
// const bio = `???`;

// Challenge 3:
// function describe(value: unknown): string {
//   ???
// }

// =============================================================================
// NEXT: Lesson 2 — Functions
// Run: deno task 02 (after creating 02-functions/main.ts)
// =============================================================================
