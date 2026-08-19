const { chromium } = require('@playwright/test');

async function searchWelcomeStep() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://stamps-dev-cloudrun.web.app/login', { waitUntil: 'networkidle' });

  const resp = await page.request.get('https://stamps-dev-cloudrun.web.app/assets/index-ruJziwGG.js');
  const body = await resp.text();

  const terms = [
    'welcome',
    'onboarding.welcome',
    'tell_us_a_bit_more',
    'add_new_store_location',
    'Create your digital loyalty',
    'globalNextButtonLabel',
    'Next',
    'Continue',
    'Get Started',
    'step_progress',
  ];

  for (const term of terms) {
    let idx = 0;
    let n = 0;
    while ((idx = body.indexOf(term, idx)) >= 0 && n < 2) {
      console.log(`\n=== ${term} ===`);
      console.log(body.slice(Math.max(0, idx - 100), idx + 250));
      idx += term.length;
      n += 1;
    }
  }

  await browser.close();
}

searchWelcomeStep().catch(console.error);
