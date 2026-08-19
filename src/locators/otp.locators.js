/**
 * OTP verification page locators.
 * Keep selectors specific to the OTP screen.
 */
const otpLocators = {
  pageTitle:
    'h1:has-text("Check your inbox"), ' +
    'h1:has-text("Verify"), ' +
    '[data-testid="otp-page"]',

  singleOtpInput:
    'input[name="otp"], ' +
    'input[autocomplete="one-time-code"], ' +
    '[data-testid="otp-input"]',

  otpDigitInputs:
    'input[aria-label*="OTP digit"], ' +
    'input[maxlength="1"][autocomplete="one-time-code"], ' +
    '[data-testid="otp-digit"]',

  verifyButton:
    'button:has-text("Verify"), ' +
    'button:has-text("Confirm"), ' +
    '[data-testid="otp-verify"]',

  successMessage:
    '[data-testid="otp-success"], ' +
    '.success-message',
};

module.exports = { otpLocators };