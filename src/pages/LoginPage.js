const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { loginLocators } = require('../locators/login.locators');

class LoginPage extends BasePage {
  async open() {
    await this.goto('/');
  }

  async verifyLoginPageDisplayed() {
    await this.waitForVisible(loginLocators.pageTitle);
    await expect(this.locator(loginLocators.pageTitle).first()).toBeVisible();
    await expect(this.locator(loginLocators.signUpButton).first()).toBeVisible();
  }

  async clickSignUp() {
    await this.locator(loginLocators.signUpButton).first().click();
  }
}

module.exports = { LoginPage };
