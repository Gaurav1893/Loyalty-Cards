const { test, expect } = require('@playwright/test');
require('dotenv').config();

const { LoginPage } = require('../../src/pages/LoginPage');
const { OTPPage } = require('../../src/pages/OTPPage');
const { DashboardPage } = require('../../src/pages/DashboardPage');
const {
  EditLocationsPage,
} = require('../../src/pages/EditLocationsPage');

const { loginData } = require('../../src/test-data/login.data');

test.describe('Edit Locations', () => {

  test('Verify user can navigate from My Card to Edit Locations page', async ({ page }) => {

    // Initialize page objects
    const loginPage = new LoginPage(page);
    const otpPage = new OTPPage(page);
    const dashboardPage = new DashboardPage(page);
    const editLocationsPage = new EditLocationsPage(page);

    // Get registered user email
    const email = loginData.validUser.email;

    if (!email) {
      throw new Error(
        'Login email is missing in login.data.js or .env file'
      );
    }

    // Step 1: Open Login page
    await loginPage.open();

    // Step 2: Verify Login page
    await loginPage.verifyLoginPageDisplayed();

    // Capture time before requesting OTP
    const otpRequestTime = new Date();

    // Step 3: Login using registered email
    await loginPage.loginWithEmail(email);

    // Step 4: Verify OTP screen
    await otpPage.verifyOTPScreenDisplayed();

    // Step 5: Fetch OTP from email
    const otp = await otpPage.getOTPFromEmail({
      email,
      since: otpRequestTime,
    });

    expect(otp).toBeTruthy();

    console.log('OTP retrieved successfully.');

    // Step 6: Enter OTP
    await otpPage.enterOTP(String(otp));

    // Step 7: Verify OTP
    await otpPage.clickVerify();

    // Step 8: Verify My Card page
    await dashboardPage.verifyMyCardPageDisplayed();

    // Step 9: Click Edit Locations
    await dashboardPage.clickEditLocations();

    // Step 10: Verify Edit Locations page
    await editLocationsPage.verifyEditLocationsPageDisplayed();

    // Step 11: Verify important controls
    await editLocationsPage.verifySearchDisplayed();

    await editLocationsPage.verifyAddNewLocationDisplayed();

    console.log(
      'Edit Locations page opened successfully.'
    );
  });

});