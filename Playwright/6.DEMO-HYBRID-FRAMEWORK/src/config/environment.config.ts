import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({
  path: path.resolve(process.cwd(), 'src/resource/localConfig.env'),
});

// Validate required configuration
const baseUrl = process.env.BASE_URL;

if (!baseUrl) {
  throw new Error('BASE_URL is missing in localConfig.env');
}

export const environmentConfig = {
  baseUrl,
};
