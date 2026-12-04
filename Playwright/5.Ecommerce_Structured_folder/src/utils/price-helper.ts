// =====================================================================
// src/utils/price-helper.ts
// PURPOSE : Small money helpers used by the cart and checkout tests.
//
// WHY A HELPER? The website shows prices as TEXT like "$29.99" or
// "Item total: $39.98". To compare numbers we must convert text -> number.
// =====================================================================
import { TAX_RATE } from '../test-data/checkout-data';

// "Item total: $39.98"  ->  39.98
export function parsePrice(text: string): number {
  const match = text.match(/(\d+\.\d{2})/);
  if (!match) {
    throw new Error(`Could not find a price in the text: "${text}"`);
  }
  return Number(match[1]);
}

// Round to 2 decimal places (money has cents only).
export function roundToTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

// 29.99  ->  "$29.99"
export function formatMoney(value: number): string {
  return `$${value.toFixed(2)}`;
}

// Tax = item total x 8%, rounded to cents.
export function calculateTax(itemTotal: number): number {
  return roundToTwo(itemTotal * TAX_RATE);
}

// Add a list of prices together.
export function sumPrices(prices: number[]): number {
  return roundToTwo(prices.reduce((total, price) => total + price, 0));
}
