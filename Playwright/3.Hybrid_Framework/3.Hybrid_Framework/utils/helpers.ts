// Small helper functions. They have no page or browser code, only plain logic.

// Adds all the prices and gives the total with 2 decimals.
// Example: sumPrices([29.99, 9.99]) -> 39.98
// We use toFixed(2) because JavaScript sometimes gives 39.980000000000004
export function sumPrices(prices: number[]): number {
    let total = 0;
    for (const price of prices) {
        total = total + price;
    }
    return Number(total.toFixed(2));
}

// Makes a different name every time, so the data is not the same in each run.
// Example: randomName('User') -> User48213
export function randomName(prefix: string): string {
    const number = Math.floor(Math.random() * 100000);
    return prefix + number;
}

// Makes a random 6 digit postal code.
export function randomPostalCode(): string {
    return String(Math.floor(100000 + Math.random() * 900000));
}
