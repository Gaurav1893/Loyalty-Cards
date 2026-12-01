const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { LoginPage } = require('../../src/pages/LoginPage');
const { OTPPage } = require('../../src/pages/OTPPage');
const { loginData } = require('../../src/test-data/login.data');

test.describe('Login', () => {

  test('Verify registered user can login successfully using valid email and OTP', async ({ page }) => {

    // Initialize page objects
    const loginPage = new LoginPage(page);
    const otpPage = new OTPPage(page);

    // Get registered user email
    const email = loginData.validUser.email;

    if (!email) {
      throw new Error('Login email is missing in login.data.js or .env file');
    }

    // Step 1: Open Login page
    await loginPage.open();

    // Step 2: Verify Login page is displayed
    await loginPage.verifyLoginPageDisplayed();

    // Capture time before requesting OTP
    // This helps retrieve only the newly generated OTP email
    const otpRequestTime = new Date();

    // Step 3: Enter registered email and click Continue
    await loginPage.loginWithEmail(email);

    // Step 4: Verify OTP screen is displayed
    await otpPage.verifyOTPScreenDisplayed();

    // Step 5: Retrieve OTP from email
    const otp = await otpPage.getOTPFromEmail({
      email,
      since: otpRequestTime,
    });

    console.log('OTP retrieved successfully');

    expect(otp).toBeTruthy();

    // Step 6: Enter OTP
    await otpPage.enterOTP(String(otp));

    // Step 7: Click Verify
    await otpPage.clickVerify();

    // Step 8: Verify user is redirected to Dashboard
    await expect(page).toHaveURL('https://stamps-dev-cloudrun.web.app/', {
      timeout: 30000,
    });

    console.log('Login successful - Dashboard displayed');
  });

});