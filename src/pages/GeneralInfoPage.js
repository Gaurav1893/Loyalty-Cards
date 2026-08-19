const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { generalInfoLocators } = require('../locators/general-info.locators');

class GeneralInfoPage extends BasePage {

  async verifyGeneralInfoPageDisplayed() {
    console.log('Checking General Info page...');

    const shopNameInput = this.locator(
      generalInfoLocators.shopNameInput
    ).first();

    const phoneNumberInput = this.locator(
      generalInfoLocators.phoneNumberInput
    ).first();

    await expect(shopNameInput).toBeVisible({
      timeout: 15_000,
    });

    await expect(phoneNumberInput).toBeVisible({
      timeout: 15_000,
    });

    console.log('General Info page is displayed.');
  }

  async enterShopName(shopName) {
    const shopNameInput = this.locator(
      generalInfoLocators.shopNameInput
    ).first();

    await expect(shopNameInput).toBeVisible();

    console.log(`Entering Shop Name slowly: ${shopName}`);

    await shopNameInput.fill('');

    await shopNameInput.pressSequentially(shopName, {
      delay: 150,
    });

    console.log(
      'Shop Name final value:',
      await shopNameInput.inputValue()
    );
  }

  async enterPhoneNumber(phoneNumber) {
    const phoneInput = this.locator(
      generalInfoLocators.phoneNumberInput
    ).first();

    await expect(phoneInput).toBeVisible();

    console.log(`Entering Phone Number slowly: ${phoneNumber}`);

    await phoneInput.fill('');

    await phoneInput.pressSequentially(phoneNumber, {
      delay: 150,
    });

    console.log(
      'Phone Number final value:',
      await phoneInput.inputValue()
    );
  }

  async clickContinue() {
    const continueButton = this.locator(
      generalInfoLocators.continueButton
    ).first();

    await expect(continueButton).toBeVisible();

    console.log('Waiting for Continue button to become enabled...');

    await expect(continueButton).toBeEnabled({
      timeout: 30_000,
    });

    console.log('Continue button is enabled.');

    await continueButton.click();

    console.log('Clicked Continue on General Info page.');
  }
}

module.exports = { GeneralInfoPage };