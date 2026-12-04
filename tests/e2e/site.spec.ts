import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const PAGES = [
  { path: '/', h1: 'Deep cleaning for homes and offices.' },
  { path: '/services', h1: 'Four kinds of deep clean.' },
  { path: '/contact', h1: 'Book a clean' },
];

/** Collects console errors, ignoring third-party resources (fonts, stand-in photos) that may be offline in CI. */
function watchConsole(page: Page) {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !/Failed to load resource/i.test(msg.text())) errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

for (const { path, h1 } of PAGES) {
  test.describe(`page ${path}`, () => {
    test('loads with a title, lang, description and its heading', async ({ page }) => {
      const errors = watchConsole(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page).toHaveTitle(/SG Cleaning/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S{10,}/);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
      expect(errors).toEqual([]);
    });

    test('has no serious accessibility violations', async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page }).analyze();
      const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    });

    test('never scrolls sideways', async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test('has well-formed phone and WhatsApp links', async ({ page }) => {
      await page.goto(path);
      for (const href of await page.locator('a[href^="tel:"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
        expect(href).toMatch(/^tel:\+\d{11,15}$/);
      }
      const wa = await page.locator('a[href^="https://wa.me/"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
      expect(wa.length).toBeGreaterThan(0);
      for (const href of wa) expect(href).toMatch(/^https:\/\/wa\.me\/\d{11,15}(\?text=[^\s]+)?$/);
    });
  });
}

test('the hero shows its headline and booking action without scrolling', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('.ledge');
  await expect(hero.getByRole('heading', { level: 1 })).toBeInViewport();
  await expect(hero.getByRole('link', { name: 'Book a clean' })).toBeInViewport();
});

test('the nav reaches every page', async ({ page, isMobile }) => {
  await page.goto('/');
  if (!isMobile) {
    await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/services$/);
  } else {
    await page.locator('footer').getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/services$/);
  }
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Contact' }).click();
  await expect(page).toHaveURL(/\/contact$/);
  await page.getByRole('link', { name: 'SG Cleaning, home' }).first().click();
  await expect(page).toHaveURL(/\/$/);
});

test('the services switcher shows homes first and switches to businesses', async ({ page }) => {
  await page.goto('/');
  const homes = page.getByRole('tab', { name: 'For homes' });
  const business = page.getByRole('tab', { name: 'For businesses' });
  await expect(homes).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#panel-business')).toBeHidden();
  await business.click();
  await expect(business).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#panel-business')).toBeVisible();
  await expect(page.locator('#panel-homes')).toBeHidden();
  await business.press('ArrowLeft');
  await expect(homes).toBeFocused();
  await expect(homes).toHaveAttribute('aria-selected', 'true');
});

test.describe('booking form', () => {
  test.beforeEach(async ({ page }) => {
    // Capture the WhatsApp URL instead of opening it.
    await page.addInitScript(() => {
      (window as unknown as { __opened: string[] }).__opened = [];
      window.open = ((url?: string | URL) => {
        (window as unknown as { __opened: string[] }).__opened.push(String(url));
        return null;
      }) as typeof window.open;
    });
  });

  test('an empty submit focuses the first missing field and opens nothing', async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send on WhatsApp' }).click();
    await expect(page.getByLabel('Name')).toBeFocused();
    await expect(page.getByLabel('Name')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#bf-name-help')).not.toBeEmpty();
    expect(await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened)).toEqual([]);
  });

  test('a bad phone number is caught after the name is filled', async ({ page }) => {
    await page.goto('/contact');
    await page.getByLabel('Name').fill('Asha');
    await page.getByLabel('Phone').fill('12345');
    await page.getByRole('button', { name: 'Send on WhatsApp' }).click();
    await expect(page.getByLabel('Phone')).toBeFocused();
    await expect(page.locator('#bf-phone-help')).toContainText('incomplete');
  });

  test('a complete booking opens WhatsApp with the message filled in', async ({ page }) => {
    await page.goto('/contact');
    await page.getByLabel('Name').fill('Asha Verma');
    await page.getByLabel('Phone').fill('98765 43210');
    await page.getByLabel('Area').selectOption('Indirapuram');
    await page.getByLabel('Service').selectOption('Sofa, carpet & mattress');
    await page.getByLabel('Notes (optional)').fill('3 seater & 2 rugs');
    await page.getByRole('button', { name: 'Send on WhatsApp' }).click();

    const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
    expect(opened).toHaveLength(1);
    const url = new URL(opened[0]);
    expect(url.origin + url.pathname).toMatch(/^https:\/\/wa\.me\/\d{11,15}$/);
    const text = url.searchParams.get('text') ?? '';
    expect(text).toContain('Name: Asha Verma');
    expect(text).toContain('Area: Indirapuram');
    expect(text).toContain('Service: Sofa, carpet & mattress');
    expect(text).toContain('Notes: 3 seater & 2 rugs');
    expect(url.searchParams.size).toBe(1); // the "&" in the notes stayed inside the text
  });

  test('"Book this" preselects the service', async ({ page }) => {
    await page.goto('/contact?service=office#book');
    await expect(page.getByLabel('Service')).toHaveValue('Office & commercial');
  });
});
