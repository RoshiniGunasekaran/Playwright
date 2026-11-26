// =====================================================================
// src/test-data/login-data.ts
// PURPOSE : A table of WRONG login attempts. One test is created for
//           each row (this is called "data-driven testing").
//
// To add a new negative case you add ONE row here - no new test code.
// =====================================================================
import { ENV } from '../config/env';
import { loginErrors } from './messages';

export interface InvalidLoginCase {
  name: string; // shown in the test report
  username: string;
  password: string;
  expectedError: string;
}

export const invalidLoginCases: InvalidLoginCase[] = [
  {
    name: 'empty username and empty password',
    username: '',
    password: '',
    expectedError: loginErrors.usernameRequired,
  },
  {
    name: 'empty username with a password',
    username: '',
    password: ENV.password,
    expectedError: loginErrors.usernameRequired,
  },
  {
    name: 'username with empty password',
    username: ENV.users.standard,
    password: '',
    expectedError: loginErrors.passwordRequired,
  },
  {
    name: 'valid username with wrong password',
    username: ENV.users.standard,
    password: 'wrong_password',
    expectedError: loginErrors.noMatch,
  },
  {
    name: 'unknown username',
    username: 'not_a_real_user',
    password: ENV.password,
    expectedError: loginErrors.noMatch,
  },
  {
    name: 'username in UPPER CASE (logins are case sensitive)',
    username: ENV.users.standard.toUpperCase(),
    password: ENV.password,
    expectedError: loginErrors.noMatch,
  },
  {
    name: 'SQL injection text in the username',
    username: "' OR 1=1 --",
    password: ENV.password,
    expectedError: loginErrors.noMatch,
  },
];
