// =====================================================================
// src/test-data/users.ts
// PURPOSE : All the login accounts the tests use, in one place.
//
// The values come from ENV (the .env file), so no username or password
// is typed inside a test.
// =====================================================================
import { ENV } from '../config/env';

// A "type" (interface) describes the SHAPE of an object.
// Here: a user must have a username and a password, both text.
export interface User {
  username: string;
  password: string;
}

// Normal user - everything on the site should work.
export const standardUser: User = { username: ENV.users.standard, password: ENV.password };

// This account is blocked on purpose - login must be refused.
export const lockedOutUser: User = { username: ENV.users.lockedOut, password: ENV.password };

// "Special" users that SauceDemo provides to simulate buggy behaviour.
export const problemUser: User = { username: ENV.users.problem, password: ENV.password };
export const performanceGlitchUser: User = { username: ENV.users.performanceGlitch, password: ENV.password };
export const errorUser: User = { username: ENV.users.error, password: ENV.password };
export const visualUser: User = { username: ENV.users.visual, password: ENV.password };
