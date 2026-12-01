const { expect } = require('@playwright/test');

const { BasePage } = require('./BasePage');
const { loginLocators } = require('../locators/login.locators');

class LoginPage extends BasePage {

  async open() {
    await this.goto('/');
  }

  async verifyLoginPageDisplayed() {
    await this.waitForVisible(loginLocators.pageTitle);

    await expect(
      this.locator(loginLocators.pageTitle).first()
    ).toBeVisible();

    await expect(
      this.locator(loginLocators.emailInput).first()
    ).toBeVisible();

    await expect(
      this.locator(loginLocators.loginButton).first()
    ).toBeVisible();

    await expect(
      this.locator(loginLocators.signUpButton).first()
    ).toBeVisible();
  }

  async enterEmail(email) {
    const emailInput = this
      .locator(loginLocators.emailInput)
      .first();

    await expect(emailInput).toBeVisible();
    await emailInput.fill(email);
  }

  async clickContinue() {
    const continueButton = this
      .locator(loginLocators.loginButton)
      .first();

    await expect(continueButton).toBeVisible();
    await expect(continueButton).toBeEnabled();

    await continueButton.click();
  }

  async loginWithEmail(email) {
    await this.enterEmail(email);
    await this.clickContinue();
  }

  async clickSignUp() {
    await this.locator(
      loginLocators.signUpButton
    ).first().click();
  }
}

module.exports = { LoginPage };