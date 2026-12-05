import { expect, Locator, Page, Dialog, FrameLocator } from '@playwright/test';
import { BasePage } from '@base/basepage';
import { timeouts } from '../../config/timeouts';
import * as fs from 'fs';
import * as path from 'path';

export class CommonUtils extends BasePage {

  // ===================== Locators =====================

  public locate(locatorValue: string): Locator {
    return this.page.locator(locatorValue);
  }

  public locateByLabel(labelText: string): Locator {
    return this.page.getByLabel(labelText);
  }

  public locateByText(text: string): Locator {
    return this.page.getByText(text);
  }

  public locateByAltText(altText: string): Locator {
    return this.page.getByAltText(altText);
  }

  public locateByPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder);
  }

  public locateByTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  public locateByRole(role: Parameters<Page['getByRole']>[0], name: string, exact = false): Locator {
    return this.page.getByRole(role, { name, exact });
  }

  // ===================== Waits =====================

  public async sleep(ms: number): Promise<void> {
    if (ms < 0) {
      throw new Error(`sleep: ms must be zero or more, got ${ms}`);
    }
    await new Promise((resolve) => setTimeout(resolve, ms));
  }

  public async waitForPath(pathValue: string | RegExp, labelName?: string): Promise<void> {
    if (typeof pathValue === 'string' && pathValue.trim() === '') {
      throw new Error('waitForPath: path must not be empty');
    }
    const label = labelName?.trim() || `Waited for path ${pathValue.toString()}`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.waitForURL(
        (url) =>
          typeof pathValue === 'string'
            ? url.pathname.replace(/\/$/, '') === pathValue.replace(/\/$/, '')
            : pathValue.test(url.pathname),
        { timeout: timeouts.action }
      );
    });
  }

  public async waitForUrlContains(fragment: string, labelName?: string): Promise<void> {
    if (fragment.trim() === '') {
      throw new Error('waitForUrlContains: fragment must not be empty');
    }
    const label = labelName?.trim() || `Waited for URL to contain "${fragment}"`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.waitForURL((url) => url.href.includes(fragment), { timeout: timeouts.action });
    });
  }

  public async waitForVisible(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Waited for visible [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      await this.locate(locatorValue).waitFor({ state: 'visible', timeout: timeouts.action });
    });
  }

  public async waitForHidden(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Waited for hidden [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      await this.locate(locatorValue).waitFor({ state: 'hidden', timeout: timeouts.action });
    });
  }

  public async waitForAttached(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Waited for attached [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      await this.locate(locatorValue).waitFor({ state: 'attached', timeout: timeouts.action });
    });
  }

  public async waitForDetached(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Waited for detached [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      await this.locate(locatorValue).waitFor({ state: 'detached', timeout: timeouts.action });
    });
  }

  public async waitForEnabled(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Waited for enabled [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await expect(element).toBeEnabled({ timeout: timeouts.action });
    });
  }

  public async waitForLoadState(state: 'load' | 'domcontentloaded', labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Waited for page load state: ${state}`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.waitForLoadState(state);
    });
  }

  public async waitForResponse(
    urlPattern: string | RegExp,
    action: () => Promise<void>,
    labelName?: string
  ): Promise<void> {
    const label = labelName?.trim() || `Waited for response ${urlPattern.toString()}`;
    await this.stepWithScreenshot(label, async () => {
      await Promise.all([this.page.waitForResponse(urlPattern, { timeout: timeouts.action }), action()]);
    });
  }

  public async waitForRequest(
    urlPattern: string | RegExp,
    action: () => Promise<void>,
    labelName?: string
  ): Promise<void> {
    const label = labelName?.trim() || `Waited for request ${urlPattern.toString()}`;
    await this.stepWithScreenshot(label, async () => {
      await Promise.all([this.page.waitForRequest(urlPattern, { timeout: timeouts.action }), action()]);
    });
  }

  // ===================== Clicks =====================

  public async click(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Clicked on [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled`);
      }
      await element.click();
    });
  }

  public async clickByRole(
    role: Parameters<Page['getByRole']>[0],
    roleValue: string,
    labelName?: string,
    options?: { timeout?: number; force?: boolean; exact?: boolean }
  ): Promise<void> {
    const label = labelName?.trim() || `Clicked on ${role} "${roleValue}"`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByRole(role, roleValue, options?.exact ?? false);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: options?.timeout ?? timeouts.action });
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled`);
      }
      await element.click({ force: options?.force });
    });
  }

  public async clickByLabel(labelText: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Clicked on label "${labelText}"`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByLabel(labelText);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled`);
      }
      await element.click();
    });
  }

  /** Clicks the only match. Fails if the text matches more than one element. */
  public async clickByText(text: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Clicked on text "${text}"`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByText(text);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await element.click();
    });
  }

  public async clickByPlaceholder(placeholder: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Clicked on placeholder "${placeholder}"`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByPlaceholder(placeholder);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled`);
      }
      await element.click();
    });
  }

  public async clickByAltText(altText: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Clicked on image "${altText}"`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByAltText(altText);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await element.click();
    });
  }

  public async clickByTestId(testId: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Clicked on test id "${testId}"`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByTestId(testId);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled`);
      }
      await element.click();
    });
  }

  public async doubleClick(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Double-clicked on [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await element.dblclick();
    });
  }

  public async rightClick(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Right-clicked on [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await element.click({ button: 'right' });
    });
  }

  public async clickWithModifier(
    locatorValue: string,
    modifiers: ('Alt' | 'Control' | 'Meta' | 'Shift')[],
    labelName?: string
  ): Promise<void> {
    if (modifiers.length === 0) {
      throw new Error(`clickWithModifier on [${locatorValue}]: at least one modifier is required`);
    }
    const label = labelName?.trim() || `Clicked with ${modifiers.join('+')} on [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await element.click({ modifiers });
    });
  }

  public async clickAtPosition(locatorValue: string, x: number, y: number, labelName?: string): Promise<void> {
    if (x < 0 || y < 0) {
      throw new Error(`clickAtPosition on [${locatorValue}]: x and y must be zero or more, got (${x}, ${y})`);
    }
    const label = labelName?.trim() || `Clicked at (${x}, ${y}) on [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await element.click({ position: { x, y } });
    });
  }

  // ===================== Text entry =====================

  public async fill(
    locatorValue: string,
    inputValue: string,
    labelName?: string,
    options?: { sensitive?: boolean }
  ): Promise<void> {
    const target = labelName?.trim() || `[${locatorValue}]`;
    const shown = options?.sensitive ? '********' : inputValue;
    await this.stepWithScreenshot(`Entered ${shown} in ${target}`, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, target);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isTextField(element))) {
        throw new Error(`${target}: element is not a text field`);
      }
      if (!(await element.isEditable())) {
        throw new Error(`${target}: element is read-only or disabled`);
      }
      await element.fill(inputValue);
    });
  }

  public async fillByLabel(
    labelText: string,
    inputValue: string,
    labelName?: string,
    options?: { sensitive?: boolean }
  ): Promise<void> {
    const target = labelName?.trim() || `Labelled field "${labelText}"`;
    const shown = options?.sensitive ? '********' : inputValue;
    await this.stepWithScreenshot(`Entered ${shown} in ${target}`, async () => {
      const element = this.locateByLabel(labelText);
      await this.requireSingle(element, target);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isTextField(element))) {
        throw new Error(`${target}: element is not a text field`);
      }
      if (!(await element.isEditable())) {
        throw new Error(`${target}: element is read-only or disabled`);
      }
      await element.fill(inputValue);
    });
  }

  public async fillByPlaceholder(
    placeholder: string,
    inputValue: string,
    labelName?: string,
    options?: { sensitive?: boolean }
  ): Promise<void> {
    const target = labelName?.trim() || `Field with placeholder "${placeholder}"`;
    const shown = options?.sensitive ? '********' : inputValue;
    await this.stepWithScreenshot(`Entered ${shown} in ${target}`, async () => {
      const element = this.locateByPlaceholder(placeholder);
      await this.requireSingle(element, target);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isTextField(element))) {
        throw new Error(`${target}: element is not a text field`);
      }
      if (!(await element.isEditable())) {
        throw new Error(`${target}: element is read-only or disabled`);
      }
      await element.fill(inputValue);
    });
  }

  /** Types one key at a time, so keystroke-reactive inputs (autocomplete) work. */
  public async type(
    locatorValue: string,
    inputValue: string,
    labelName?: string,
    options?: { sensitive?: boolean; delay?: number }
  ): Promise<void> {
    const target = labelName?.trim() || `[${locatorValue}]`;
    const shown = options?.sensitive ? '********' : inputValue;
    await this.stepWithScreenshot(`Typed ${shown} into ${target}`, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, target);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isTextField(element))) {
        throw new Error(`${target}: element is not a text field`);
      }
      if (!(await element.isEditable())) {
        throw new Error(`${target}: element is read-only or disabled`);
      }
      await element.pressSequentially(inputValue, { delay: options?.delay });
    });
  }

  public async clear(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Cleared [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isTextField(element))) {
        throw new Error(`${label}: element is not a text field`);
      }
      if (!(await element.isEditable())) {
        throw new Error(`${label}: element is read-only or disabled`);
      }
      await element.clear();
    });
  }

  public async clearAndFill(
    locatorValue: string,
    inputValue: string,
    labelName?: string,
    options?: { sensitive?: boolean }
  ): Promise<void> {
    const target = labelName?.trim() || `[${locatorValue}]`;
    const shown = options?.sensitive ? '********' : inputValue;
    await this.stepWithScreenshot(`Entered ${shown} in ${target}`, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, target);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isTextField(element))) {
        throw new Error(`${target}: element is not a text field`);
      }
      if (!(await element.isEditable())) {
        throw new Error(`${target}: element is read-only or disabled`);
      }
      await element.clear();
      await element.fill(inputValue);
    });
  }

  public async press(locatorValue: string, key: string, labelName?: string): Promise<void> {
    if (key.trim() === '') {
      throw new Error(`press on [${locatorValue}]: key must not be empty`);
    }
    const label = labelName?.trim() || `Pressed ${key} on [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await element.press(key);
    });
  }

  public async pressKey(key: string, labelName?: string): Promise<void> {
    if (key.trim() === '') {
      throw new Error('pressKey: key must not be empty');
    }
    const label = labelName?.trim() || `Pressed ${key}`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.keyboard.press(key);
    });
  }

  public async keyboardType(text: string, labelName?: string, options?: { delay?: number }): Promise<void> {
    if (text.length === 0) {
      throw new Error('keyboardType: text must not be empty');
    }
    const label = labelName?.trim() || `Typed ${text} with keyboard`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.keyboard.type(text, { delay: options?.delay });
    });
  }

  public async blur(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Blurred [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      await element.blur();
    });
  }

  public async focus(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Focused on [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled and cannot take focus`);
      }
      await element.focus();
    });
  }

  public async hover(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Hovered over [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      await element.hover();
    });
  }

  // ===================== Checkboxes and radios =====================

  public async setChecked(locatorValue: string, checked: boolean, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Set [${locatorValue}] to ${checked ? 'checked' : 'unchecked'}`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isCheckable(element))) {
        throw new Error(`${label}: element is not a checkbox or radio`);
      }
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled`);
      }
      await element.setChecked(checked);
    });
  }

  public async check(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Checked [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isCheckable(element))) {
        throw new Error(`${label}: element is not a checkbox or radio`);
      }
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled`);
      }
      await element.check();
    });
  }

  public async uncheck(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Unchecked [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isCheckable(element))) {
        throw new Error(`${label}: element is not a checkbox or radio`);
      }
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: element is disabled`);
      }
      await element.uncheck();
    });
  }

  public async isChecked(locatorValue: string, labelName?: string): Promise<boolean> {
    const label = labelName?.trim() || `Checked state of [${locatorValue}]`;
    let checked = false;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      if (!(await this.isCheckable(element))) {
        throw new Error(`${label}: element is not a checkbox or radio`);
      }
      checked = await element.isChecked();
    });
    return checked;
  }

  // ===================== Select dropdowns =====================

  public async selectByValue(locatorValue: string, value: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Selected value ${value} in [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isSelect(element))) {
        throw new Error(`${label}: element is not a <select>`);
      }
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: select is disabled`);
      }
      await element.selectOption({ value });
    });
  }

  public async selectByLabel(locatorValue: string, optionLabel: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Selected "${optionLabel}" in [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isSelect(element))) {
        throw new Error(`${label}: element is not a <select>`);
      }
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: select is disabled`);
      }
      await element.selectOption({ label: optionLabel });
    });
  }

  public async selectByIndex(locatorValue: string, index: number, labelName?: string): Promise<void> {
    if (!Number.isInteger(index) || index < 0) {
      throw new Error(`selectByIndex on [${locatorValue}]: index must be a whole number of 0 or more, got ${index}`);
    }
    const label = labelName?.trim() || `Selected option ${index} in [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isSelect(element))) {
        throw new Error(`${label}: element is not a <select>`);
      }
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: select is disabled`);
      }
      await element.selectOption({ index });
    });
  }

  public async selectMultiple(locatorValue: string, values: string[], labelName?: string): Promise<void> {
    if (values.length === 0) {
      throw new Error(`selectMultiple on [${locatorValue}]: at least one value is required`);
    }
    const label = labelName?.trim() || `Selected ${values.join(', ')} in [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      if (!(await this.isSelect(element))) {
        throw new Error(`${label}: element is not a <select>`);
      }
      const multiple = await element.evaluate((el) => (el as HTMLSelectElement).multiple);
      if (!multiple) {
        throw new Error(`${label}: select does not allow multiple selections`);
      }
      if (!(await element.isEnabled())) {
        throw new Error(`${label}: select is disabled`);
      }
      await element.selectOption(values.map((value) => ({ value })));
    });
  }

  public async getSelectedValues(locatorValue: string, labelName?: string): Promise<string[]> {
    const label = labelName?.trim() || `Read selected values from [${locatorValue}]`;
    let values: string[] = [];
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      if (!(await this.isSelect(element))) {
        throw new Error(`${label}: element is not a <select>`);
      }
      values = await element.evaluate((el) =>
        Array.from((el as HTMLSelectElement).selectedOptions).map((option) => option.value)
      );
    });
    return values;
  }

  /** Opens a custom dropdown and clicks the option whose text matches exactly. */
  public async exactDropdown(
    clickDropdown: string,
    optionSelector: string,
    optionText: string,
    labelName?: string,
    options?: { timeout?: number; force?: boolean }
  ): Promise<void> {
    if (optionText.trim() === '') {
      throw new Error(`exactDropdown on [${clickDropdown}]: option text must not be empty`);
    }
    const label = labelName?.trim() || `Selected "${optionText}" from [${clickDropdown}]`;
    await this.stepWithScreenshot(label, async () => {
      const dropdown = this.locate(clickDropdown);
      await this.requireSingle(dropdown, `Dropdown for ${label}`);
      await dropdown.waitFor({ state: 'visible', timeout: options?.timeout ?? timeouts.action });
      await dropdown.click({ timeout: options?.timeout, force: options?.force });

      const option = this.locate(optionSelector).filter({
        hasText: new RegExp(`^\\s*${escapeRegex(optionText)}\\s*$`),
      });
      await this.requireSingle(option, `Option "${optionText}" for ${label}`);
      await option.waitFor({ state: 'visible', timeout: options?.timeout ?? timeouts.action });
      await option.click({ force: options?.force });
    });
  }

  // ===================== Drag and drop =====================

  public async dragAndDrop(
    sourceLocator: string,
    targetLocator: string,
    labelName?: string,
    option?: { timeout?: number }
  ): Promise<void> {
    const label = labelName?.trim() || `Dragged [${sourceLocator}] to [${targetLocator}]`;
    await this.stepWithScreenshot(label, async () => {
      const source = this.locate(sourceLocator);
      const target = this.locate(targetLocator);
      await this.requireSingle(source, `Drag source for ${label}`);
      await this.requireSingle(target, `Drop target for ${label}`);
      await source.waitFor({ state: 'visible', timeout: option?.timeout ?? timeouts.action });
      await target.waitFor({ state: 'visible', timeout: option?.timeout ?? timeouts.action });
      await source.dragTo(target, option);
    });
  }

  public async dragByOffset(locatorValue: string, deltaX: number, deltaY: number, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Dragged [${locatorValue}] by (${deltaX}, ${deltaY})`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
      const box = await element.boundingBox();
      if (!box) {
        throw new Error(`${label}: element has no bounding box, so it is not rendered`);
      }
      const startX = box.x + box.width / 2;
      const startY = box.y + box.height / 2;
      await this.page.mouse.move(startX, startY);
      await this.page.mouse.down();
      await this.page.mouse.move(startX + deltaX, startY + deltaY, { steps: 10 });
      await this.page.mouse.up();
    });
  }

  // ===================== Scrolling =====================

  public async scrollIntoView(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Scrolled to [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.scrollIntoViewIfNeeded();
    });
  }

  public async scrollToTop(labelName?: string): Promise<void> {
    const label = labelName?.trim() || 'Scrolled to top of page';
    await this.stepWithScreenshot(label, async () => {
      await this.page.evaluate(() => window.scrollTo(0, 0));
    });
  }

  public async scrollToBottom(labelName?: string): Promise<void> {
    const label = labelName?.trim() || 'Scrolled to bottom of page';
    await this.stepWithScreenshot(label, async () => {
      await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    });
  }

  public async scrollBy(deltaX: number, deltaY: number, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Scrolled by (${deltaX}, ${deltaY})`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.evaluate(([x, y]) => window.scrollBy(x, y), [deltaX, deltaY] as const);
    });
  }

  // ===================== Files and downloads =====================

  public async uploadFile(locatorValue: string, filePath: string, labelName?: string): Promise<void> {
    if (!fs.existsSync(filePath)) {
      throw new Error(`Upload file not found: ${filePath}`);
    }
    const label = labelName?.trim() || `Uploaded ${path.basename(filePath)} to [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      const isFileInput = await element.evaluate(
        (el) => el.tagName === 'INPUT' && (el as HTMLInputElement).type === 'file'
      );
      if (!isFileInput) {
        throw new Error(`${label}: element is not a file input`);
      }
      await element.setInputFiles(filePath);
    });
  }

  public async uploadFiles(locatorValue: string, filePaths: string[], labelName?: string): Promise<void> {
    if (filePaths.length === 0) {
      throw new Error(`uploadFiles on [${locatorValue}]: at least one file is required`);
    }
    const missing = filePaths.filter((filePath) => !fs.existsSync(filePath));
    if (missing.length > 0) {
      throw new Error(`Upload file(s) not found: ${missing.join(', ')}`);
    }
    const label = labelName?.trim() || `Uploaded ${filePaths.length} file(s) to [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      const isMultiFileInput = await element.evaluate(
        (el) =>
          el.tagName === 'INPUT' && (el as HTMLInputElement).type === 'file' && (el as HTMLInputElement).multiple
      );
      if (!isMultiFileInput) {
        throw new Error(`${label}: element is not a file input that accepts multiple files`);
      }
      await element.setInputFiles(filePaths);
    });
  }

  public async waitForDownload(action: () => Promise<void>, savePath: string, labelName?: string): Promise<string> {
    if (savePath.trim() === '') {
      throw new Error('waitForDownload: savePath must not be empty');
    }
    const label = labelName?.trim() || `Downloaded file to ${savePath}`;
    await this.stepWithScreenshot(label, async () => {
      const [download] = await Promise.all([
        this.page.waitForEvent('download', { timeout: timeouts.action }),
        action(),
      ]);
      await download.saveAs(savePath);
    });
    return savePath;
  }

  // ===================== Frames, popups, dialogs =====================

  public inFrame(frameSelector: string): FrameLocator {
    if (frameSelector.trim() === '') {
      throw new Error('inFrame: frame selector must not be empty');
    }
    return this.page.frameLocator(frameSelector);
  }

  public async waitForPopup(action: () => Promise<void>, labelName?: string): Promise<Page> {
    const label = labelName?.trim() || 'Opened new tab';
    let popup: Page | undefined;
    await this.stepWithScreenshot(label, async () => {
      const [newPage] = await Promise.all([
        this.page.context().waitForEvent('page', { timeout: timeouts.action }),
        action(),
      ]);
      await newPage.waitForLoadState('domcontentloaded');
      popup = newPage;
    });
    if (!popup) {
      throw new Error(`Popup not captured for ${label}`);
    }
    return popup;
  }

  public async handleDialog(
    response: 'accept' | 'dismiss',
    action: () => Promise<void>,
    promptText?: string,
    labelName?: string
  ): Promise<void> {
    if (response === 'dismiss' && promptText !== undefined) {
      throw new Error('handleDialog: promptText can only be used with "accept"');
    }
    const label = labelName?.trim() || `Dialog ${response}ed`;
    await this.stepWithScreenshot(label, async () => {
      const handled = new Promise<void>((resolve) => {
        this.page.once('dialog', async (dialog: Dialog) => {
          if (response === 'accept') {
            await dialog.accept(promptText);
          } else {
            await dialog.dismiss();
          }
          resolve();
        });
      });
      await Promise.all([handled, action()]);
    });
  }

  // ===================== Viewport =====================

  public async setViewportSize(width: number, height: number, labelName?: string): Promise<void> {
    if (width <= 0 || height <= 0) {
      throw new Error(`Viewport size must be positive, got ${width}x${height}`);
    }
    const label = labelName?.trim() || `Set viewport to ${width}x${height}`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.setViewportSize({ width, height });
    });
  }

  // ===================== Reading values =====================

  public async getTextByLocator(locatorValue: string, labelName?: string): Promise<string> {
    const label = labelName?.trim() || `Read text from [${locatorValue}]`;
    let text = '';
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      text = ((await element.textContent()) ?? '').trim();
    });
    return text;
  }

  public async getTextByLabel(labelText: string, labelName?: string): Promise<string> {
    const label = labelName?.trim() || `Read text from label "${labelText}"`;
    let text = '';
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByLabel(labelText);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      text = ((await element.textContent()) ?? '').trim();
    });
    return text;
  }

  public async getTextByText(textValue: string, labelName?: string): Promise<string> {
    const label = labelName?.trim() || `Read text matching "${textValue}"`;
    let text = '';
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByText(textValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      text = ((await element.textContent()) ?? '').trim();
    });
    return text;
  }

  public async getTextByAltText(altText: string, labelName?: string): Promise<string> {
    const label = labelName?.trim() || `Read alt text "${altText}"`;
    let text = '';
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByAltText(altText);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      text = ((await element.textContent()) ?? '').trim();
    });
    return text;
  }

  public async getTextByPlaceholder(placeholder: string, labelName?: string): Promise<string> {
    const label = labelName?.trim() || `Read text from placeholder "${placeholder}"`;
    let text = '';
    await this.stepWithScreenshot(label, async () => {
      const element = this.locateByPlaceholder(placeholder);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      text = ((await element.textContent()) ?? '').trim();
    });
    return text;
  }

  public async getAllTexts(locatorValue: string, labelName?: string): Promise<string[]> {
    const label = labelName?.trim() || `Read all texts from [${locatorValue}]`;
    let texts: string[] = [];
    await this.stepWithScreenshot(label, async () => {
      const count = await this.locate(locatorValue).count();
      if (count === 0) {
        throw new Error(`${label}: no elements matched`);
      }
      texts = (await this.locate(locatorValue).allTextContents()).map((t) => t.trim());
    });
    return texts;
  }

  public async getInputValue(locatorValue: string, labelName?: string): Promise<string> {
    const label = labelName?.trim() || `Read value from [${locatorValue}]`;
    let value = '';
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      if (!(await this.isTextField(element)) && !(await this.isSelect(element))) {
        throw new Error(`${label}: element has no readable value (not an input, textarea or select)`);
      }
      value = await element.inputValue();
    });
    return value;
  }

  public async getAllInputValues(locatorValue: string, labelName?: string): Promise<string[]> {
    const label = labelName?.trim() || `Read all values from [${locatorValue}]`;
    let values: string[] = [];
    await this.stepWithScreenshot(label, async () => {
      const count = await this.locate(locatorValue).count();
      if (count === 0) {
        throw new Error(`${label}: no elements matched`);
      }
      values = await this.locate(locatorValue).evaluateAll((elements) =>
        elements.map((el) => (el as HTMLInputElement).value)
      );
    });
    return values;
  }

  public async getAttribute(locatorValue: string, attribute: string, labelName?: string): Promise<string | null> {
    if (attribute.trim() === '') {
      throw new Error(`getAttribute on [${locatorValue}]: attribute name must not be empty`);
    }
    const label = labelName?.trim() || `Read ${attribute} from [${locatorValue}]`;
    let value: string | null = null;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      value = await element.getAttribute(attribute);
    });
    return value;
  }

  public async getCssValue(locatorValue: string, property: string, labelName?: string): Promise<string> {
    const label = labelName?.trim() || `Read CSS ${property} from [${locatorValue}]`;
    let value = '';
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      value = await element.evaluate((el, prop) => getComputedStyle(el).getPropertyValue(prop), property);
    });
    return value.trim();
  }

  public async getBoundingBox(
    locatorValue: string,
    labelName?: string
  ): Promise<{ x: number; y: number; width: number; height: number }> {
    const label = labelName?.trim() || `Read bounding box of [${locatorValue}]`;
    let box: { x: number; y: number; width: number; height: number } | null = null;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      box = await element.boundingBox();
    });
    if (!box) {
      throw new Error(`${label}: element is not rendered, so it has no bounding box`);
    }
    return box;
  }

  public async getCount(locatorValue: string, labelName?: string): Promise<number> {
    const label = labelName?.trim() || `Counted elements in [${locatorValue}]`;
    let count = 0;
    await this.stepWithScreenshot(label, async () => {
      count = await this.locate(locatorValue).count();
    });
    return count;
  }

  /** Point-in-time check. Use waitForVisible first if the element may be transitioning. */
  public async isVisible(locatorValue: string, labelName?: string): Promise<boolean> {
    const label = labelName?.trim() || `Checked visibility of [${locatorValue}]`;
    let visible = false;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      visible = await element.isVisible();
    });
    return visible;
  }

  /** Point-in-time check. Use an assertion if the state may be transitioning. */
  public async isEnabled(locatorValue: string, labelName?: string): Promise<boolean> {
    const label = labelName?.trim() || `Checked enabled state of [${locatorValue}]`;
    let enabled = false;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'attached', timeout: timeouts.action });
      enabled = await element.isEnabled();
    });
    return enabled;
  }

  // ===================== Navigation =====================

  public async goto(url: string, labelName?: string): Promise<void> {
    if (url.trim() === '') {
      throw new Error('goto: url must not be empty');
    }
    const label = labelName?.trim() || `Navigated to ${url}`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.goto(url);
      await this.page.waitForLoadState('domcontentloaded');
    });
  }

  public async goBack(labelName?: string): Promise<void> {
    const label = labelName?.trim() || 'Navigated back';
    await this.stepWithScreenshot(label, async () => {
      await this.page.goBack();
      await this.page.waitForLoadState('domcontentloaded');
    });
  }

  public async goForward(labelName?: string): Promise<void> {
    const label = labelName?.trim() || 'Navigated forward';
    await this.stepWithScreenshot(label, async () => {
      await this.page.goForward();
      await this.page.waitForLoadState('domcontentloaded');
    });
  }

  public async reload(labelName?: string): Promise<void> {
    const label = labelName?.trim() || 'Reloaded current page';
    await this.stepWithScreenshot(label, async () => {
      await this.page.reload();
      await this.page.waitForLoadState('domcontentloaded');
    });
  }

  public async reloadAndWait(readyLocator: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Reloaded and waited for [${readyLocator}]`;
    await this.stepWithScreenshot(label, async () => {
      await this.page.reload();
      await this.page.waitForLoadState('domcontentloaded');
      const element = this.locate(readyLocator);
      await this.requireSingle(element, label);
      await element.waitFor({ state: 'visible', timeout: timeouts.action });
    });
  }

  // ===================== Assertions =====================

  public async assertText(locatorValue: string, expectedValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify text equals "${expectedValue}" for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toHaveText(expectedValue);
    });
  }

  public async assertContainsText(locatorValue: string, expectedValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify [${locatorValue}] contains "${expectedValue}"`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toContainText(expectedValue);
    });
  }

  public async assertNotContainsText(locatorValue: string, unexpectedValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify [${locatorValue}] does not contain "${unexpectedValue}"`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).not.toContainText(unexpectedValue);
    });
  }

  public async assertValue(locatorValue: string, expectedValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify value is "${expectedValue}" for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      if (!(await this.isTextField(element)) && !(await this.isSelect(element))) {
        throw new Error(`${label}: element has no value (not an input, textarea or select)`);
      }
      await expect(element).toHaveValue(expectedValue);
    });
  }

  public async assertContainsValue(locatorValue: string, expectedValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify value contains "${expectedValue}" for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      if (!(await this.isTextField(element))) {
        throw new Error(`${label}: element is not a text field`);
      }
      await expect(element).toHaveValue(new RegExp(escapeRegex(expectedValue)));
    });
  }

  public async assertVisible(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify visible [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toBeVisible();
    });
  }

  public async assertNotVisible(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify not visible [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      await expect(this.locate(locatorValue)).toBeHidden();
    });
  }

  public async assertAttribute(
    locatorValue: string,
    attribute: string,
    expectedValue: string,
    labelName?: string
  ): Promise<void> {
    const label = labelName?.trim() || `Verify ${attribute} is "${expectedValue}" for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toHaveAttribute(attribute, expectedValue);
    });
  }

  public async assertHasAttribute(locatorValue: string, attribute: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify has attribute ${attribute} for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toHaveAttribute(attribute, /.*/);
    });
  }

  public async assertHasClass(locatorValue: string, className: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify has class "${className}" for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toHaveClass(new RegExp(`(^|\\s)${escapeRegex(className)}(\\s|$)`));
    });
  }

  public async assertCount(locatorValue: string, expectedCount: number, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify count is ${expectedCount} for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      await expect(this.locate(locatorValue)).toHaveCount(expectedCount);
    });
  }
