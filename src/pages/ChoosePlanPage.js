const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { choosePlanLocators } = require('../locators/choose-plan.locators');

class ChoosePlanPage extends BasePage {

  async verifyChoosePlanPageDisplayed() {
    console.log('Checking Choose Plan page...');

    const startNowButton = this.locator(
      choosePlanLocators.startNowButton
    ).first();

    await expect(startNowButton).toBeVisible({
      timeout: 15_000,
    });

    console.log('Choose Plan page is displayed.');
  }

  async clickStartNow() {
    console.log('Waiting for Start now for €0 button...');

    const startNowButton = this.locator(
      choosePlanLocators.startNowButton
    ).first();

    await expect(startNowButton).toBeVisible({
      timeout: 15_000,
    });

    await expect(startNowButton).toBeEnabled({
      timeout: 15_000,
    });

    await startNowButton.click();

    console.log('Clicked Start now for €0.');
  }
}

module.exports = {
  ChoosePlanPage,
};