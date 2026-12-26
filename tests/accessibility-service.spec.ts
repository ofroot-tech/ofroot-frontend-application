import { expect, test, type Page } from '@playwright/test';

// Run against an isolated Next dev server, not production. Before starting the
// server, disable all Sentry telemetry (including hard-coded DSNs in test-only
// config) and use local/mock integration URLs. Do not submit forms.
const origin = 'http://127.0.0.1:3277';
const servicePath = '/services/website-accessibility-redesign';
const inquiryPath = '/book?focus=website-accessibility&source=website-accessibility';

test.use({ launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE } });

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => {
    const url = new URL(route.request().url());
    if (url.origin !== origin || url.pathname === '/api/sales-inquiry' || url.pathname.startsWith('/_vercel/')) return route.abort();
    return route.continue();
  });
});

async function checkSkipNavigation(page: Page) {
  const main = page.locator('main#main-content');
  const skip = page.getByRole('link', { name: 'Skip to main content', exact: true }).first();
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(main).toBeFocused();
  await expect(page).toHaveURL(/#main-content$/);
  await page.keyboard.press('Tab');
  await expect.poll(() => page.evaluate(() => Boolean(document.activeElement?.closest('main#main-content')))).toBe(true);
}

function contrast(a: string, b: string) {
  const l = (color: string) => color.match(/\d+(?:\.\d+)?/g)!.slice(0, 3).map(Number).map(x => x / 255)
    .map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
    .reduce((sum, x, i) => sum + x * [0.2126, 0.7152, 0.0722][i], 0);
  const [low, high] = [l(a), l(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

for (const viewport of [{ width: 1348, height: 926 }, { width: 390, height: 844 }]) {
  test(`sample report, project CTA and keyboard bypass at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(origin + servicePath);
    await page.getByRole('heading', { name: 'Make your website easier to use and easier to run.' }).waitFor();
    await checkSkipNavigation(page);
    const sampleLink = page.getByRole('link', { name: 'See a sample audit report' });
    await sampleLink.focus();
    await page.keyboard.press('Enter');
    const sample = page.locator('#sample-audit');
    await expect(sample).toBeFocused();
    await expect(page).toHaveURL(/#sample-audit$/);
    await expect(sample).toContainText('OfRoot-owned website');
    await expect(sample).toContainText('2.61:1');
    await expect(sample).toContainText('not a client audit');
    await expect(sample.getByRole('heading', { name: 'Required input boundaries were too faint.' })).toBeVisible();
    // Verify the existing application destination, including both attribution keys.
    const cta = page.getByRole('link', { name: 'Discuss your website', exact: true }).first();
    await expect(cta).toHaveAttribute('href', inquiryPath);
    await cta.click();
    await expect(page).toHaveURL(origin + inquiryPath);
    // Reload to begin keyboard traversal from the document's first focusable target.
    await page.reload();
    await checkSkipNavigation(page);
    for (const name of ['businessName', 'email']) {
      const input = page.locator(`input[name=${name}]`);
      await expect(input).toBeVisible();
      const readColors = () => input.evaluate(element => {
        const css = getComputedStyle(element);
        return { border: css.borderTopColor, fill: css.backgroundColor, panel: getComputedStyle(element.closest('form')!).backgroundColor };
      });
      const normal = await readColors();
      expect(contrast(normal.border, normal.panel)).toBeGreaterThanOrEqual(3);
      expect(contrast(normal.border, normal.fill)).toBeGreaterThanOrEqual(3);
      console.log(`${viewport.width}px ${name}: default border/panel ${contrast(normal.border, normal.panel).toFixed(2)}:1, border/fill ${contrast(normal.border, normal.fill).toFixed(2)}:1`);
      await input.focus();
      await expect(input).toBeFocused();
      const focus = await readColors();
      expect(contrast(focus.border, focus.panel)).toBeGreaterThanOrEqual(3);
      expect(contrast(focus.border, focus.fill)).toBeGreaterThanOrEqual(3);
      await input.blur();
    }
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}
