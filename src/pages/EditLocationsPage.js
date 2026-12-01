const { expect } = require('@playwright/test');

const { BasePage } = require('./BasePage');

const {
  editLocationsLocators,
} = require('../locators/edit-locations.locators');

class EditLocationsPage extends BasePage {
    async verifyEditLocationsPageDisplayed() {
        console.log('Checking Edit Locations page...');
      
        const pageTitle = this.page.getByRole('heading', {
          name: editLocationsLocators.pageTitleText,
          exact: true,
        });
      
        await expect(pageTitle).toBeVisible({
          timeout: 15000,
        });
      
        console.log('Edit Locations page is displayed.');
      }

  async verifySearchDisplayed() {
    const searchInput = this
      .locator(editLocationsLocators.searchInput)
      .first();

    await expect(searchInput).toBeVisible({
      timeout: 15000,
    });
  }

  async verifyAddNewLocationDisplayed() {
    const addNewLocationButton = this
      .locator(editLocationsLocators.addNewLocationButton)
      .first();

    await expect(addNewLocationButton).toBeVisible({
      timeout: 15000,
    });
  }

  async clickAddNewLocation() {
    const addNewLocationButton = this
      .locator(editLocationsLocators.addNewLocationButton)
      .first();

    await expect(addNewLocationButton).toBeVisible();
    await expect(addNewLocationButton).toBeEnabled();

    await addNewLocationButton.click();
  }

  async searchLocation(shopName) {
    const searchInput = this
      .locator(editLocationsLocators.searchInput)
      .first();

    await expect(searchInput).toBeVisible();

    await searchInput.fill(shopName);
  }

  async verifyUpdateSubscriptionDisabled() {
    const updateButton = this
      .locator(editLocationsLocators.updateSubscriptionButton)
      .first();

    await expect(updateButton).toBeDisabled();
  }

  async clickUpdateSubscription() {
    const updateButton = this
      .locator(editLocationsLocators.updateSubscriptionButton)
      .first();

    await expect(updateButton).toBeVisible();
    await expect(updateButton).toBeEnabled();

    await updateButton.click();
  }
}

module.exports = {
  EditLocationsPage,
};