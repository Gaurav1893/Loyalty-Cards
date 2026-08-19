const { chromium } = require('@playwright/test');

async function inspectSignupSubmit() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto('https://stamps-dev-cloudrun.web.app/signup', {
    waitUntil: 'networkidle',
    timeout: 60_000,
  });

  await page.locator('input[name="fullName"]').fill('Inspect User');
  await page.locator('input[name="email"]').fill('inspect-test@example.com');

  const [response] = await Promise.all([
    page.waitForResponse((res) => res.url().includes('googleapis') || res.status() !== 304, {
      timeout: 15_000,
    }).catch(() => null),
    page.locator('button[type="submit"]').click(),
  ]);

  await page.waitForTimeout(5000);
  console.log('After submit URL:', page.url());
  console.log('BODY:', (await page.locator('body').innerText()).slice(0, 4000));

  const elements = await page.locator('input, button, h1, h2, p, img').evaluateAll((els) =>
    els.map((el) => ({
      tag: el.tagName,
      type: el.getAttribute('type'),
      name: el.getAttribute('name'),
      placeholder: el.getAttribute('placeholder'),
      text: (el.innerText || el.textContent || '').trim().slice(0, 100),
      alt: el.getAttribute('alt'),
      src: el.getAttribute('src'),
    }))
  );
  console.log('ELEMENTS:', JSON.stringify(elements, null, 2));

  await browser.close();
}

inspectSignupSubmit().catch((error) => {
  console.error(error);
  process.exit(1);
});
