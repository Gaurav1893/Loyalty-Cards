const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

async function searchBundle() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://stamps-dev-cloudrun.web.app/login', { waitUntil: 'networkidle' });

  const scriptUrl = 'https://stamps-dev-cloudrun.web.app/assets/index-ruJziwGG.js';
  const resp = await page.request.get(scriptUrl);
  const body = await resp.text();

  const keywords = [
    'onboard',
    'Onboard',
    'General Info',
    'Location',
    'Choose Plan',
    'Next',
    'Check your inbox',
    'Welcome to Stamps',
    'Create your digital',
    'store',
    'campaign',
  ];

  for (const keyword of keywords) {
    const idx = body.indexOf(keyword);
    if (idx >= 0) {
      console.log(`\n=== ${keyword} @ ${idx} ===`);
      console.log(body.slice(Math.max(0, idx - 120), idx + 200));
    }
  }

  const routePatterns = [...body.matchAll(/["']\/[a-zA-Z0-9/_-]+["']/g)]
    .map((m) => m[0].slice(1, -1))
    .filter((r) => r.startsWith('/'))
    .sort();

  console.log('\nUNIQUE PATHS:', [...new Set(routePatterns)].join('\n'));

  await browser.close();
}

searchBundle().catch(console.error);
