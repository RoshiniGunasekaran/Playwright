// =====================================================================
// src/utils/logger.ts
// PURPOSE : Print clear, time-stamped messages in the terminal so you can
//           follow what a test is doing (guide step 09 - logging).
//
// RULE: never log passwords, tokens or personal data.
// =====================================================================

function timestamp(): string {
  return new Date().toISOString();
}

export const log = {
  info(message: string): void {
    console.log(`[${timestamp()}] [INFO] ${message}`);
  },
  warn(message: string): void {
    console.log(`[${timestamp()}] [WARN] ${message}`);
  },
};
