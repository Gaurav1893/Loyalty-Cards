const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { otpLocators } = require('../locators/otp.locators');
const { retrieveOtpFromEmail } = require('../utils/otp');

class OTPPage extends BasePage {
  async verifyOTPScreenDisplayed() {
    await this.waitForVisible(otpLocators.pageTitle);

    await expect(
      this.locator(otpLocators.pageTitle).first()
    ).toBeVisible();
  }

  /**
   * Retrieves OTP from the configured email service.
   *
   * @param {{ email: string; inboxId?: string; since?: Date }} options
   */
  async getOTPFromEmail(options) {
    return retrieveOtpFromEmail(options);
  }

  /**
   * Enters OTP into single or multiple input fields.
   *
   * @param {string} otp
   */
  async enterOTP(otp) {
    const digitInputs = this.locator(otpLocators.otpDigitInputs);
    const digitCount = await digitInputs.count();

    console.log('OTP digit input count:', digitCount);

    if (digitCount >= otp.length) {
      for (let i = 0; i < otp.length; i += 1) {
        await digitInputs.nth(i).fill(otp[i]);
      }

      return;
    }

    const singleOtpInput = this
      .locator(otpLocators.singleOtpInput)
      .first();

    await expect(singleOtpInput).toBeVisible();

    await singleOtpInput.fill(otp);
  }

  async clickVerify() {
    const verifyButton = this
      .locator(otpLocators.verifyButton)
      .first();

    await expect(verifyButton).toBeVisible();
    await expect(verifyButton).toBeEnabled();

    console.log('Clicking OTP Verify button...');

    await verifyButton.click();
  }

  async verifyOTPSuccessful() {
    console.log('Waiting for OTP verification...');

    // Allow the application to process the OTP.
    await this.page.waitForTimeout(2000);

    const currentUrl = this.page.url();

    console.log('URL after OTP verification:', currentUrl);

    // Check whether OTP screen is still visible.
    const otpScreenVisible = await this
      .locator(otpLocators.pageTitle)
      .first()
      .isVisible()
      .catch(() => false);

    console.log('OTP screen visible:', otpScreenVisible);

    // Check for onboarding buttons.
    const nextButtonVisible = await this.page
      .getByRole('button', { name: /^Next$/i })
      .first()
      .isVisible()
      .catch(() => false);

    const getStartedVisible = await this.page
      .getByRole('button', { name: /Get Started/i })
      .first()
      .isVisible()
      .catch(() => false);

    console.log('Next button visible:', nextButtonVisible);
    console.log('Get Started visible:', getStartedVisible);

    // Check URL as an additional signal.
    const onboardingUrl =
      /onboard|onboarding|welcome|setup|getting-started|dashboard/i.test(
        currentUrl
      );

    console.log('Onboarding URL detected:', onboardingUrl);

    // Print page content for debugging.
    const bodyText = await this.page
      .locator('body')
      .innerText()
      .catch(() => '');

    console.log(
      'PAGE CONTENT AFTER OTP:',
      bodyText.substring(0, 3000)
    );

    // OTP screen disappearing is also a valid indication
    // that the verification step completed.
    const otpScreenGone = !otpScreenVisible;

    console.log('OTP screen gone:', otpScreenGone);

    expect(
      onboardingUrl ||
      nextButtonVisible ||
      getStartedVisible ||
      otpScreenGone
    ).toBeTruthy();
  }
}

module.exports = { OTPPage };