import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';
import { routes } from '@constants/routes';
import testData from '@testdata/testdata.json';

const log = createLogger('ContactPage');

export class ContactPage extends ApplicationUtils {
  async openContactPage(): Promise<void> {
    log.info('Opening contact page');
    await this.goto(routes.contact, 'contact page');
    await this.waitForUrlContains(routes.contact, 'contact page');
  }

  /** TC-CON-001 */
  async submitValidContactForm(): Promise<void> {
    log.info('Submitting valid contact form');
    await this.fillForm(testData.contact.email, testData.contact.message);
    await this.click(Locators.contactSubmit, 'send button');
  }

  /** TC-CON-002 */
  async submitEmptyContactForm(): Promise<void> {
    log.info('Submitting empty contact form');
    await this.click(Locators.contactSubmit, 'send button');
  }

  /** TC-CON-003 */
  async submitContactWithInvalidEmail(): Promise<void> {
    log.info(`Submitting contact form with invalid email ${testData.contact.invalidEmail}`);
    await this.fillForm(testData.contact.invalidEmail, testData.contact.message);
    await this.click(Locators.contactSubmit, 'send button');
  }

  private async fillForm(email: string, message: string): Promise<void> {
    await this.fill(Locators.contactName, testData.contact.name, 'name');
    await this.fill(Locators.contactEmail, email, 'email');
    await this.selectByLabel(Locators.contactSubject, testData.contact.subject, 'subject');
    await this.fill(Locators.contactMessage, message, 'message');
  }

  async expectSuccessMessage(): Promise<void> {
    log.info('Verifying success message is shown');
    await this.assertVisible(Locators.contactSuccess, 'success message');
  }

  async expectRequiredFieldErrors(): Promise<void> {
    log.info('Verifying required-field errors');
    await this.assertCountGreaterThan(Locators.fieldError, 1, 'required field errors');
  }

  async expectEmailError(): Promise<void> {
    log.info('Verifying email error');
    await this.assertCountGreaterThan(Locators.fieldError, 0, 'email error');
  }

  /** CON-001: the contact URL is open. */
  async expectContactPageOpen(): Promise<void> {
    log.info('Verifying contact page is open');
    await this.assertUrl(/\/contact/, 'contact page');
  }
}
