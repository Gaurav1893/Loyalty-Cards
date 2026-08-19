const { ImapFlow } = require('imapflow');
const { env } = require('../../config/env.config');
const { extractOtpFromText } = require('./otpExtractor');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * @param {{ email: string; inboxId?: string; since?: Date }} options
 */
async function waitForOtp(options) {
  const imapUser = options.email || env.emailUsername;

  if (!imapUser || !env.emailPassword) {
    throw new Error('A sign-up email and EMAIL_PASSWORD are required when EMAIL_SERVICE=imap.');
  }

  const since = options.since || new Date(Date.now() - 5 * 60 * 1000);
  const deadline = Date.now() + env.otpWaitTimeoutMs;

  let client;

  try {
    client = new ImapFlow({
      host: env.imapHost,
      port: env.imapPort,
      secure: true,
      auth: {
        user: imapUser,
        pass: env.emailPassword,
      },
      logger: false,
    });

    await client.connect();
  } catch (error) {
    throw new Error(
      `Gmail IMAP login failed for ${imapUser}. Use a Gmail App Password in EMAIL_PASSWORD (not your normal login password). Original error: ${error.message}`
    );
  }

  try {
    while (Date.now() < deadline) {
      const lock = await client.getMailboxLock('INBOX');

      try {
        const messages = [];

        for await (const message of client.fetch(
          { seen: false, since },
          { envelope: true, source: true }
        )) {
          const messageDate = message.envelope?.date ? new Date(message.envelope.date).getTime() : 0;
          if (messageDate && messageDate < since.getTime() - 60_000) {
            continue;
          }

          const recipients = (message.envelope?.to || []).map((item) => item.address?.toLowerCase());
          const sentToTarget = recipients.includes(options.email.toLowerCase());

          if (sentToTarget || options.email.toLowerCase() === imapUser.toLowerCase()) {
            messages.push(message);
          }
        }

        messages.sort((a, b) => {
          const aDate = a.envelope?.date ? new Date(a.envelope.date).getTime() : 0;
          const bDate = b.envelope?.date ? new Date(b.envelope.date).getTime() : 0;
          return bDate - aDate;
        });

        if (messages.length > 0) {
          const latest = messages[0];
          const raw = latest.source?.toString('utf8') || '';
          const subject = latest.envelope?.subject || '';
          const otp = extractOtpFromText(`${subject}\n${raw}`, env.otpRegex);

          await client.messageFlagsAdd(latest.uid, ['\\Seen'], { uid: true });
          return otp;
        }
      } finally {
        lock.release();
      }

      await sleep(env.otpPollIntervalMs);
    }

    throw new Error(`Timed out waiting for OTP email sent to ${options.email}.`);
  } finally {
    await client.logout();
  }
}

module.exports = { waitForOtp };
