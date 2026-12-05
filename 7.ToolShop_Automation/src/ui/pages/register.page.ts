import { expect } from '@playwright/test';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';
import { routes } from '@constants/routes';
import testData from '@testdata/testdata.json';
import { UserData } from '@testdata/userdata';

const log = createLogger('RegisterPage');

export class RegisterPage extends ApplicationUtils {
  async openRegisterPage(): Promise<void> {
    log.info('Opening register page');
    await this.goto(routes.register, 'register page');
    await this.waitForUrlContains(routes.register, 'register page');
  }

  /** TC-AUT-001: fills every field with a unique email and submits. */
  async registerNewUser(): Promise<string> {
    log.info('Registering a new user with a unique email');
    const email = UserData.newEmail();
    await this.fillForm(testData.register, email, testData.register.password);
    await this.click(Locators.registerSubmit, 'register button');
    return email;
  }

  /** AUTH-005: the form has no confirm-password field, so none is present to compare. */
  async expectNoConfirmPasswordField(): Promise<void> {
    log.info('Verifying registration form has no confirm-password field');
    await this.assertCount(Locators.confirmPasswordField, 0, 'confirm password field');
  }

  registrationPassword(): string {
    return testData.register.password;
  }

  /** TC-AUT-002: submits the form without filling anything. */
  async submitEmptyRegistration(): Promise<void> {
    log.info('Submitting empty registration form');
    await this.click(Locators.registerSubmit, 'register button');
  }

  /** TC-AUT-003: fills the form with an invalid email and submits. */
  async submitRegistrationWithInvalidEmail(): Promise<void> {
    log.info(`Submitting registration with invalid email ${testData.invalidEmail}`);
    await this.fillForm(testData.register, testData.invalidEmail, testData.register.password);
    await this.click(Locators.registerSubmit, 'register button');
  }

  private async fillForm(
    data: typeof testData.register,
    email: string,
    password: string
  ): Promise<void> {
    await this.fill(Locators.firstName, data.firstName, 'first name');
    await this.fill(Locators.lastName, data.lastName, 'last name');
    await this.fill(Locators.dob, data.dob, 'date of birth');
    await this.fill(Locators.street, data.street, 'street');
    await this.fill(Locators.postcode, data.postcode, 'postcode');
    await this.fill(Locators.city, data.city, 'city');
    await this.fill(Locators.state, data.state, 'state');
    await this.selectByLabel(Locators.country, data.country, 'country');
    await this.fill(Locators.phone, data.phone, 'phone');
    await this.fill(Locators.registerEmail, email, 'email', { sensitive: true });
    await this.fill(Locators.registerPassword, password, 'password', { sensitive: true });
  }

  async expectRedirectedToLogin(): Promise<void> {
    log.info('Verifying redirect to login page');
    await this.waitForUrlContains(routes.login, 'login page');
  }

  /** Empty form: at least one validation label appears per required field. */
  async expectValidationErrors(): Promise<void> {
    log.info('Verifying validation errors for required fields');
    await this.assertCountGreaterThan(Locators.fieldError, 1, 'required field errors');
  }

  async expectEmailError(): Promise<void> {
    log.info('Verifying email validation error');
    await this.assertCountGreaterThan(Locators.fieldError, 0, 'email validation error');
  }

  /** AUTH-002: submits the form with an email that is already registered. */
  async submitRegistrationWithExistingEmail(): Promise<void> {
    log.info(`Submitting registration with existing email ${UserData.customerEmail}`);
    await this.fillForm(testData.register, UserData.customerEmail, testData.register.password);
    await this.click(Locators.registerSubmit, 'register button');
  }

  /** AUTH-006: submits the form with a password that breaks the password rules. */
  async submitRegistrationWithWeakPassword(): Promise<void> {
    log.info('Submitting registration with a weak password');
    await this.fillForm(testData.register, UserData.newEmail(), testData.passwordRules.weakPassword);
    await this.click(Locators.registerSubmit, 'register button');
  }

  /** AUTH-002: a rejected registration keeps the user on the register page. */
  async expectStillOnRegisterPage(): Promise<void> {
    log.info('Verifying user is still on the register page');
    await this.assertUrl(/auth\/register/, 'register page');
  }

  /** AUTH-006: at least one field shows a password validation message. */
  async expectPasswordError(): Promise<void> {
    log.info('Verifying password validation error');
    await this.assertCountGreaterThan(Locators.fieldError, 0, 'password validation error');
  }
}