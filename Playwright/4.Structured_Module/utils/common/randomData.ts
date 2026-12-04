// Random data helpers. They work for any website.

// Gives a text of random digits, for example randomDigits(4) -> "5071"
export function randomDigits(length: number): string {
  let digits = '';
  for (let i = 0; i < length; i++) {
    digits += Math.floor(Math.random() * 10);
  }
  return digits;
}

// Gives a random 10-digit mobile number that starts with 6, 7, 8 or 9.
// Every test uses its own number, so tests never disturb each other.
export function randomPhoneNumber(): string {
  const firstDigit = 6 + Math.floor(Math.random() * 4);
  return String(firstDigit) + randomDigits(9);
}

// Repeats one character to build a text of an exact length.
// Used for boundary tests, for example makeString(51) -> 51 times "a"
export function makeString(length: number, character: string = 'a'): string {
  return character.repeat(length);
}