public async assertCountGreaterThan(locatorValue: string,minimum: number,labelName?: string): Promise<void> {
  const label =    labelName?.trim() ||    `Verify count is greater than ${minimum} for [${locatorValue}]`;
  await this.stepWithScreenshot(label, async () => {
    const element = this.locate(locatorValue);
    await expect .poll(() => element.count(), {
        timeout: timeouts.action,
        message: `${label}: expected more than ${minimum} elements`,
      }) .toBeGreaterThan(minimum);
  });
}

  public async assertCountLessThan(locatorValue: string, maximum: number, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify count is less than ${maximum} for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      await expect
        .poll(() => this.locate(locatorValue).count(), { timeout: timeouts.action })
        .toBeLessThan(maximum);
    });
  }

  public async assertSelectedOption(locatorValue: string, optionText: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify selected option is "${optionText}" for [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      if (!(await this.isSelect(element))) {
        throw new Error(`${label}: element is not a <select>`);
      }
      await expect(element.locator('option:checked')).toHaveText(optionText);
    });
  }

  public async assertUrl(expectedUrl: string | RegExp, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify URL is ${expectedUrl.toString()}`;
    await this.stepWithScreenshot(label, async () => {
      await expect(this.page).toHaveURL(expectedUrl);
    });
  }

  public async assertTitle(expectedTitle: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify page title is "${expectedTitle}"`;
    await this.stepWithScreenshot(label, async () => {
      await expect(this.page).toHaveTitle(expectedTitle);
    });
  }

  public async assertEnabled(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify enabled [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toBeEnabled();
    });
  }

  public async assertDisabled(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify disabled [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toBeDisabled();
    });
  }

  public async assertChecked(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify checked [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      if (!(await this.isCheckable(element))) {
        throw new Error(`${label}: element is not a checkbox or radio`);
      }
      await expect(element).toBeChecked();
    });
  }

  public async assertNotChecked(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify not checked [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      if (!(await this.isCheckable(element))) {
        throw new Error(`${label}: element is not a checkbox or radio`);
      }
      await expect(element).not.toBeChecked();
    });
  }

  public async assertEditable(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify editable [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      if (!(await this.isTextField(element))) {
        throw new Error(`${label}: element is not a text field`);
      }
      await expect(element).toBeEditable();
    });
  }

  public async assertEmpty(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify empty [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).toBeEmpty();
    });
  }

  public async assertNotEmpty(locatorValue: string, labelName?: string): Promise<void> {
    const label = labelName?.trim() || `Verify not empty [${locatorValue}]`;
    await this.stepWithScreenshot(label, async () => {
      const element = this.locate(locatorValue);
      await this.requireSingle(element, label);
      await expect(element).not.toBeEmpty();
    });
  }

  // ===================== Helpers =====================

  /** Fails unless the locator matches exactly one element. Used by most methods. */
  private async requireSingle(locator: Locator, label: string): Promise<void> {
    const count = await locator.count();
    if (count !== 1) {
      throw new Error(`${label}: expected exactly 1 element, found ${count}`);
    }
  }

  private async isTextField(locator: Locator): Promise<boolean> {
    return locator.evaluate((el) => {
      const textTypes = ['text', 'email', 'password', 'search', 'tel', 'url', 'number'];
      return el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && textTypes.includes((el as HTMLInputElement).type));
    });
  }

  private async isCheckable(locator: Locator): Promise<boolean> {
    return locator.evaluate(
      (el) => el.tagName === 'INPUT' && ['checkbox', 'radio'].includes((el as HTMLInputElement).type)
    );
  }

  private async isSelect(locator: Locator): Promise<boolean> {
    return locator.evaluate((el) => el.tagName === 'SELECT');
  }
}

// ===================== Module helper =====================

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}