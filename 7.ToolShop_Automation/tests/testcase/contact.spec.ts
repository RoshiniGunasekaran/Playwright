import { test, expect } from '@base/customfixture';

test.describe('Contact page', () => {
  test('CON-001 Open contact page', async ({ OpenApp }) => {
    const contact = OpenApp.contactPage();
        await contact.openContactPage();
        await contact.expectContactPageOpen();
  });

  test('CON-002 Submit contact form with valid details', { annotation: { type: 'pending-validation', description: 'success message text and state after submit are not captured in the screenshots' } }, async ({ OpenApp }) => {
    const contact = OpenApp.contactPage();
        await contact.openContactPage();
        await contact.submitValidContactForm();
        await contact.expectSuccessMessage();
  });

  test('CON-003 Submit contact form with missing fields', async ({ OpenApp }) => {
    const contact = OpenApp.contactPage();
        await contact.openContactPage();
        await contact.submitEmptyContactForm();
        await contact.expectRequiredFieldErrors();
  });

  test('CON-004 Submit contact form with invalid email', async ({ OpenApp }) => {
    const contact = OpenApp.contactPage();
        await contact.openContactPage();
        await contact.submitContactWithInvalidEmail();
        await contact.expectEmailError();
  });
});
