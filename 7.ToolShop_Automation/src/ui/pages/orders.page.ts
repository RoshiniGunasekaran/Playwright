import { expect } from '@playwright/test';
import fs from 'fs';
import { ApplicationUtils } from '@ui/utils/applicationutils';
import { createLogger } from '@ui/utils/logger';
import { Locators } from '@locators/locators';

const log = createLogger('OrdersPage');

export class OrdersPage extends ApplicationUtils {
  async openInvoices(): Promise<void> {
    log.info('Opening invoices');
    await this.click(Locators.invoices, 'invoices link');
  }

  async expectInvoiceListed(): Promise<void> {
    await this.assertCountGreaterThan(Locators.invoiceItem, 0, 'invoice rows');
  }

  async getInvoiceCount(): Promise<number> {
    return this.getCount(Locators.invoiceItem, 'invoice rows');
  }

  async openFirstInvoice(): Promise<void> {
    log.info('Opening first invoice');
    await this.click(Locators.nth(Locators.invoiceItem, 0), 'first invoice');
  }

  async expectInvoiceDetailsVisible(): Promise<void> {
    await this.assertVisible(Locators.invoiceDetails, 'invoice details');
  }

  async expectInvoiceContains(text: string | RegExp): Promise<void> {
    log.info(`Verifying invoice contains ${text}`);
    const details = await this.getTextByLocator(Locators.invoiceDetails, 'invoice details');
    if (typeof text === 'string') {
      expect(details).toContain(text);
    } else {
      expect(details).toMatch(text);
    }
  }

  /** Downloads the invoice PDF and checks the file is not empty. */
  async downloadFirstInvoice(savePath: string): Promise<void> {
    log.info('Downloading invoice');
    const file = await this.waitForDownload(
      () => this.click(Locators.downloadInvoice, 'download invoice'),
      savePath,
      'invoice download'
    );
    expect(fs.statSync(file).size, 'downloaded invoice size').toBeGreaterThan(0);
  }

  async expectInvoicesNavHidden(): Promise<void> {
    await this.assertNotVisible(Locators.invoices, 'invoices link');
  }
}