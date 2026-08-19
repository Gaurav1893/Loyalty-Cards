const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { locationsLocators } = require('../locators/locations.locators');

class LocationsPage extends BasePage {

  async verifyLocationsPageDisplayed() {
    console.log('Checking Locations page...');

    const locationInput = this.locator(
      locationsLocators.locationSearchInput
    ).first();

    const storeNameInput = this.locator(
      locationsLocators.storeNameInput
    ).first();

    await expect(locationInput).toBeVisible({
      timeout: 15_000,
    });

    await expect(storeNameInput).toBeVisible({
      timeout: 15_000,
    });

    console.log('Locations page is displayed.');
  }


  async searchLocation(location) {
    console.log(`Searching location: ${location}`);

    const locationInput = this.locator(
      locationsLocators.locationSearchInput
    ).first();

    await expect(locationInput).toBeVisible({
      timeout: 15_000,
    });

    await locationInput.fill('');

    // Type slowly
    await locationInput.pressSequentially(location, {
      delay: 150,
    });

    console.log(`Location entered: ${location}`);

    // Wait for autocomplete results
    await this.page.waitForTimeout(2000);
  }


  async selectFirstLocationResult() {
    console.log('Selecting first location result...');

    /*
     * Based on the HTML you shared:
     *
     * <div class="... cursor-pointer ...">
     *     <span class="flex-1">USA</span>
     * </div>
     *
     * We locate the USA text and click its parent result.
     */

    const firstResult = this.page
      .locator('span.flex-1')
      .filter({
        hasText: /^USA$/,
      })
      .first();

    await expect(firstResult).toBeVisible({
      timeout: 15_000,
    });

    console.log('USA search result is visible.');

    await firstResult.click();

    console.log('Selected USA location.');

    // Allow UI to update
    await this.page.waitForTimeout(1000);
  }


  async enterStoreName(storeName) {
    console.log(`Entering Store Name: ${storeName}`);

    const storeNameInput = this.locator(
      locationsLocators.storeNameInput
    ).first();

    await expect(storeNameInput).toBeVisible({
      timeout: 15_000,
    });

    await storeNameInput.fill('');

    // Type slowly
    await storeNameInput.pressSequentially(storeName, {
      delay: 150,
    });

    console.log(
      'Store Name final value:',
      await storeNameInput.inputValue()
    );
  }


  async clickContinue() {
    console.log('Waiting for Location Continue button...');

    const continueButton = this.locator(
      locationsLocators.continueButton
    ).first();

    await expect(continueButton).toBeVisible({
      timeout: 15_000,
    });

    console.log('Waiting for Location Continue to become enabled...');

    await expect(continueButton).toBeEnabled({
      timeout: 30_000,
    });

    console.log('Location Continue button is enabled.');

    await continueButton.click();

    console.log('Clicked Continue on Locations page.');
  }
}

module.exports = { LocationsPage };