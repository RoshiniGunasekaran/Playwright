// These "types" describe what is inside our JSON files.
// TypeScript uses them to warn us about spelling mistakes, and VS Code
// shows suggestions when we type  loginData.  or  users.

export type UserCredentials = {
  username: string;
  password: string;
};

export type Users = {
  validUser: UserCredentials & { fullName: string };
  lockedUser: UserCredentials;
};

// One row of a data-driven test: the input and the message we expect.
export type InvalidLoginRow = UserCredentials & {
  id: string;
  name: string;
  expectedMessage: string;
};

export type UsernameBoundaryRow = {
  id: string;
  name: string;
  length: number;
  expectedMessage: string;
};

export type LoginData = {
  paths: { login: string; dashboard: string; otpLogin: string };
  titles: { login: string; otpLogin: string; dashboard: string };
  messages: { accountLocked: string; sessionRequired: string; loggedOut: string };
  dashboard: { welcomePrefix: string; methodPassword: string; methodOtp: string };
  session: { cookieName: string; rememberMeDays: number };
  invalidLogins: InvalidLoginRow[];
  usernameBoundaries: UsernameBoundaryRow[];
};

export type InvalidPhoneRow = {
  id: string;
  name: string;
  phone: string;
  expectedMessage: string;
};

export type InvalidOtpRow = {
  id: string;
  name: string;
  otp: string;
  expectedMessage: string;
};

export type OtpData = {
  otpLength: number;
  maxAttempts: number;
  smsOtpPattern: string; // a regular expression written as text
  dashboardName: string; // name the dashboard shows after an OTP login
  messages: {
    otpSent: string;
    otpResent: string;
    invalidOtp: string;
    attemptsLeft: string;
    locked: string;
    expired: string;
    notRequested: string;
  };
  invalidPhones: InvalidPhoneRow[];
  invalidOtps: InvalidOtpRow[];
};
