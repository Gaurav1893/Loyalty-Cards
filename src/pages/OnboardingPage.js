const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class OnboardingPage extends BasePage {

  async verifyFirstOnboardingScreen() {
    console.log('===== VERIFYING FIRST ONBOARDING SCREEN =====');

    await this.page.waitForLoadState('domcontentloaded');

    // Wait for the actual onboarding content
    await expect(
      this.page.getByText('Your digital loyalty card.', { exact: false })
    ).toBeVisible({ timeout: 30_000 });

    // Verify Next button
    await expect(
      this.page.getByRole('button', { name: 'Next', exact: true })
    ).toBeVisible({ timeout: 15_000 });

    console.log('First onboarding screen is displayed.');
  }

  async clickNext() {
    const nextButton = this.page.getByRole('button', {
      name: 'Next',
      exact: true
    });

    await expect(nextButton).toBeVisible({ timeout: 15_000 });
    await expect(nextButton).toBeEnabled({ timeout: 15_000 });

    await nextButton.click();

    console.log('Clicked Next on first onboarding screen.');
  }

  async verifySecondOnboardingScreen() {
    console.log('===== VERIFYING SECOND ONBOARDING SCREEN =====');

    await expect(
      this.page.getByRole('button', {
        name: /get started/i
      })
    ).toBeVisible({ timeout: 30_000 });

    console.log('Second onboarding screen is displayed.');
  }

  async clickGetStarted() {
    const getStartedButton = this.page.getByRole('button', {
      name: /get started/i
    });

    await expect(getStartedButton).toBeVisible({ timeout: 15_000 });
    await expect(getStartedButton).toBeEnabled({ timeout: 15_000 });

    await getStartedButton.click();

    console.log('Clicked Get Started.');
  }
}

module.exports = { OnboardingPage };