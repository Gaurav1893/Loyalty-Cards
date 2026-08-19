const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class DashboardPage extends BasePage {

  async verifyDashboardPageDisplayed() {
    console.log('Checking Dashboard page...');

    const dashboardButton = this.page.getByRole('button', {
      name: 'Go to Dashboard',
      exact: true,
    });

    await expect(dashboardButton).toBeVisible({
      timeout: 15000,
    });

    console.log('Go to Dashboard button is displayed.');
  }

  async clickGoToDashboard() {
    console.log('Clicking Go to Dashboard...');

    const dashboardButton = this.page.getByRole('button', {
      name: 'Go to Dashboard',
      exact: true,
    });

    await expect(dashboardButton).toBeVisible({
      timeout: 15000,
    });

    await expect(dashboardButton).toBeEnabled({
      timeout: 15000,
    });

    await dashboardButton.click();

    console.log('Clicked Go to Dashboard.');
  }
}

module.exports = {
  DashboardPage,
};