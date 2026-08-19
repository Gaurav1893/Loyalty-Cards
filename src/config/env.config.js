require('dotenv').config();

const env = {
  baseUrl: process.env.BASE_URL || '',
  testFullName: process.env.TEST_FULL_NAME || 'Test User',
  testEmails: (process.env.TEST_EMAILS || process.env.TEST_EMAIL || '')
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean),
  testPassword: process.env.TEST_PASSWORD || 'Test@Password123',
  emailService: (process.env.EMAIL_SERVICE || 'mailslurp').toLowerCase(),
  emailUsername: process.env.EMAIL_USERNAME || '',
  emailPassword: process.env.EMAIL_PASSWORD || '',
  mailSlurpApiKey: process.env.MAILSLURP_API_KEY || '',
  mailosaurApiKey: process.env.MAILOSAUR_API_KEY || '',
  mailosaurServerId: process.env.MAILOSAUR_SERVER_ID || '',
  imapHost: process.env.EMAIL_IMAP_HOST || 'imap.gmail.com',
  imapPort: Number(process.env.EMAIL_IMAP_PORT || 993),
  otpRegex: process.env.OTP_REGEX || String.raw`\b(\d{6})\b`,
  otpWaitTimeoutMs: Number(process.env.OTP_WAIT_TIMEOUT_MS || 120_000),
  otpPollIntervalMs: Number(process.env.OTP_POLL_INTERVAL_MS || 3_000),
};

function assertRequiredEnv() {
  if (!env.baseUrl) {
    throw new Error('BASE_URL is required. Set it in your .env file.');
  }

  if (env.emailService === 'imap' && !env.emailPassword) {
    throw new Error('EMAIL_PASSWORD is required when EMAIL_SERVICE=imap.');
  }

  if (env.emailService === 'imap' && env.testEmails.length === 0) {
    throw new Error('TEST_EMAILS (or TEST_EMAIL) is required when EMAIL_SERVICE=imap with fixed Gmail accounts.');
  }
}

module.exports = { env, assertRequiredEnv };
