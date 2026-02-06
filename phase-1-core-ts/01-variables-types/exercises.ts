// Lesson 1 Exercises — Variables & Types
// Implement each function. Run: deno test

// 1. Return user by ID, null if not found
export function findUser(userId: number): string | null {
  const users: Record<number, string> = { 1: "Alice", 2: "Bob", 3: "" };
  // Handle: users[3] is empty string "" (valid user, not missing)
  throw new Error("TODO");
}

// 2. Describe value's runtime type
export function describeValue(value: string | number | boolean): string {
  // "string: hello", "number: 42", "boolean: true"
  throw new Error("TODO");
}

// 3. Parse config with defaults (nullish coalescing)
export function parseConfig(input: {
  timeout?: number;
  retries?: number | null;
  debug?: boolean;
}): { timeout: number; retries: number; debug: boolean } {
  // Default: timeout=3000, retries=3, debug=false
  // Note: input.retries could be 0 (valid) or null/undefined (use default)
  throw new Error("TODO");
}

// 4. Format currency string
export function formatCurrency(
  amount: number,
  currency: "USD" | "EUR" | "BDT"
): string {
  // USD: "$1,234.56", EUR: "€1.234,56", BDT: "৳1,234.56"
  // Use Intl.NumberFormat
  throw new Error("TODO");
}

// 5. Safe JSON parse — return parsed object or null on failure
export function safeJsonParse(json: string): unknown {
  // Don't throw, return null for invalid JSON
  throw new Error("TODO");
}

// 6. Type-safe object access with default
export function getProperty<T>(
  obj: Record<string, T>,
  key: string,
  defaultValue: T
): T {
  // Return obj[key] if exists, else defaultValue
  throw new Error("TODO");
}

// 7. Exhaustive type check — handle all cases or fail at compile time
type Status = "pending" | "approved" | "rejected";
export function getStatusMessage(status: Status): string {
  // Return human-readable message for each status
  // Hint: use `never` type for exhaustive check
  throw new Error("TODO");
}

// 8. Template literal builder — SQL-safe string
export function buildQuery(
  table: string,
  columns: string[],
  whereClause?: string
): string {
  // "SELECT col1, col2 FROM table" or "SELECT ... FROM table WHERE ..."
  // Validate: table/columns must be alphanumeric + underscore only
  throw new Error("TODO");
}
