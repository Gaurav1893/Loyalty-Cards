const { MailSlurp } = require('mailslurp-client');
const { env } = require('../../config/env.config');
const { extractOtpFromText } = require('./otpExtractor');

/** @type {import('mailslurp-client').MailSlurp | null} */
let client = null;

function getClient() {
  if (!env.mailSlurpApiKey) {
    throw new Error('MAILSLURP_API_KEY is required when EMAIL_SERVICE=mailslurp.');
  }

  if (!client) {
    client = new MailSlurp({ apiKey: env.mailSlurpApiKey });
  }

  return client;
}

async function createInbox() {
  const mailslurp = getClient();
  const inbox = await mailslurp.createInbox();

  return {
    email: inbox.emailAddress,
    inboxId: inbox.id,
  };
}

/**
 * @param {{ email: string; inboxId?: string; since?: Date }} options
 */
async function waitForOtp(options) {
  const mailslurp = getClient();

  if (!options.inboxId) {
    throw new Error('MailSlurp inboxId is required to retrieve OTP.');
  }

  const email = await mailslurp.waitForLatestEmail(
    options.inboxId,
    env.otpWaitTimeoutMs,
    true
  );

  const content = `${email.subject || ''}\n${email.body || ''}`;
  return extractOtpFromText(content, env.otpRegex);
}

module.exports = { createInbox, waitForOtp };
