type Level = 'INFO' | 'WARN' | 'ERROR';

/**
 * Small logger for page actions. Write only what is safe to show: never log passwords.
 * Usage: const log = createLogger('LoginPage'); log.info('Signing in');
 */
export class Logger {
  constructor(private readonly scope: string) {}

  info(message: string): void {
    this.write('INFO', message);
  }

  warn(message: string): void {
    this.write('WARN', message);
  }

  error(message: string): void {
    this.write('ERROR', message);
  }

  private write(level: Level, message: string): void {
    console.log(`[${new Date().toISOString()}] [${level}] [${this.scope}] ${message}`);
  }
}

export function createLogger(scope: string): Logger {
  return new Logger(scope);
}