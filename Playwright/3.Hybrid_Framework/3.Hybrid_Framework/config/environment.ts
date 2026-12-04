import * as dotenv from 'dotenv';

// Read the .env file (if it is there)
dotenv.config();

// The website address. It comes from .env, if not found we use the saucedemo link.
export const baseUrl = process.env.BASE_URL || 'https://www.saucedemo.com';

// The place where the saved login session is stored (made by tests/auth.setup.ts)
export const authFile = 'playwright/.auth/user.json';
