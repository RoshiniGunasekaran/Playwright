export const userTypes = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
  error: 'error_user',
  visual: 'visual_user',
};

export const loginCredentials = {
  password: 'secret_sauce',
  invalidPassword: 'wrong_password',
};

export type UserRole = keyof typeof userTypes;
