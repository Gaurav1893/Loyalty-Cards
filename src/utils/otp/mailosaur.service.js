const MailosaurClient = require('mailosaur');
const { env } = require('../../config/env.config');
const { extractOtpFromText } = require('./otpExtractor');

/** @type {import('mailosaur').default | null} */
let client = null;

function getClient() {
  if (!env.mailosaurApiKey) {
    throw new Error('MAILOSAUR_API_KEY is required when EMAIL_SERVICE=mailosaur.');
  }

  if (!env.mailosaurServerId) {
    throw new Error('MAILOSAUR_SERVER_ID is required when EMAIL_SERVICE=mailosaur.');
  }

  if (!client) {
    client = new MailosaurClient(env.mailosaurApiKey);
  }

  return client;
}

function buildUniqueEmail() {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  return `signup-${suffix}@${env.mailosaurServerId}.mailosaur.net`;
}

/**
 * @param {{ email: string; inboxId?: string; since?: Date }} options
 */
async function waitForOtp(options) {
  const mailosaur = getClient();

  const message = await mailosaur.messages.get(
    env.mailosaurServerId,
    { sentTo: options.email },
    { receivedAfter: options.since, timeout: env.otpWaitTimeoutMs }
  );

  const content = `${message.subject || ''}\n${message.text?.body || message.html?.body || ''}`;
  return extractOtpFromText(content, env.otpRegex);
}

module.exports = { buildUniqueEmail, waitForOtp };
