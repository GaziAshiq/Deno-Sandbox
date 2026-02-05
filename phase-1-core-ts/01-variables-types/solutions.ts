// =============================================================================
// Phase 1, Lesson 1: SOLUTIONS — Variables, Primitives & Basic Types
// =============================================================================
// Reference implementations. Compare with your exercises.ts after attempting.
// Run: deno run solutions.ts
// =============================================================================

console.log("=== LESSON 1 SOLUTIONS ===\n");

// -----------------------------------------------------------------------------
// Exercise 1: Basic Types — SOLUTION
// -----------------------------------------------------------------------------
// Python: name: str = "Ashiq"
// TS: const name: string = "Ashiq"

const studentName: string = "Ashiq";
const studentAge: number = 28;
const isEnrolled: boolean = true;
const gpa: number = 3.85;

console.log("Exercise 1:", studentName, studentAge, isEnrolled, gpa);

// KEY INSIGHT: These annotations are technically optional because TS can infer
// from the literal values. But for learning, explicit is clearer.

// -----------------------------------------------------------------------------
// Exercise 2: null vs undefined — SOLUTION
// -----------------------------------------------------------------------------
// Python: return users.get(user_id)  # Returns None if missing

function findUser(userId: number): string | null {
  const users: Record<number, string> = { 1: "Alice", 2: "Bob", 3: "Charlie" };

  // users[userId] returns string | undefined (because of noUncheckedIndexedAccess)
  // We convert undefined → null to match our return type
  const user = users[userId];
  return user !== undefined ? user : null;

  // Alternative one-liner using nullish coalescing:
  // return users[userId] ?? null;
}

console.log("\nExercise 2:");
console.log("  findUser(1):", findUser(1)); // Alice
console.log("  findUser(2):", findUser(2)); // Bob
console.log("  findUser(99):", findUser(99)); // null

// KEY INSIGHT:
// - undefined = "property doesn't exist" (what users[99] naturally returns)
// - null = "we explicitly checked and there's no value" (deliberate absence)
// - Converting undefined→null makes our API clearer: null means "not found"

// COMMON MISTAKE:
// return users[userId] || null;  // WRONG! This returns null for user "0" or ""

// -----------------------------------------------------------------------------
// Exercise 3: Template Literals — SOLUTION
// -----------------------------------------------------------------------------
// Python: f"Welcome, {name}! You have {count} unread messages..."

const yourName = "Ashiq";
const unreadCount = 5;
const accountBalance = 142.5;

const welcomeMessage =
  `Welcome, ${yourName}! You have ${unreadCount} unread messages and your balance is $${accountBalance}.`;

console.log("\nExercise 3:", welcomeMessage);

// KEY INSIGHT: Template literals use backticks ` not quotes ' or "
// Expressions inside ${} can be any valid JS expression:
//   ${2 + 2}              → 4
//   ${name.toUpperCase()} → ASHIQ
//   ${items.length}       → 3

// -----------------------------------------------------------------------------
// Exercise 4: Type Inference vs Annotation — SOLUTION
// -----------------------------------------------------------------------------
// Rule: Annotate function parameters and return types. Let TS infer the rest.

// CLEANED UP VERSION:

// A: No annotation needed - TS infers `number` from literal 3
const maxRetriesClean = 3;

// B: No annotation needed on apiEndpoint - TS infers from concatenation
const baseUrlClean = "https://api.example.com";
const apiEndpointClean = baseUrlClean + "/users";

// C: Keep param annotations, return type optional but good for documentation
// Remove ALL local variable annotations - they're inferred
function calculateTotalClean(
  price: number,
  quantity: number,
  taxRate: number
): number {
  const subtotal = price * quantity; // TS knows: number * number = number
  const tax = subtotal * taxRate; // TS knows: number * number = number
  const total = subtotal + tax; // TS knows: number + number = number
  return total;
}

console.log("\nExercise 4:", calculateTotalClean(10, 3, 0.08));
console.log("  Cleaned vars:", maxRetriesClean, apiEndpointClean);

// KEY INSIGHT:
// - Function PARAMETERS: Always annotate (TS can't know what you'll pass)
// - Function RETURN: Annotate for public APIs, optional for private helpers
// - Local VARIABLES: Almost never annotate (TS infers from assignment)

// WHEN TO ANNOTATE VARIABLES:
// 1. When the inferred type is too narrow: `let items = []` → items: string[]
// 2. When you want a union type: `let result: string | null = null`
// 3. When declaration and assignment are separate: `let user: User;`

// -----------------------------------------------------------------------------
// Exercise 5: typeof Guards — SOLUTION
// -----------------------------------------------------------------------------
// Python: isinstance(value, str) → typeof value === "string"

function describeValue(value: string | number | boolean): string {
  if (typeof value === "string") {
    // Inside this block, TS KNOWS value is string (type narrowing)
    return `String with ${value.length} characters`;
  } else if (typeof value === "number") {
    // Inside this block, TS KNOWS value is number
    return `Number: ${value}`;
  } else {
    // Only boolean remains (TS knows this through elimination)
    return `Boolean: ${value}`;
  }
}

console.log("\nExercise 5:");
console.log('  describeValue("hello"):', describeValue("hello"));
console.log("  describeValue(42):", describeValue(42));
console.log("  describeValue(true):", describeValue(true));
console.log('  describeValue(""):', describeValue(""));

// KEY INSIGHT: This is TYPE NARROWING — TS tracks the type through control flow
// After `if (typeof value === "string")`, TS knows value is string inside block

// typeof returns these strings at runtime:
// "string", "number", "boolean", "undefined", "object", "function", "symbol", "bigint"

// GOTCHA: typeof null === "object" (infamous JS quirk!)
// GOTCHA: typeof [] === "object" (arrays are objects)

// -----------------------------------------------------------------------------
// COMMON MISTAKES
// -----------------------------------------------------------------------------
console.log("\n=== COMMON MISTAKES TO AVOID ===");

// 1. Using || instead of ?? for nullish coalescing
const maybeZero: number | undefined = 0;
console.log("|| with 0:", maybeZero || "default"); // "default" (WRONG - 0 is falsy)
console.log("?? with 0:", maybeZero ?? "default"); // 0 (CORRECT - only null/undefined)

// 2. Confusing null and undefined
let notSet: string | undefined; // undefined = not assigned yet
const explicitlyEmpty: string | null = null; // null = intentionally empty
console.log("undefined variable:", notSet);
console.log("null variable:", explicitlyEmpty);

// 3. Over-annotating (redundant types)
// BAD:  const name: string = "Alice";
// GOOD: const name = "Alice";

// 4. Under-annotating (missing function params)
// BAD:  function greet(name) { ... }  // 'name' is implicitly 'any'
// GOOD: function greet(name: string) { ... }

console.log("\n=== ALL SOLUTIONS COMPLETE ===");
