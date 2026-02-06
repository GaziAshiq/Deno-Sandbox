// Lesson 1 Exercises — Variables, Primitives & Basic Types
// Only concepts from Lesson 1: let/const, primitives, null/undefined, template literals, typeof
// Run: cd phase-1-core-ts && deno task test:01

// =============================================================================
// Exercise 1: Declare variables with correct types
// =============================================================================
// Python: name: str = "value"
// TS: const name: string = "value"

export const ex1_username: string = "TODO"; // Your name
export const ex1_age: number = 0; // Your age
export const ex1_isStudent: boolean = false; // Are you a student?
export const ex1_balance: number = 0.0; // Account balance with decimals

// =============================================================================
// Exercise 2: null vs undefined
// =============================================================================
// undefined = not yet assigned, property doesn't exist
// null = intentionally empty (you chose to set it)

// 2a: Declare a variable that CAN be a string OR undefined (not assigned yet)
export let ex2a_middleName: string | undefined;

// 2b: Declare a variable that IS a string OR null (intentionally no value)
export const ex2b_nickname: string | null = null; // Set to null or a string

// 2c: This user lookup returned undefined (not found) - convert to null
//     Python: value if value is not None else None
//     TS: value !== undefined ? value : null
const foundUser: string | undefined = undefined;
export const ex2c_user: string | null = foundUser !== undefined
  ? foundUser
  : null;

// =============================================================================
// Exercise 3: Template literals
// =============================================================================
// Python: f"Hello {name}, you are {age} years old"
// TS: `Hello ${name}, you are ${age} years old`

const productName = "TypeScript Course";
const price = 49.99;
const quantity = 2;

// Create a receipt string: "2x TypeScript Course = $99.98"
// Hint: use template literal with expression ${price * quantity}
export const ex3_receipt: string = `TODO`; // Replace with template literal

// =============================================================================
// Exercise 4: typeof operator
// =============================================================================
// Python: type(x).__name__
// TS: typeof x (returns "string", "number", "boolean", "undefined", "object")

const mystery1 = "hello";
const mystery2 = 42;
const mystery3 = true;
const mystery4 = null;
const mystery5 = undefined;

// Use typeof to get the type as a string
export const ex4_type1: string = typeof mystery1;
export const ex4_type2: string = typeof mystery2;
export const ex4_type3: string = typeof mystery3;
export const ex4_type4: string = typeof mystery4; // Gotcha! What does typeof null return?
export const ex4_type5: string = typeof mystery5;

// =============================================================================
// Exercise 5: Type inference - when to annotate?
// =============================================================================
// Rule: TS infers from literals. Annotate when type isn't obvious.

// 5a: Remove unnecessary annotation (TS can infer from "hello")
export const ex5a_greeting: string = "hello"; // Can you remove `: string`?

// 5b: This NEEDS annotation - explain why in a comment
export let ex5b_counter: number; // Why is annotation needed here?
ex5b_counter = 0;

// 5c: What type does TS infer for this array?
export const ex5c_numbers = [1, 2, 3]; // What is the inferred type?

// 5d: What type does TS infer for this?
export const ex5d_mixed = [1, "two", 3]; // What is the inferred type?

// =============================================================================
// Exercise 6: Nullish values and equality
// =============================================================================
// == (loose equality) vs === (strict equality)
// TS convention: always use ===

const a = null;
const b = undefined;

// Are these equal with == (loose)?
export const ex6a_looseEqual: boolean = a == b; // true or false?

// Are these equal with === (strict)?
export const ex6b_strictEqual: boolean = a === b; // true or false?

// What is: null == 0?
export const ex6c_nullZero: boolean = null == 0; // true or false?
