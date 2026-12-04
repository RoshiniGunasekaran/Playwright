export const customer = {
    valid: { firstName: 'Roshini', lastName: 'G', postalCode: '636001' },
    noFirstName: { firstName: '', lastName: 'G', postalCode: '636001' },
    noLastName: { firstName: 'Roshini', lastName: '', postalCode: '636001' },
    noPostalCode: { firstName: 'Roshini', lastName: 'G', postalCode: '' },
};

export const checkoutMessages = {
    firstNameRequired: 'First Name is required',
    lastNameRequired: 'Last Name is required',
    postalCodeRequired: 'Postal Code is required',
    thankYou: 'Thank you for your order!',
};

export const products = {
    backpack: { name: 'Sauce Labs Backpack', price: '29.99' },
    bikeLight: { name: 'Sauce Labs Bike Light', price: '9.99' },
};