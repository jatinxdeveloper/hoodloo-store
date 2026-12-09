import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('campaign loads with no broken imagery, page errors or horizontal overflow', async ({ page }, info) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('NOT MADETO FIT IN.');
  await expect(page.locator('.intro')).toBeHidden();
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => page.locator('.hero-title .line > span').first().evaluate(el => getComputedStyle(el).transform)).toBe('matrix(1, 0, 0, 1, 0, 0)');
  await page.screenshot({ path: `test-results/${info.project.name}-hero.png` });
  for (const id of ['manifesto', 'collection', 'early-access', 'community']) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(350);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  }
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator('img').evaluateAll(images => images.every(img => (img as HTMLImageElement).complete && (img as HTMLImageElement).naturalWidth > 0))).toBe(true);
  expect(errors).toEqual([]);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `test-results/${info.project.name}-full.png`, fullPage: true });
});

test('early-access links reach the form; invalid submissions receive accessible errors', async ({ page }) => {
  await page.goto('/');
  await page.locator('.hero-cta').click();
  await expect(page.locator('#early-access')).toBeInViewport();
  await page.getByRole('button', { name: 'JOIN THE INNER CIRCLE' }).click();
  await expect(page.getByText('Enter your first name.', { exact: true })).toBeVisible();
  await expect(page.locator('#firstName')).toBeFocused();
  await page.getByLabel('First name').fill('Aarav');
  await page.getByLabel('Email address').fill('invalid');
  await page.getByLabel('WhatsApp number').fill('123');
  await page.getByRole('button', { name: 'JOIN THE INNER CIRCLE' }).click();
  await expect(page.getByText('Enter a valid email address.', { exact: true })).toBeVisible();
  await expect(page.getByText('Enter a valid 10-digit Indian mobile number.')).toBeVisible();
  await expect(page.getByText('Please agree to receive updates to join.')).toBeVisible();
});

test('unconfigured waitlist never shows a false success', async ({ page }) => {
  await page.goto('/#early-access');
  await page.getByLabel('First name').fill('Aarav');
  await page.getByLabel('Email address').fill('aarav@example.com');
  await page.getByRole('checkbox').check();
  await page.waitForTimeout(1600);
  await page.getByRole('button', { name: 'JOIN THE INNER CIRCLE' }).click();
  await expect(page.locator('.form-message[role=alert]')).toContainText('Signups are not available yet');
  await expect(page.getByText('YOU’RE ON THE LIST.')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'JOIN THE INNER CIRCLE' })).toBeEnabled();
});

test('success and duplicate UI states handle server responses', async ({ page }) => {
  await page.route('**/api/waitlist', route => route.fulfill({ status: 409, json: { message: "You're already on the list. We'll keep you posted." } }));
  await page.goto('/#early-access');
  await page.getByLabel('First name').fill('Aarav');
  await page.getByLabel('Email address').fill('aarav@example.com');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'JOIN THE INNER CIRCLE' }).click();
  await expect(page.locator('.form-message[role=alert]')).toContainText('already on the list');
  await page.unroute('**/api/waitlist');
  await page.route('**/api/waitlist', route => route.fulfill({ status: 201, json: { message: "You're on the list." } }));
  await page.getByRole('button', { name: 'JOIN THE INNER CIRCLE' }).click();
  await expect(page.getByRole('status')).toContainText('YOU’RE ON THE LIST.');
});

test('reduced-motion page is accessible and legal links work', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.intro')).toBeHidden();
  await expect(page.getByText('GOOD THINGS TAKE TIME.')).toBeVisible();
  expect(await page.locator('.marquee-track').evaluate(el => getComputedStyle(el).animationName)).toBe('none');
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(results.violations.map(v => ({ id: v.id, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) }))).toEqual([]);
  await page.getByRole('navigation', { name: 'Footer navigation' }).getByRole('link', { name: 'Privacy Policy' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('PRIVACY POLICY');
  await page.getByRole('link', { name: 'Terms and Conditions' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('TERMS & CONDITIONS');
});

test('server rejects invalid, cross-origin and honeypot requests', async ({ request }) => {
  const valid = { firstName: 'Aarav', email: 'aarav@example.com', phone: '', consent: true, website: '', startedAt: Date.now() - 5000 };
  const invalid = await request.post('/api/waitlist', { data: { ...valid, email: 'bad' } });
  expect(invalid.status()).toBe(400);
  const crossOrigin = await request.post('/api/waitlist', { data: valid, headers: { Origin: 'https://untrusted.example' } });
  expect(crossOrigin.status()).toBe(403);
  const spam = await request.post('/api/waitlist', { data: { ...valid, website: 'spam' } });
  expect(spam.status()).toBe(400);
  const big = await request.post('/api/waitlist', { data: { ...valid, firstName: 'x'.repeat(5000) } });
  expect(big.status()).toBe(413);
});

test('collection scroll works and the next section remains reachable', async ({ page }, info) => {
  await page.goto('/');
  await expect(page.locator('.intro')).toBeHidden();
  const viewport = page.locator('.collection-viewport');
  await viewport.scrollIntoViewIfNeeded();
  if (info.project.name === 'desktop') {
    await page.mouse.move(700, 500);
    await page.mouse.wheel(0, 650);
    await expect.poll(() => page.locator('.collection-track').evaluate(el => new DOMMatrix(getComputedStyle(el).transform).m41)).toBeLessThan(-100);
  } else {
    await viewport.focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(() => viewport.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  }
  await page.locator('#early-access').scrollIntoViewIfNeeded();
  await expect(page.locator('#early-access')).toBeInViewport();
});

test('narrow phone, tablet and wide desktop retain all content within the viewport', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320, 768, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    for (const selector of ['.hero-title', '.manifesto h2', '.access-copy h2', '.community h2']) {
      const rect = await page.locator(selector).boundingBox();
      expect(rect!.x).toBeGreaterThanOrEqual(0);
      expect(rect!.x + rect!.width).toBeLessThanOrEqual(width + 1);
      expect(await page.locator(selector).evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
    }
  }
});
