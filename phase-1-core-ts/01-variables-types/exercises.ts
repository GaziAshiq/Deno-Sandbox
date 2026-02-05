// =============================================================================
// Phase 1, Lesson 1: EXERCISES — Variables, Primitives & Basic Types
// =============================================================================
// Complete each exercise by replacing the TODO comments with your code.
// Run: deno check exercises.ts  (verify types)
// Run: deno run exercises.ts    (see output)
// =============================================================================

// -----------------------------------------------------------------------------
// Exercise 1: Basic Types (Easy)
// -----------------------------------------------------------------------------
// Declare variables with EXPLICIT type annotations for a student record.
// Python equivalent: you'd use type hints like `name: str = "Alice"`

// TODO: Declare `studentName` as a string, assign your name
// TODO: Declare `studentAge` as a number, assign your age
// TODO: Declare `isEnrolled` as a boolean, assign true
// TODO: Declare `gpa` as a number, assign a decimal like 3.85

// Uncomment and fix:
// const studentName = ???;
// const studentAge = ???;
// const isEnrolled = ???;
// const gpa = ???;

// Uncomment when done:
// console.log("Exercise 1:", studentName, studentAge, isEnrolled, gpa);

// -----------------------------------------------------------------------------
// Exercise 2: null vs undefined (Medium)
// -----------------------------------------------------------------------------
// Python has only `None`. TypeScript has TWO "nothing" values.
// Your task: Understand WHEN to use each.

// Scenario: A function that looks up a user by ID.
// - Returns the user's name if found
// - Returns `null` if user doesn't exist (deliberate "no result")
//
// Python equivalent:
//   def find_user(user_id: int) -> str | None:
//       users = {1: "Alice", 2: "Bob"}
//       return users.get(user_id)  # Returns None if not found

// TODO: Complete this function
// Hint: The return type should be `string | null`
function findUser(userId: number): string | null {
  const users: Record<number, string> = { 1: "Alice", 2: "Bob", 3: "Charlie" };

  // TODO: Return the user's name if found, or null if not found
  // Hint: Use `users[userId]` but remember it might be undefined
  // You need to convert undefined → null for this exercise
  const _user = users[userId]; // Use this variable in your solution
  return null; // Replace this line with your implementation
}

// Test your function:
console.log("Exercise 2:");
console.log("  findUser(1):", findUser(1)); // Should print: Alice
console.log("  findUser(2):", findUser(2)); // Should print: Bob
console.log("  findUser(99):", findUser(99)); // Should print: null

// -----------------------------------------------------------------------------
// Exercise 3: Template Literals (Easy)
// -----------------------------------------------------------------------------
// Python: f"Hello {name}, you have {count} messages"
// TypeScript: `Hello ${name}, you have ${count} messages`

// TODO: Create a template literal that produces this EXACT output:
// "Welcome, [NAME]! You have [X] unread messages and your balance is $[Y]."
// where NAME=your name, X=5, Y=142.50

const _yourName = "Ashiq"; // Change to your name (rename without _ when using)
const _unreadCount = 5;
const _accountBalance = 142.5;

// TODO: Build the welcome message using the variables above (remove _ prefix)
// const welcomeMessage = `...`;

// Uncomment when done:
// console.log("Exercise 3:", welcomeMessage);

// -----------------------------------------------------------------------------
// Exercise 4: Type Inference vs Annotation (Medium)
// -----------------------------------------------------------------------------
// TypeScript can INFER types. You don't always need to annotate.
// Rule: Annotate function params/returns. Let TS infer local variables.

// Below are OVER-ANNOTATED examples. Remove UNNECESSARY type annotations
// while keeping the code working. The goal: minimal but correct typing.

// TODO: Remove unnecessary type annotations (keep only what's needed)

// Example A: Variable with obvious literal
const _maxRetries: number = 3; // Is `: number` needed here?

// Example B: Variable initialized from another
const _baseUrl: string = "https://api.example.com";
const _apiEndpoint: string = _baseUrl + "/users"; // Is `: string` needed?

// Example C: Function - which annotations are required?
function calculateTotal(
  price: number,
  quantity: number,
  taxRate: number
): number {
  const subtotal: number = price * quantity; // Is `: number` needed?
  const tax: number = subtotal * taxRate; // Is `: number` needed?
  const total: number = subtotal + tax; // Is `: number` needed?
  return total;
}

console.log("Exercise 4:", calculateTotal(10, 3, 0.08));

// Write your cleaned-up version below (or modify above):
// The goal: same functionality, fewer `: type` annotations

// -----------------------------------------------------------------------------
// Exercise 5: typeof Guards (Hard — Preview of Lesson 5)
// -----------------------------------------------------------------------------
// Write a function that accepts `string | number | boolean` and returns
// a descriptive string based on the actual runtime type.
//
// Python equivalent:
//   def describe(value: str | int | bool) -> str:
//       if isinstance(value, bool):  # Check bool FIRST (bool is subclass of int)
//           return f"Boolean: {value}"
//       elif isinstance(value, int):
//           return f"Number: {value}"
//       elif isinstance(value, str):
//           return f"String with {len(value)} chars"

// TODO: Complete this function using `typeof` operator
// Hint: typeof returns "string", "number", or "boolean"
// GOTCHA: In TypeScript (unlike Python), boolean is NOT a subtype of number
function describeValue(value: string | number | boolean): string {
  // TODO: Use typeof to check the type and return appropriate string
  // - If string: return "String with X characters" (use .length)
  // - If number: return "Number: X"
  // - If boolean: return "Boolean: true" or "Boolean: false"

  console.log("Received:", value); // Remove this line when implementing
  return "TODO"; // Replace this with your typeof checks
}

// Test your function:
console.log("Exercise 5:");
console.log('  describeValue("hello"):', describeValue("hello")); // String with 5 characters
console.log("  describeValue(42):", describeValue(42)); // Number: 42
console.log("  describeValue(true):", describeValue(true)); // Boolean: true
console.log('  describeValue(""):', describeValue("")); // String with 0 characters

// =============================================================================
// SCORING GUIDE
// =============================================================================
// Exercise 1: 1 point  — Basic type annotations
// Exercise 2: 2 points — null vs undefined understanding
// Exercise 3: 1 point  — Template literal syntax
// Exercise 4: 2 points — Understanding type inference
// Exercise 5: 3 points — typeof and control flow
//
// Total: 9 points
// 7-9: Ready for Lesson 2
// 4-6: Review main.ts sections you struggled with
// 0-3: Re-read main.ts completely before proceeding
// =============================================================================
