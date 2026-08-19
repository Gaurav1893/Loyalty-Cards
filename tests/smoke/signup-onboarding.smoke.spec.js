const { test } = require('../../src/fixtures/test.fixtures');
const { assertRequiredEnv } = require('../../src/config/env.config');
const { buildSignUpTestData } = require('../../src/test-data/signup.data');

test.describe(
  'Smoke – Sign Up, OTP, Onboarding & General Info',
  () => {

    test.beforeAll(() => {
      assertRequiredEnv();
    });

    test(
      'should complete sign up, OTP verification, onboarding and General Info',
      async ({
        page,
        loginPage,
        signUpPage,
        otpPage,
       onboardingPage,
        generalInfoPage,
        locationsPage,
        cardDetailsPage,
        choosePlanPage,
        stripeCheckoutPage,
        dashboardPage,
      }) => {

        const signUpStartedAt = new Date();

        const userDetails = await buildSignUpTestData();

        // ==========================================
        // LOGIN
        // ==========================================

        await loginPage.open();

        await loginPage.verifyLoginPageDisplayed();

        // ==========================================
        // SIGN UP
        // ==========================================

        await loginPage.clickSignUp();

        await signUpPage.verifySignUpPageDisplayed();

        await signUpPage.enterUserDetails(userDetails);

        await signUpPage.submitSignUp();

        // ==========================================
        // OTP
        // ==========================================

        await otpPage.verifyOTPScreenDisplayed();

        const otp = await otpPage.getOTPFromEmail({
          email: userDetails.email,
          inboxId: userDetails.inboxId,
          since: signUpStartedAt,
        });

        await otpPage.enterOTP(otp);

        await otpPage.clickVerify();

        console.log('===== AFTER OTP VERIFY =====');

        console.log('URL:', page.url());

        console.log(
          'BODY:',
          (await page.locator('body').innerText()).slice(0, 3000)
        );

        console.log('============================');

        await otpPage.verifyOTPSuccessful();

        console.log('OTP verification completed.');

        // ==========================================
        // ONBOARDING SCREEN 1
        // ==========================================

        await onboardingPage.verifyFirstOnboardingScreen();

        await onboardingPage.clickNext();

        // ==========================================
        // ONBOARDING SCREEN 2
        // ==========================================

        await onboardingPage.verifySecondOnboardingScreen();

        await onboardingPage.clickGetStarted();

        // ==========================================
        // GENERAL INFO
        // ==========================================

        await generalInfoPage.verifyGeneralInfoPageDisplayed();

// Enter Shop Name slowly
await generalInfoPage.enterShopName(
  'BigBangTheory'
);

// Enter Phone Number slowly
await generalInfoPage.enterPhoneNumber(
  '+918765432189'
);

// Wait for application validation
//await generalInfoPage.waitForContinueEnabled();

// Click Continue
await generalInfoPage.clickContinue();
// ==========================================
// LOCATION
// ==========================================

await locationsPage.verifyLocationsPageDisplayed();

// Search location
await locationsPage.verifyLocationsPageDisplayed();

await locationsPage.searchLocation('USA');

await locationsPage.selectFirstLocationResult();

await locationsPage.enterStoreName('Store For USA');

await locationsPage.clickContinue();
await cardDetailsPage.verifyCardDetailsPageDisplayed();

await cardDetailsPage.clickContinue();
// Choose Plan
await choosePlanPage.verifyChoosePlanPageDisplayed();
await choosePlanPage.clickStartNow();

// Stripe Checkout
await stripeCheckoutPage.verifyCheckoutPageDisplayed();

await stripeCheckoutPage.enterBillingDetails();

await stripeCheckoutPage.enterCardDetails();

await stripeCheckoutPage.clickStartTrial();
await dashboardPage.verifyDashboardPageDisplayed();

await dashboardPage.clickGoToDashboard();
  }
  
);
}); 