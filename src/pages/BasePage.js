class BasePage {
  /** @param {import('@playwright/test').Page} page */
  constructor(page) {
    this.page = page;
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * @param {string} selector
   * @param {import('@playwright/test').LocatorOptions} [options]
   */
  locator(selector, options) {
    return this.page.locator(selector, options);
  }

  /**
   * @param {string} selector
   * @param {number} [timeout]
   */
  async waitForVisible(selector, timeout = 15_000) {
    await this.locator(selector).first().waitFor({ state: 'visible', timeout });
  }
}

module.exports = { BasePage };
