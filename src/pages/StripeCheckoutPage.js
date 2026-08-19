const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class StripeCheckoutPage extends BasePage {

  async verifyCheckoutPageDisplayed() {
    console.log('Checking Stripe Checkout page...');

    await expect(
      this.page.locator('#shippingName')
    ).toBeVisible({
      timeout: 30_000,
    });

    await expect(
      this.page.locator('#cardNumber')
    ).toBeVisible({
      timeout: 15_000,
    });

    console.log('Stripe Checkout page is displayed.');
  }

  async enterBillingDetails() {
    console.log('Entering Stripe billing details...');

    await this.page
      .locator('#shippingName')
      .fill('Test User');

    await this.page
      .locator('#shippingAddressLine1')
      .fill('Test Street 123');

    await this.page
      .locator('#shippingPostalCode')
      .fill('1010');

    await this.page
      .locator('#shippingLocality')
      .fill('Vienna');

    console.log('Billing details entered.');
  }

  async enterCardDetails() {
    console.log('Entering Stripe card details...');

    await this.page
      .locator('#cardNumber')
      .fill('4242424242424242');

    await this.page
      .locator('#cardExpiry')
      .fill('12 / 30');

    await this.page
      .locator('#cardCvc')
      .fill('123');

    console.log('Card details entered.');
  }

  async clickStartTrial() {
    console.log('Waiting for Start trial button...');

    const startTrialButton = this.page
      .getByText('Start trial', { exact: true })
      .first();

    await expect(startTrialButton).toBeVisible({
      timeout: 15_000,
    });

    await expect(startTrialButton).toBeEnabled({
      timeout: 15_000,
    });

    await startTrialButton.click();

    console.log('Clicked Start trial.');
  }
}

module.exports = {
  StripeCheckoutPage,
};