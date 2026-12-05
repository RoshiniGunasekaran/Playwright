
export class UserData {

    // Valid Customer
    public static customerEmail: string = 'customer@practicesoftwaretesting.com';
    public static customerPassword: string = 'welcome01';


    // Invalid User
    public static invalidEmail: string = 'nobody@example.com';
    public static invalidPassword: string = 'WrongPassword1';

    // Registration User
    public static firstName: string = 'QA';
    public static lastName: string = 'Tester';
    public static registrationPassword: string = 'QaTest#2026secure';

    // Unique Registration Email
    public static newEmail(): string {
        return `qa+${Date.now()}@example.com`;
    }
}
