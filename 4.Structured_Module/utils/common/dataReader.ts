import * as fs from 'fs';
import * as path from 'path';

// The "data" folder of the project. __dirname is the folder of THIS file (utils/common),
// so '..', '..' goes two folders up to the project root.
const dataFolder = path.resolve(__dirname, '..', '..', 'data');

// Reads one JSON file from the data folder and returns its content.
// <T> is a "generic": the caller tells TypeScript what shape the data has.
// Example: const users = readJson<Users>('users/users.json');
export function readJson<T>(relativePath: string): T {
  const fullPath = path.join(dataFolder, relativePath);

  let text: string;
  try {
    text = fs.readFileSync(fullPath, 'utf-8');
  } catch {
    throw new Error(`Could not read data file: data/${relativePath}`);
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(`Data file is not valid JSON: data/${relativePath}`);
  }
}
