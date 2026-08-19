/**
 * Extracts a numeric OTP from email subject/body using configured regex.
 * @param {string} content
 * @param {string} [pattern]
 */
function extractOtpFromText(content, pattern) {
  const regex = new RegExp(pattern || String.raw`\b(\d{6})\b`);
  const match = content.match(regex);

  if (!match || !match[1]) {
    throw new Error('OTP not found in email content.');
  }

  return match[1];
}

module.exports = { extractOtpFromText };
