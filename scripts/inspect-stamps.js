const { chromium } = require('@playwright/test');

async function inspectRoutes() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://stamps-dev-cloudrun.web.app/login', {
    waitUntil: 'networkidle',
    timeout: 60_000,
  });

  const scripts = await page.locator('script[src]').evaluateAll((els) => els.map((e) => e.src));
  console.log('SCRIPTS:', scripts);

  for (const src of scripts.filter((s) => s.includes('assets'))) {
    const resp = await page.request.get(src);
    const body = await resp.text();
    const paths = [...body.matchAll(/path:\s*["'](\/[^"']+)["']/g)].map((m) => m[1]);
    const paths2 = [
      ...body.matchAll(/["']\/(login|signup|verify|otp|onboard[a-zA-Z-]*|email[a-zA-Z-]*)["']/g),
    ].map((m) => `/${m[1]}`);

    const all = [...new Set([...paths, ...paths2])].sort();
    if (all.length) {
      console.log(`From ${src.split('/').pop()}:`, all.join(', '));
    }
  }

  await browser.close();
}

inspectRoutes().catch((error) => {
  console.error(error);
  process.exit(1);
});
