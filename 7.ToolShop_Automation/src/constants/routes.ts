// Toolshop uses hash routing, so every path starts with "#/".
// Paths were taken from the app's Angular routes; confirm register and contact on the live site.
export const routes = {
  home: '#/',
  login: '/auth/login',
  register: '/auth/register',
  cart: '/cart',
  checkout: '/checkout',
  contact: '/contact',
  account: '/account',
} as const;
