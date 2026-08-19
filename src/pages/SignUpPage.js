const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { signUpLocators } = require('../locators/signup.locators');

class SignUpPage extends BasePage {
  async verifySignUpPageDisplayed() {
    await this.waitForVisible(signUpLocators.pageTitle);
    await expect(this.locator(signUpLocators.pageTitle).first()).toBeVisible();
    await expect(this.locator(signUpLocators.fullNameInput).first()).toBeVisible();
    await expect(this.locator(signUpLocators.emailInput).first()).toBeVisible();
  }

  /**
   * @param {{ fullName: string; email: string; password?: string }} userDetails
   */
  async enterUserDetails(userDetails) {
    await this.locator(signUpLocators.fullNameInput).first().fill(userDetails.fullName);
    await this.locator(signUpLocators.emailInput).first().fill(userDetails.email);

    const passwordFields = this.locator(signUpLocators.passwordInput);
    if (userDetails.password && (await passwordFields.count()) > 0) {
      await passwordFields.first().fill(userDetails.password);
    }
  }

  async submitSignUp() {
    await this.locator(signUpLocators.submitButton).first().click();
  }
}

module.exports = { SignUpPage };
