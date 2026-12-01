const path = require('path');
const dotenv = require('dotenv');

// Always load .env from project root
dotenv.config({
  path: path.resolve(__dirname, '../../.env'),
});

function firstEmail(value) {
  if (!value) {
    return '';
  }

  return value
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean)[0] || '';
}

const env = {
  // Application
  baseUrl:
    process.env.BASE_URL ||
    process.env.APP_BASE_URL ||
    '',

  // Login test email
  testEmail:
    process.env.LOGIN_EMAIL ||
    process.env.TEST_EMAIL ||
    firstEmail(process.env.TEST_EMAILS),

  // Email provider
  emailService:
    (process.env.EMAIL_SERVICE || 'imap').toLowerCase(),

  // Gmail account used by IMAP
  emailUsername:
    process.env.EMAIL_USERNAME ||
    firstEmail(process.env.TEST_EMAILS),

  emailPassword:
    process.env.EMAIL_PASSWORD || '',

  // IMAP
  imapHost:
    process.env.EMAIL_IMAP_HOST || 'imap.gmail.com',

  imapPort:
    Number(process.env.EMAIL_IMAP_PORT || 993),

  // OTP
  otpRegex:
    process.env.OTP_REGEX ||
    String.raw`\b(\d{6})\b`,

  otpWaitTimeoutMs:
    Number(process.env.OTP_WAIT_TIMEOUT_MS || 120000),

  otpPollIntervalMs:
    Number(process.env.OTP_POLL_INTERVAL_MS || 3000),
};

module.exports = { env };