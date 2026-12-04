// =====================================================================
// src/config/env.ts
// PURPOSE : Read values from the .env file in ONE place.
//
// HOW IT WORKS (read top to bottom):
//   1. dotenv reads the ".env" file and puts every line into process.env.
//   2. getRequired() reads one value and STOPS with a clear message if it
//      is missing. A clear message now is better than a confusing
//      "undefined" error deep inside a test later.
//   3. We export one object called ENV. Every other file imports ENV
//      instead of touching process.env directly.
// =====================================================================
import dotenv from 'dotenv';
import path from 'path';

// Load the .env file that sits in the project root (one folder above /config).
// "quiet: true" stops dotenv from printing a tip line on every run.
dotenv.config({ path: path.resolve(__dirname, '..', '..', '.env'), quiet: true });

// Reads one variable and fails early with a helpful message if it is missing.
function getRequired(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable "${name}". ` +
        `Copy .env.example to .env and fill it in (or set it in your CI settings).`
    );
  }
  return value;
}

// The one object the rest of the framework uses.
export const ENV = {
  baseUrl: getRequired('BASE_URL'),
  password: getRequired('SAUCE_PASSWORD'),
  users: {
    standard: getRequired('STANDARD_USER'),
    lockedOut: getRequired('LOCKED_OUT_USER'),
    problem: getRequired('PROBLEM_USER'),
    performanceGlitch: getRequired('PERFORMANCE_GLITCH_USER'),
    error: getRequired('ERROR_USER'),
    visual: getRequired('VISUAL_USER'),
  },
};
