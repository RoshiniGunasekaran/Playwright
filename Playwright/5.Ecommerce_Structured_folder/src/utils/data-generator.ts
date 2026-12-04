// =====================================================================
// src/utils/data-generator.ts
// PURPOSE : Create a NEW, unique customer every time it is called
//           (guide step 04 - "create unique records").
//
// WHY? Unique data means tests never collide when they run in
// parallel and never depend on leftovers from a previous run.
// =====================================================================
import { Customer } from '../test-data/checkout-data';

export function generateCustomer(): Customer {
  // Date.now() = current time in milliseconds; random adds extra safety.
  const unique = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    firstName: `Test${unique}`,
    lastName: `User${unique}`,
    // Take the last 6 digits to make a postal-code-like number.
    postalCode: unique.slice(-6),
  };
}
