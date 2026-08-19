const { env } = require('../config/env.config');
const { createTestEmailAccount } = require('../utils/otp');
const { pickTestEmail } = require('../utils/testEmailPool');

/**
 * Builds sign-up test data with a unique, receivable email address.
 * @param {Partial<{ fullName: string; password: string; email: string; inboxId?: string }>} overrides
 */
async function buildSignUpTestData(overrides = {}) {
  let email = overrides.email;
  let inboxId = overrides.inboxId;

  if (!email) {
    const fixedEmail = pickTestEmail();

    if (fixedEmail) {
      email = fixedEmail;
    } else {
      const account = await createTestEmailAccount();
      email = account.email;
      inboxId = account.inboxId;
    }
  }

  return {
    fullName: overrides.fullName || env.testFullName,
    email,
    password: overrides.password || env.testPassword,
    inboxId,
  };
}

module.exports = { buildSignUpTestData };
