import * as fs from 'fs';
import * as path from 'path';

// Reads one json file from the test-data folder and gives back the data.
// Example: const loginData = readJson<LoginData>('login-data.json');
export function readJson<T>(fileName: string): T {
    const fullPath = path.join(__dirname, '..', 'test-data', fileName);
    const text = fs.readFileSync(fullPath, 'utf-8');
    return JSON.parse(text) as T;
}
