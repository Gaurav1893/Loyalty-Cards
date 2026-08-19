const base = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { SignUpPage } = require('../pages/SignUpPage');
const { OTPPage } = require('../pages/OTPPage');
const { OnboardingPage } = require('../pages/OnboardingPage');
const { GeneralInfoPage } = require('../pages/GeneralInfoPage');
const { LocationsPage } = require('../pages/LocationsPage');
const { CardDetailsPage } = require('../pages/CardDetailsPage');
const { ChoosePlanPage } = require('../pages/ChoosePlanPage');
const { StripeCheckoutPage } = require('../pages/StripeCheckoutPage');
const { DashboardPage } = require('../pages/DashboardPage');

const test = base.test.extend({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },

  otpPage: async ({ page }, use) => {
    await use(new OTPPage(page));
  },

  onboardingPage: async ({ page }, use) => {
    await use(new OnboardingPage(page));
  },

  generalInfoPage: async ({ page }, use) => {
    await use(new GeneralInfoPage(page));
  },

  locationsPage: async ({ page }, use) => {
    await use(new LocationsPage(page));
  },

  cardDetailsPage: async ({ page }, use) => {
    await use(new CardDetailsPage(page));
  },
  choosePlanPage: async ({ page }, use) => {
    await use(new ChoosePlanPage(page));
    
  },

  stripeCheckoutPage: async ({ page }, use) => {
    await use(new StripeCheckoutPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});

const expect = base.expect;

module.exports = {
  test,
  expect,
};