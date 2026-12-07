import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { services } from '../../src/config/site';

const PAGES = [
  { path: '/', h1: 'Deep cleaning and pest control, booked on WhatsApp' },
  { path: '/services', h1: 'Deep cleaning, room by room' },
  { path: '/business', h1: 'Cleaning for offices, shops and kitchens' },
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
      await expect(page).toHaveTitle(/S.G Shine & Shield/);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S{10,}/);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(h1);
      expect(errors).toEqual([]);
    });

    test('has a canonical link and a share preview', async ({ page }) => {
      await page.goto(path);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(new URL(canonical ?? '').pathname.replace(/\/$/, '')).toBe(path.replace(/\/$/, ''));
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /S.G Shine & Shield/);
      const image = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(new URL(image ?? '').pathname).toBe('/og.png');
      expect((await page.request.get('/og.png')).status()).toBe(200);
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

test('the hero shows the headline and both actions over its photo, with the booking form on the first screen', async ({ page, isMobile }) => {
  await page.setViewportSize(isMobile ? { width: 375, height: 812 } : { width: 1280, height: 800 });
  await page.goto('/');
  const hero = page.locator('.hero');
  await expect(hero.getByRole('heading', { level: 1 })).toBeInViewport();
  await expect(hero.locator('[data-slot="hero"] img')).toBeVisible();
  if (!isMobile) {
    await expect(hero.getByRole('link', { name: 'Get a quote' })).toBeInViewport();
    await expect(hero.getByRole('link', { name: /^Call / })).toBeInViewport();
    await expect(page.locator('#quick-form').getByRole('button', { name: 'Send on WhatsApp' })).toBeInViewport();
  }
  // two actions, nothing else
  await expect(hero.getByRole('link')).toHaveCount(2);
});

test.describe('home booking form', () => {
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

  test('an empty send focuses the first missing field and opens nothing', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('#quick-form');
    await form.getByRole('button', { name: 'Send on WhatsApp' }).click();
    await expect(form.getByLabel('Name')).toBeFocused();
    await expect(form.getByLabel('Name')).toHaveAttribute('aria-invalid', 'true');
    expect(await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened)).toEqual([]);
  });

  test('a complete booking opens WhatsApp with the message filled in', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('#quick-form');
    await form.getByLabel('Name').fill('Asha');
    await form.getByLabel('Phone').fill('98765 43210');
    await form.getByLabel('Service').selectOption('Kitchen deep clean');
    await form.getByLabel('Area').selectOption('Noida');
    await form.getByRole('button', { name: 'Send on WhatsApp' }).click();
    const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
    expect(opened).toHaveLength(1);
    const url = new URL(opened[0]);
    const text = url.searchParams.get('text') ?? '';
    expect(text).toContain('Hello S.G Shine & Shield');
    expect(text).toContain('Name: Asha');
    expect(text).toContain('Service: Kitchen deep clean');
    expect(text).toContain('Area: Noida');
  });
});

test('"Get a quote" leads to the quote builder', async ({ page }) => {
  await page.goto('/');
  await page.locator('.hero').getByRole('link', { name: 'Get a quote' }).click();
  await expect(page).toHaveURL(/#quote$/);
  await expect(page.locator('#quote').getByRole('heading', { level: 2 })).toBeInViewport();
});

test('the nav reaches every page', async ({ page, isMobile }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  // On a phone the top bar keeps the wordmark and Book a clean; the page links are in the footer.
  const links = isMobile ? page.locator('footer') : nav;
  await links.getByRole('link', { name: 'Services' }).click();
  await expect(page).toHaveURL(/\/services$/);
  // "Book a clean" is the one way to the contact page from the top bar; there is no separate Contact link.
  await expect(nav.getByRole('link', { name: 'Contact', exact: true })).toHaveCount(0);
  await nav.getByRole('link', { name: 'Book a clean' }).click();
  await expect(page).toHaveURL(/\/contact#book$/);
  await expect(nav.getByRole('link', { name: 'Book a clean' })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: /S\.G Shine & Shield/ }).click();
  await expect(page).toHaveURL(/\/$/);
});

test('the top bar links Services, For businesses and the phone, and folds into a menu on phones', async ({ page, isMobile }) => {
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  const menu = nav.getByRole('button', { name: 'Menu' });
  if (isMobile) {
    await expect(nav.getByRole('link', { name: 'For businesses' })).toBeHidden();
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await menu.click();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await expect(nav.getByRole('link', { name: '+91 95602 57792' })).toHaveAttribute('href', 'tel:+919560257792');
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeFocused();
    await menu.click();
  } else {
    await expect(menu).toBeHidden();
    await expect(nav.getByRole('link', { name: /Call \+91 95602 57792/ })).toHaveAttribute('href', 'tel:+919560257792');
  }
  await expect(nav.getByRole('link', { name: 'Pest control' })).toHaveCount(0);
  await nav.getByRole('link', { name: 'For businesses' }).click();
  await expect(page).toHaveURL(/\/business$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Cleaning for offices, shops and kitchens');
  await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'For businesses', includeHidden: true })).toHaveAttribute('aria-current', 'page');
});

