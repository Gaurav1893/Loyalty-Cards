const { env } = require('../../config/env.config');
const mailSlurpService = require('./mailslurp.service');
const mailosaurService = require('./mailosaur.service');
const imapService = require('./imap.service');

/**
 * Creates a unique test email when the provider supports it.
 * @returns {Promise<{ email: string; inboxId?: string }>}
 */
async function createTestEmailAccount() {
  switch (env.emailService) {
    case 'mailslurp':
      return mailSlurpService.createInbox();
    case 'mailosaur':
      return { email: mailosaurService.buildUniqueEmail() };
    case 'imap': {
      const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
      const [localPart, domain] = env.emailUsername.split('@');

      if (!localPart || !domain) {
        throw new Error('EMAIL_USERNAME must be a valid email when EMAIL_SERVICE=imap.');
      }

      // Gmail-style plus addressing: user+tag@gmail.com
      return { email: `${localPart}+signup${suffix}@${domain}` };
    }
    default:
      throw new Error(`Unsupported EMAIL_SERVICE: ${env.emailService}`);
  }
}

/**
 * Waits for and returns OTP from the configured email provider.
 * @param {{ email: string; inboxId?: string; since?: Date }} options
 */
async function retrieveOtpFromEmail(options) {
  switch (env.emailService) {
    case 'mailslurp':
      return mailSlurpService.waitForOtp(options);
    case 'mailosaur':
      return mailosaurService.waitForOtp(options);
    case 'imap':
      return imapService.waitForOtp(options);
    default:
      throw new Error(`Unsupported EMAIL_SERVICE: ${env.emailService}`);
  }
}

module.exports = { createTestEmailAccount, retrieveOtpFromEmail };
