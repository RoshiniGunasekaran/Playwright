export const users = {
    standard: { username: 'standard_user', password: 'secret_sauce' },
    lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
    wrongPassword: { username: 'standard_user', password: 'wrong_password' },
    wrongUsername: { username: 'wrong_user', password: 'secret_sauce' },
    wrongBoth: { username: 'wrong_user', password: 'wrong_password' },
    emptyUsername: { username: '', password: 'secret_sauce' },
    emptyPassword: { username: 'standard_user', password: '' },
    emptyBoth: { username: '', password: '' },
};

export const loginMessages = {
    invalidCredentials: 'Username and password do not match any user in this service',
    usernameRequired: 'Username is required',
    passwordRequired: 'Password is required',
    lockedOut: 'this user has been locked out',
};