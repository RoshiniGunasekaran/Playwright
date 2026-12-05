/**
 * Admin account and admin test data. Credentials are placeholders until a verified
 * admin account is entered here. Admin tests fail with a clear message while the
 * placeholders are still in place. Do not put admin credentials in .env.
 */
export class AdminData {
    public static adminEmail: string = 'REPLACE_WITH_ADMIN_EMAIL';
    public static adminPassword: string = 'REPLACE_WITH_ADMIN_PASSWORD';

    public static isConfigured(): boolean {
        return !AdminData.adminEmail.startsWith('REPLACE_') && !AdminData.adminPassword.startsWith('REPLACE_');
    }

    /** Unique product name for create, update and delete tests. */
    public static newProductName(): string {
        return `QA-${Date.now()}`;
    }
}
