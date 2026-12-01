const { ImapFlow } = require('imapflow');
const { simpleParser } = require('mailparser');

const { env } = require('../../config/env.config');
const { extractOtpFromText } = require('./otpExtractor');

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Waits for the latest OTP email.
 *
 * @param {{
 *   email: string;
 *   inboxId?: string;
 *   since?: Date;
 * }} options
 */
async function waitForOtp(options = {}) {
  const targetEmail = options.email;
  const imapUser = env.emailUsername;
  const imapPassword = env.emailPassword;

  if (!targetEmail) {
    throw new Error(
      'Target login email is missing while retrieving OTP.'
    );
  }

  if (!imapUser) {
    throw new Error(
      'EMAIL_USERNAME is missing. Add it to the root .env file.'
    );
  }

  if (!imapPassword) {
    throw new Error(
      'EMAIL_PASSWORD is missing. Add your Gmail App Password to the root .env file.'
    );
  }

  console.log('Email service:', env.emailService);
  console.log('IMAP username configured:', Boolean(imapUser));
  console.log(
    'IMAP password configured:',
    Boolean(imapPassword)
  );
  console.log('Waiting for OTP for:', targetEmail);

  const since =
    options.since ||
    new Date(Date.now() - 5 * 60 * 1000);

  const deadline =
    Date.now() + env.otpWaitTimeoutMs;

  const client = new ImapFlow({
    host: env.imapHost,
    port: env.imapPort,
    secure: true,

    auth: {
      user: imapUser,
      pass: imapPassword,
    },

    logger: false,
  });

  try {
    await client.connect();

    console.log('Connected to Gmail IMAP successfully.');

    while (Date.now() < deadline) {
      const lock =
        await client.getMailboxLock('INBOX');

      try {
        const messages = [];

        /*
         * Do not use seen:false.
         *
         * Gmail may mark an OTP email as Seen before
         * Playwright reads it.
         */
        for await (const message of client.fetch(
          { since },
          {
            uid: true,
            envelope: true,
            source: true,
          }
        )) {
          const receivedAt =
            message.envelope?.date
              ? new Date(
                  message.envelope.date
                ).getTime()
              : 0;

          /*
           * Ignore messages older than this login request.
           * Small tolerance is allowed because server/client
           * timestamps may differ slightly.
           */
          if (
            receivedAt &&
            receivedAt <
              since.getTime() - 30000
          ) {
            continue;
          }

          const recipients =
            (
              message.envelope?.to || []
            )
              .map((item) =>
                item.address?.toLowerCase()
              )
              .filter(Boolean);

          const requestedEmail =
            targetEmail.toLowerCase();

          /*
           * Accept:
           * 1. email explicitly sent to requested address
           * 2. same Gmail mailbox used for login/IMAP
           */
          const sentToRequestedEmail =
            recipients.includes(
              requestedEmail
            );

          const sameMailbox =
            requestedEmail ===
            imapUser.toLowerCase();

          if (
            sentToRequestedEmail ||
            sameMailbox
          ) {
            messages.push(message);
          }
        }

        messages.sort((a, b) => {
          const aDate =
            a.envelope?.date
              ? new Date(
                  a.envelope.date
                ).getTime()
              : 0;

          const bDate =
            b.envelope?.date
              ? new Date(
                  b.envelope.date
                ).getTime()
              : 0;

          return bDate - aDate;
        });

        for (const message of messages) {
          if (!message.source) {
            continue;
          }

          const parsed =
            await simpleParser(
              message.source
            );

          const subject =
            parsed.subject || '';

          const text =
            parsed.text || '';

          const html =
            typeof parsed.html === 'string'
              ? parsed.html
              : '';

          const content = `
            ${subject}
            ${text}
            ${html}
          `;

          console.log(
            'Checking email subject:',
            subject
          );

          try {
            const otp =
              extractOtpFromText(
                content,
                env.otpRegex
              );

            /*
             * Do not normally print OTPs in logs.
             * Keeping this temporarily helps verify
             * your automation during setup.
             */
            console.log(
              'OTP fetched successfully:',
              otp
            );

            return otp;
          } catch (error) {
            console.log(
              'Email did not contain a valid OTP. Checking next email.'
            );
          }
        }
      } finally {
        lock.release();
      }

      console.log(
        'OTP email not received yet. Retrying...'
      );

      await sleep(
        env.otpPollIntervalMs
      );
    }

    throw new Error(
      `Timed out waiting for OTP email sent to ${targetEmail}.`
    );
  } catch (error) {
    throw new Error(
      `OTP retrieval failed: ${error.message}`
    );
  } finally {
    if (client.usable) {
      await client.logout();
    }
  }
}

module.exports = { waitForOtp };