test.describe('for businesses page', () => {
  test('shows both business services with their checklists and quote links', async ({ page }) => {
    await page.goto('/business');
    for (const id of ['office', 'restaurant']) {
      const row = page.locator(`article#${id}`);
      await expect(row.getByRole('link', { name: 'Get a quote on WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/919560257792\?text=/);
      await row.getByText('What’s included').click();
      await expect(row.getByRole('list', { name: /includes/ })).toBeVisible();
    }
  });

  test('"Get a business quote" leads to the form', async ({ page }) => {
    await page.goto('/business');
    await page.getByRole('link', { name: 'Get a business quote' }).click();
    await expect(page).toHaveURL(/#business-quote$/);
    await expect(page.getByLabel('Business name')).toBeInViewport();
  });

  test('an empty submit focuses the first missing field and opens nothing', async ({ page }) => {
    await page.goto('/business');
    const form = page.locator('#business-form');
    await form.getByRole('button', { name: 'Send on WhatsApp' }).click();
    await expect(page.getByLabel('Business name')).toBeFocused();
    await expect(page.getByLabel('Business name')).toHaveAttribute('aria-invalid', 'true');
    await expect(form).not.toHaveAttribute('data-last-url');
  });

  test('a complete request opens WhatsApp with the business details', async ({ page }) => {
    await page.goto('/business');
    await page.evaluate(() => { window.open = () => null; });
    const form = page.locator('#business-form');
    await form.getByLabel('Business name').fill('Brightline Studio');
    await form.getByLabel('Your name').fill('Ravi Mehta');
    await form.getByLabel('Phone', { exact: true }).fill('98765 43210');
    await form.getByLabel('Area').selectOption('Indirapuram');
    await form.getByLabel('Kind of space').selectOption('Office');
    await form.getByLabel('How often').selectOption('Monthly');
    await form.getByLabel(/Size in sq ft/).fill('1800');
    await page.locator('#business-form').getByRole('button', { name: 'Send on WhatsApp' }).click();
    const url = await page.locator('#business-form').getAttribute('data-last-url');
    const text = new URL(url ?? '').searchParams.get('text') ?? '';
    expect(text).toContain('Business: Brightline Studio');
    expect(text).toContain('Space: Office');
    expect(text).toContain('Size: about 1800 sq ft');
    expect(text).toContain('How often: Monthly');
  });
});

test('a group link on the services page filters, even when already on the page', async ({ page }) => {
  await page.goto('/services#rooms');
  await expect(page.locator('section.group#business')).toBeHidden();
  await page.evaluate(() => { location.hash = 'business'; });
  await expect(page.locator('section.group#business')).toBeVisible();
  await expect(page.locator('section.group#rooms')).toBeHidden();
  await expect(page.getByRole('navigation', { name: 'Service groups' }).getByRole('link', { name: 'For businesses' })).toHaveAttribute('aria-current', 'true');
});

test('the top bar gains its shadow once the page scrolls', async ({ page }) => {
  await page.goto('/services');
  const bar = page.locator('[data-topbar]');
  await expect(bar).not.toHaveAttribute('data-scrolled');
  await page.evaluate(() => window.scrollTo(0, 600));
  await expect(bar).toHaveAttribute('data-scrolled', '');
});

test.describe('floating call and WhatsApp buttons', () => {
  const quick = (page: Page) => page.getByRole('group', { name: 'Quick contact' });

  test('show on the services page with working links', async ({ page }) => {
    await page.goto('/services');
    await expect(quick(page).getByRole('link', { name: 'Chat on WhatsApp' })).toBeVisible();
    await expect(quick(page).getByRole('link', { name: 'Chat on WhatsApp' })).toHaveAttribute('href', /^https:\/\/wa\.me\/\d{11,15}$/);
    await expect(quick(page).getByRole('link', { name: /^Call / })).toHaveAttribute('href', /^tel:\+\d{11,15}$/);
  });

  test('stay out of the way of the hero, then appear', async ({ page }) => {
    await page.goto('/');
    await expect(quick(page).getByRole('link', { name: 'Chat on WhatsApp' })).toBeHidden();
    await page.locator('#where-title').scrollIntoViewIfNeeded();
    await expect(quick(page).getByRole('link', { name: 'Chat on WhatsApp' })).toBeVisible();
  });

  test("never cover the booking form's send button", async ({ page }) => {
    await page.goto('/contact');
    await page.getByRole('button', { name: 'Send on WhatsApp' }).scrollIntoViewIfNeeded();
    await expect(quick(page).getByRole('link', { name: 'Chat on WhatsApp' })).toBeHidden();
  });
});

test.describe('quote builder', () => {
  const sendText = async (page: Page) => {
    const href = await page.locator('#quote').getByRole('link', { name: 'Send on WhatsApp' }).getAttribute('href');
    const url = new URL(href ?? '');
    expect(url.origin + url.pathname).toMatch(/^https:\/\/wa\.me\/\d{11,15}$/);
    expect(url.searchParams.size).toBe(1); // any "&" stays inside the text
    return url.searchParams.get('text') ?? '';
  };

  test('with nothing ticked, Send asks for a deep clean in general', async ({ page }) => {
    await page.goto('/');
    expect(await sendText(page)).toBe('Hello S.G Shine & Shield, I’d like a quote for a deep clean.');
  });

  test('ticking services and an area writes the message', async ({ page }) => {
    await page.goto('/');
    const hero = page.locator('#quote');
    await hero.getByRole('checkbox', { name: 'Kitchen deep clean' }).check();
    await hero.getByRole('checkbox', { name: 'Sofa & upholstery' }).check();
    await hero.getByLabel(/Area/).selectOption('Noida');
    const bubble = hero.locator('[data-bubble]');
    await expect(bubble).toContainText('Kitchen deep clean, Sofa & upholstery');
    await expect(bubble).toContainText('Area: Noida');
    const text = await sendText(page);
    expect(text).toContain('Kitchen deep clean, Sofa & upholstery.');
    expect(text).toContain('Area: Noida');
    await hero.getByRole('checkbox', { name: 'Kitchen deep clean' }).uncheck();
    expect(await sendText(page)).not.toContain('Kitchen');
  });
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
    await page.getByLabel('Service', { exact: true }).selectOption('Sofa & upholstery');
    await page.getByLabel('Notes (optional)').fill('3 seater & 2 rugs');
    await page.getByRole('button', { name: 'Send on WhatsApp' }).click();

    const opened = await page.evaluate(() => (window as unknown as { __opened: string[] }).__opened);
    expect(opened).toHaveLength(1);
    const url = new URL(opened[0]);
    expect(url.origin + url.pathname).toMatch(/^https:\/\/wa\.me\/\d{11,15}$/);
    const text = url.searchParams.get('text') ?? '';
    expect(text).toContain('Name: Asha Verma');
    expect(text).toContain('Area: Indirapuram');
    expect(text).toContain('Service: Sofa & upholstery');
    expect(text).toContain('Notes: 3 seater & 2 rugs');
    expect(url.searchParams.size).toBe(1); // the "&" in the notes stayed inside the text
  });

  test('"Book this" preselects the service', async ({ page }) => {
    await page.goto('/contact?service=office#book');
    await expect(page.getByLabel('Service', { exact: true })).toHaveValue('Office & commercial');
    await page.goto('/contact?service=water-tank#book');
    await expect(page.getByLabel('Service', { exact: true })).toHaveValue('Water tank cleaning');
  });

  test('offers every service, grouped for homes and businesses', async ({ page }) => {
    await page.goto('/contact');
    const options = await page.locator('#bf-service option[data-id]').evaluateAll((os) => os.map((o) => o.getAttribute('data-id')));
    expect(options.sort()).toEqual(services.map((s) => s.id).sort());
    await expect(page.locator('#bf-service optgroup')).toHaveCount(2);
  });
});

test.describe('services page', () => {
  test('has a section for every service, each with a WhatsApp quote link', async ({ page }) => {
    await page.goto('/services');
    for (const s of services) {
      // Named by its own heading, or by its group's heading when it is alone in the group
      const section = page.getByRole('article', { name: s.name, exact: true });
      await expect(section).toHaveCount(1);
      const quote = await section.getByRole('link', { name: 'Get a quote on WhatsApp' }).getAttribute('href');
      expect(new URL(quote ?? '').searchParams.get('text')).toContain(s.name);
      await expect(section.getByRole('link')).toHaveCount(1);
    }
  });

  test('a group with one service names it once', async ({ page }) => {
    await page.goto('/services');
    const group = page.locator('section.group#pest');
    await expect(group.getByRole('heading', { name: 'Pest control' })).toHaveCount(1);
    await expect(group.getByText('Cockroaches, ants, mosquitoes, bed bugs and rodents')).toHaveCount(1);
  });

  test('"What’s included" opens to the checklist', async ({ page }) => {
    await page.goto('/services');
    const card = page.locator('article#water-tank');
    const list = card.getByRole('list', { name: /includes/ });
    await expect(list).toBeHidden();
    await card.getByText('What’s included').click();
    await expect(list).toBeVisible();
    await expect(list.getByRole('listitem').first()).toBeVisible();
  });

  test('a service link opens that card, and the filter shows one group', async ({ page }) => {
    await page.goto('/services#water-tank');
    await expect(page.locator('article#water-tank').getByRole('list', { name: /includes/ })).toBeVisible();
    const filter = page.getByRole('navigation', { name: 'Service groups' });
    await filter.getByRole('link', { name: 'For businesses' }).click();
    await expect(page.locator('section.group#business')).toBeVisible();
    await expect(page.locator('section.group#rooms')).toBeHidden();
    await expect(filter.getByRole('link', { name: 'For businesses' })).toHaveAttribute('aria-current', 'true');
    await filter.getByRole('link', { name: 'All' }).click();
    await expect(page.locator('section.group#rooms')).toBeVisible();
  });
});

test('the home page links every service and hides the video section until a video is set', async ({ page }) => {
  await page.goto('/');
  const links = await page.locator('main .menu__links a[href^="/services#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
  expect([...new Set(links)].sort()).toEqual(services.map((s) => `/services#${s.id}`).sort());
  await expect(page.locator('.menu__group').filter({ hasText: 'Pest control' }).getByRole('link', { name: 'Cockroaches' })).toBeVisible();
  await expect(page.locator('[data-video-slot="home-video"]')).toHaveCount(0);
  await expect(page.getByText('Video coming soon')).toHaveCount(0);
});

test.describe('home page sections', () => {
  test('"How a booking works" shows four numbered steps in order', async ({ page }) => {
    await page.goto('/');
    const steps = page.getByRole('region', { name: 'How a booking works' }).getByRole('listitem');
    await expect(steps).toHaveCount(4);
    await expect(steps.first().getByRole('heading', { level: 3 })).toHaveText('Tell us what needs cleaning');
    await expect(steps.last().getByRole('heading', { level: 3 })).toHaveText('Missed a spot? We come back');
  });

  test('every question opens to its answer, and the answers are marked up for search', async ({ page }) => {
    await page.goto('/');
    const faq = page.getByRole('region', { name: 'Questions, answered' });
    const items = faq.locator('details');
    await expect(items).toHaveCount(8);
    const first = items.first();
    await expect(first.locator('.faq__answer')).toBeHidden();
    await first.locator('summary').click();
    await expect(first.locator('.faq__answer')).toBeVisible();
    await expect(first.locator('.faq__answer')).toContainText('Noida');
    const schema = JSON.parse((await faq.locator('script[type="application/ld+json"]').textContent()) ?? '{}');
    expect(schema['@type']).toBe('FAQPage');
    expect(schema.mainEntity).toHaveLength(8);
  });

  test('shows no reviews section until there are real reviews', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'What customers say' })).toHaveCount(0);
  });
});

