const { chromium } = require('@playwright/test');

async function searchOnboarding() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://stamps-dev-cloudrun.web.app/login', { waitUntil: 'networkidle' });

  const resp = await page.request.get('https://stamps-dev-cloudrun.web.app/assets/index-ruJziwGG.js');
  const body = await resp.text();

  const patterns = [
    'currentStep',
    'onboardingSteps',
    'SUBSCRIBED',
    'CARD_NOT_DESIGNED',
    'digital loyalty',
    'Create your',
    'Get started',
    'Tell us about',
    'business name',
    'shop name',
    'stepTitle',
    'onboardingStatus',
  ];

  for (const p of patterns) {
    let idx = 0;
    let count = 0;
    while ((idx = body.indexOf(p, idx)) >= 0 && count < 3) {
      console.log(`\n=== ${p} #${count + 1} ===`);
      console.log(body.slice(Math.max(0, idx - 80), idx + 180));
      idx += p.length;
      count += 1;
    }
  }

  await browser.close();
}

searchOnboarding().catch(console.error);
