/**
 * Sign Up page locators.
 * Update selectors to match your application DOM.
 */
const signUpLocators = {
  pageTitle: 'h1:has-text("Welcome to Stamps"), h1:has-text("Sign Up"), h1:has-text("Create"), [data-testid="signup-page"]',
  fullNameInput: 'input[name="fullName"], input[name="name"], input[placeholder*="Full name" i], [data-testid="signup-full-name"]',
  emailInput: 'input[type="email"], input[name="email"], [data-testid="signup-email"]',
  passwordInput: 'input[type="password"], input[name="password"], [data-testid="signup-password"]',
  submitButton: 'button:has-text("Create account"), button:has-text("Sign Up"), button:has-text("Create Account"), button[type="submit"], [data-testid="signup-submit"]',
};

module.exports = { signUpLocators };
