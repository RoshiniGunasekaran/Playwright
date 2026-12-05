import { test, expect } from '@base/customfixture';

test.describe('Authentication - Registration', () => {
  test('AUTH-001 Register with valid details', { annotation: { type: 'pending-validation', description: 'post-action success state (redirect, message) is not captured in the screenshots' } }, async ({ OpenApp }) => {
    const register = OpenApp.registerPage();
        await register.openRegisterPage();
        await register.registerNewUser();
        await register.expectRedirectedToLogin();
  });

  test('AUTH-002 Register with existing email', async ({ OpenApp }) => {
    const register = OpenApp.registerPage();
        await register.openRegisterPage();
        await register.submitRegistrationWithExistingEmail();
        await register.expectStillOnRegisterPage();
  });

  test('AUTH-003 Register with invalid email', async ({ OpenApp }) => {
    const register = OpenApp.registerPage();
        await register.openRegisterPage();
        await register.submitRegistrationWithInvalidEmail();
        await register.expectEmailError();
  });

  test('AUTH-004 Register with missing required fields', async ({ OpenApp }) => {
    const register = OpenApp.registerPage();
        await register.openRegisterPage();
        await register.submitEmptyRegistration();
        await register.expectValidationErrors();
  });

  test('AUTH-005 Register with password mismatch', { annotation: { type: 'pending-validation', description: 'the application has no confirm-password field; this test verifies that unsupported state' } }, async ({ OpenApp }) => {
    const register = OpenApp.registerPage();
        await register.openRegisterPage();
        await register.expectNoConfirmPasswordField();
  });

  test('AUTH-006 Register with invalid password', async ({ OpenApp }) => {
    const register = OpenApp.registerPage();
        await register.openRegisterPage();
        await register.submitRegistrationWithWeakPassword();
        await register.expectPasswordError();
  });
});
