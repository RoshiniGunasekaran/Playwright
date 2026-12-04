
/** Formats a number as a SauceDemo price: 29.99 -> '$29.99'. */
export const formatPrice = (amount: number): string => `$${amount.toFixed(2)}`;