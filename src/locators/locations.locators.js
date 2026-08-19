const locationsLocators = {
  // Location/address search field
  locationSearchInput:
    'input[placeholder*="Bartelsstraße"]',

  // Store name field
  storeNameInput:
    'input[name="locationsData.0.name"]',

  // Continue button
  continueButton:
    'button:has-text("Continue")',
};

module.exports = { locationsLocators };