test('robots.txt points to the sitemap, and the sitemap lists every page', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  const sitemapUrl = /Sitemap: (\S+)/.exec(await robots.text())?.[1] ?? '';
  expect(new URL(sitemapUrl).pathname).toBe('/sitemap-index.xml');
  expect((await request.get('/sitemap-index.xml')).status()).toBe(200);
  const urls = await (await request.get('/sitemap-0.xml')).text();
  for (const { path } of PAGES) expect(urls).toContain(`${path === '/' ? '/' : path.replace(/\/?$/, '/')}</loc>`);
});

test('the home page tells search engines about the business', async ({ page }) => {
  await page.goto('/');
  const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
  const business = blocks.map((b) => JSON.parse(b)).find((b) => b['@type'] === 'LocalBusiness');
  expect(business.name).toBe('S.G Shine & Shield');
  expect(business.telephone).toBe('+919560257792');
  expect(business.areaServed.map((a: { name: string }) => a.name)).toEqual(['Noida', 'Greater Noida', 'Indirapuram']);
});

test('photos are served by the site itself, never from another server', async ({ page }) => {
  await page.goto('/services');
  const sources = await page.locator('[data-slot] img').evaluateAll((imgs) => imgs.map((i) => (i as HTMLImageElement).currentSrc || (i as HTMLImageElement).src));
  expect(sources.length).toBeGreaterThan(5);
  for (const src of sources) expect(new URL(src).hostname).toBe('localhost');
});
