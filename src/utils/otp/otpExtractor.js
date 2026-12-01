/**
 * Extracts the OTP from parsed email content.
 *
 * @param {string} content
 * @param {string} [pattern]
 * @returns {string}
 */
function extractOtpFromText(content, pattern) {
  if (!content) {
    throw new Error('OTP email content is empty.');
  }

  const cleanedContent = content
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  // Examples:
  // OTP is 123456
  // Verification code: 123456
  // Login code 123456
  // One-time password: 123456
  const codeBeforeNumber = [
    /(?:otp|one[-\s]?time password)[^0-9]{0,40}(\d{6})/i,
    /(?:verification code|verify code)[^0-9]{0,40}(\d{6})/i,
    /(?:login code|sign[-\s]?in code)[^0-9]{0,40}(\d{6})/i,
    /(?:security code)[^0-9]{0,40}(\d{6})/i,
  ];

  for (const regex of codeBeforeNumber) {
    const match = cleanedContent.match(regex);

    if (match?.[1]) {
      return match[1];
    }
  }

  // Examples:
  // 123456 is your verification code
  // 123456 is your OTP
  const numberBeforeCode =
    cleanedContent.match(
      /(\d{6})[^a-z0-9]{0,30}(?:is\s+your\s+)?(?:otp|verification code|login code|security code|one[-\s]?time password)/i
    );

  if (numberBeforeCode?.[1]) {
    return numberBeforeCode[1];
  }

  /*
   * Fallback:
   * Find all 6-digit numbers in the actual parsed email body.
   *
   * Only return one when there is exactly one unique candidate.
   * This prevents selecting a random number.
   */
  const matches = [
    ...cleanedContent.matchAll(/\b\d{6}\b/g),
  ].map((match) => match[0]);

  const uniqueCodes = [...new Set(matches)];

  if (uniqueCodes.length === 1) {
    return uniqueCodes[0];
  }

  if (uniqueCodes.length > 1) {
    throw new Error(
      `Multiple possible OTP values found in email: ${uniqueCodes.join(
        ', '
      )}`
    );
  }

  // Last fallback to configured regex
  if (pattern) {
    const configuredRegex = new RegExp(pattern, 'i');
    const configuredMatch =
      cleanedContent.match(configuredRegex);

    if (configuredMatch?.[1]) {
      return configuredMatch[1];
    }
  }

  throw new Error('OTP not found in email content.');
}

module.exports = { extractOtpFromText };