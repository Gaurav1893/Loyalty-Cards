/**
 * Login page locators.
 * Update selectors to match your application DOM.
 */
const loginLocators = {
  pageTitle: 'h1:has-text("Access your Stamps Dashboard"), h1:has-text("Login"), h1:has-text("Sign in"), [data-testid="login-page"]',
  signUpButton: 'a:has-text("Signup"), a:has-text("Sign Up"), button:has-text("Sign Up"), [data-testid="sign-up-link"]',
  emailInput: 'input[type="email"], input[name="email"], [data-testid="login-email"]',
  passwordInput: 'input[type="password"], input[name="password"], [data-testid="login-password"]',
  loginButton: 'button:has-text("Continue"), button:has-text("Login"), button:has-text("Sign in"), [data-testid="login-submit"]',
};

module.exports = { loginLocators };
