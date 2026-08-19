const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { cardDetailsLocators } = require('../locators/card-details.locators');

class CardDetailsPage extends BasePage {

  async verifyCardDetailsPageDisplayed() {
    console.log('Checking Card Details page...');

    console.log(
      'Card Details Locators:',
      cardDetailsLocators
    );

    const continueButton = this.locator(
      cardDetailsLocators.continueButton
    ).first();

    await expect(continueButton).toBeVisible({
      timeout: 15_000,
    });

    console.log('Card Details page is displayed.');
  }

  async clickContinue() {
    console.log('Waiting for Card Details Continue button...');

    const continueButton = this.locator(
      cardDetailsLocators.continueButton
    ).first();

    await expect(continueButton).toBeVisible({
      timeout: 15_000,
    });

    await expect(continueButton).toBeEnabled({
      timeout: 30_000,
    });

    await continueButton.click();

    console.log('Clicked Continue on Card Details page.');
  }
}

module.exports = {
  CardDetailsPage,
};