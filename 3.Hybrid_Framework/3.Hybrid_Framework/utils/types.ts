// These "types" tell TypeScript what is inside our json files.
// So when we write loginData.validUser. the VS Code shows username and password.

export type User = {
    username: string;
    password: string;
};

export type Product = {
    name: string;
    price: number;
};

export type Customer = {
    firstName: string;
    lastName: string;
    postalCode: string;
};

export type InvalidLogin = User & {
    testName: string;
    expectedMessage: string;
};

export type InvalidCustomer = Customer & {
    testName: string;
    expectedMessage: string;
};

export type LoginData = {
    validUser: User;
    lockedOutUser: User;
    messages: {
        invalidCredentials: string;
        usernameRequired: string;
        passwordRequired: string;
        lockedOut: string;
    };
    invalidLogins: InvalidLogin[];
};

export type ProductData = {
    backpack: Product;
    bikeLight: Product;
    boltTShirt: Product;
    allProducts: Product[];
};

export type CheckoutData = {
    validCustomer: Customer;
    messages: { thankYou: string };
    invalidCustomers: InvalidCustomer[];
};
