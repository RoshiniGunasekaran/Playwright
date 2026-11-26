// =====================================================================
// src/test-data/checkout-data.ts
// PURPOSE : Customer details typed into the checkout form, plus the
//           tax rate used to check the order total.
// =====================================================================
import { checkoutErrors } from './messages';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

// Fixed, simple customer used when the exact values do not matter.
export const validCustomer: Customer = {
  firstName: 'Asha',
  lastName: 'Kumar',
  postalCode: '636001',
};

// Special characters should be accepted by the form.
export const specialCharCustomer: Customer = {
  firstName: "D'Souza",
  lastName: 'Anne-Marie',
  postalCode: 'AB1 2CD',
};

// SauceDemo adds 8% tax to the item total.
export const TAX_RATE = 0.08;

// Rows for the "missing field" tests on the checkout form.
export const missingFieldCases = [
  {
    name: 'first name missing',
    customer: { firstName: '', lastName: 'Kumar', postalCode: '636001' },
    expectedError: checkoutErrors.firstNameRequired,
  },
  {
    name: 'last name missing',
    customer: { firstName: 'Asha', lastName: '', postalCode: '636001' },
    expectedError: checkoutErrors.lastNameRequired,
  },
  {
    name: 'postal code missing',
    customer: { firstName: 'Asha', lastName: 'Kumar', postalCode: '' },
    expectedError: checkoutErrors.postalCodeRequired,
  },
  {
    name: 'all fields empty',
    customer: { firstName: '', lastName: '', postalCode: '' },
    expectedError: checkoutErrors.firstNameRequired, // the first missing field is reported
  },
];
