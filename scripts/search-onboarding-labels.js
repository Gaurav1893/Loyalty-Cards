const { chromium } = require('@playwright/test');

async function searchOnboardingLabels() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://stamps-dev-cloudrun.web.app/login', { waitUntil: 'networkidle' });

  const resp = await page.request.get('https://stamps-dev-cloudrun.web.app/assets/index-ruJziwGG.js');
  const body = await resp.text();

  const regexes = [
    /onboarding\.[a-zA-Z0-9_.]+/g,
    /generalInformation/g,
    /setCurrentStep\("[^"]+"\)/g,
    /currentStep===\("[^"]+"\)/g,
    /"[A-Z_]+"\s*:\s*\(\)\s*=>\s*h\.jsx/g,
  ];

  for (const regex of regexes) {
    const matches = [...new Set(body.match(regex) || [])];
    if (matches.length) {
      console.log(`\n${regex}: (${matches.length})`);
      console.log(matches.slice(0, 40).join('\n'));
    }
  }

  // Find strings near setCurrentStep
  let idx = 0;
  const steps = new Set();
  while ((idx = body.indexOf('setCurrentStep', idx)) >= 0) {
    steps.add(body.slice(idx, idx + 80));
    idx += 1;
  }
  console.log('\nsetCurrentStep samples:');
  [...steps].slice(0, 20).forEach((s) => console.log(s));

  await browser.close();
}

searchOnboardingLabels().catch(console.error);
