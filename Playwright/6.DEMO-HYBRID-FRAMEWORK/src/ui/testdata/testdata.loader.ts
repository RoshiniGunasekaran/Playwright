import data from './testdata.json';

// Types are inferred from the JSON itself, so there is nothing to keep in sync by hand.
export const testData = data;
export type TestData = typeof data;

/** Formats a number as a SauceDemo price: 29.99 -> '$29.99'. */
export const formatPrice = (amount: number): string => `$${amount.toFixed(2)}`;
