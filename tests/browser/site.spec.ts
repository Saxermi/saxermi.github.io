import { test, expect } from '@playwright/test';

test('navigation, responsive layout and profile links', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const path of [
    '/',
    '/projects/',
    '/notes/',
    '/about/',
    '/cv/',
    '/writing/',
    '/politics/',
  ]) {
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'ORCID' })).toHaveAttribute(
    'href',
    'https://orcid.org/0009-0005-7907-8170',
  );
  await expect(
    page.getByRole('link', { name: 'Google Scholar' }),
  ).toHaveAttribute('href', /uYN1tVUAAAAJ/);
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Projects', exact: true })
    .click();
  await expect(page).toHaveURL(/\/projects\/$/);
  await page.locator('.project-row').first().click();
  await expect(page.locator('.prose')).toBeVisible();
  expect(errors).toEqual([]);
});

test('resource search, combined filters and empty state', async ({ page }) => {
  await page.goto('/notes/');
  const rows = page.locator('[data-resource]:visible');
  await expect(rows).toHaveCount(47);
  await page.getByLabel('Search resources').fill('statquest');
  await expect(rows).toHaveCount(6);
  await page.getByLabel('Subject', { exact: true }).selectOption('Statistics');
  await expect(rows).toHaveCount(1);
  await page.getByLabel('Format', { exact: true }).selectOption('Playlist');
  await expect(rows).toHaveCount(0);
  await expect(
    page.getByText('No resources match your search.', { exact: false }),
  ).toBeVisible();
  await page.getByLabel('Search resources').fill('');
  await page.getByLabel('Subject', { exact: true }).selectOption('');
  await page.getByLabel('Format', { exact: true }).selectOption('');
  await expect(rows).toHaveCount(47);
  await expect(page.getByRole('status')).toHaveText('47 of 47 resources');
});

test('theme follows system then persists an explicit choice', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  expect(
    await page
      .locator('body')
      .evaluate((e) => getComputedStyle(e).backgroundColor),
  ).toBe('rgb(24, 26, 26)');
  await page.getByRole('button', { name: 'Switch colour theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(
    await page
      .locator('html')
      .evaluate((e) => getComputedStyle(e).scrollBehavior),
  ).toBe('auto');
});

test('legacy routes redirect to migrated content', async ({ page }) => {
  for (const [from, to] of [
    ['/summaries/', '/notes/'],
    ['/blog/post1/', '/writing/das-bildungssystem-neu-denken/'],
    ['/project/project3/', '/projects/cms-vertex-reconstruction/'],
  ]) {
    await page.goto(from);
    await expect(page).toHaveURL(new RegExp(to + '$'));
  }
});

test('library remains readable without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(baseURL + '/notes/');
  await expect(page.locator('[data-resource]')).toHaveCount(47);
  await expect(page.locator('noscript p')).toBeVisible();
  await context.close();
});

test('core pages meet automated WCAG 2.2 AA checks', async ({ page }) => {
  const { default: AxeBuilder } = await import('@axe-core/playwright');
  for (const path of [
    '/',
    '/notes/',
    '/cv/',
    '/politics/',
    '/writing/das-bildungssystem-neu-denken/',
  ]) {
    await page.goto(path);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations, path).toEqual([]);
  }
});

test('atlas is optional, keyboard operable and independent of colour mode', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/');
  const atlas = page.getByRole('button', { name: 'Research atlas' });
  const trail = page.getByRole('group', { name: 'Project trail' });
  await expect(atlas).toHaveAttribute('aria-pressed', 'false');
  await expect(trail).toBeHidden();
  await atlas.press('Enter');
  await expect(atlas).toHaveAttribute('aria-pressed', 'true');
  await expect(trail.getByRole('link')).toHaveCount(3);
  await trail.getByRole('link', { name: /Primary Vertex/ }).press('Enter');
  await expect(page).toHaveURL(/projects\/cms-vertex-reconstruction\/$/);
  await expect(atlas).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Switch colour theme' }).click();
  await page
    .getByRole('navigation')
    .getByText('Projects', { exact: true })
    .click();
  const list = page.locator('.project-row');
  const stops = trail.getByRole('link');
  await expect(stops).toHaveCount(await list.count());
  for (let i = 0; i < (await list.count()); i++) {
    expect(await stops.nth(i).getAttribute('href')).toEqual(
      await list.nth(i).getAttribute('href'),
    );
  }
  await stops.first().click();
  await expect(page.locator('.prose')).toBeVisible();
  await page.reload();
  await expect(atlas).toHaveAttribute('aria-pressed', 'true');
  await atlas.press('Space');
  await page.getByRole('link', { name: 'Michael Saxer — home' }).click();
  await expect(trail).toBeHidden();
  await expect(atlas).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('atlas works on the current page when storage is blocked', async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('disabled');
      },
    }),
  );
  await page.goto('/');
  const atlas = page.getByRole('button', { name: 'Research atlas' });
  await atlas.click();
  await expect(page.locator('.route')).toBeVisible();
  await atlas.click();
  await expect(page.locator('.parametric')).toBeVisible();
});

test('atlas navigation is accessible and fits the viewport', async ({
  page,
}) => {
  const { default: AxeBuilder } = await import('@axe-core/playwright');
  await page.goto('/');
  await page.getByRole('button', { name: 'Research atlas' }).click();
  for (const path of [
    '/',
    '/projects/',
    '/projects/studytracker/',
    '/about/',
    '/notes/',
  ]) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-atlas', 'on');
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    ).toBe(true);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations, path).toEqual([]);
  }
});

test('colour choice is restored when a previous page returns from cache', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  // The browser restores this DOM from an earlier page, while preferences may
  // have changed on a later page. Simulate that persisted pageshow event.
  await page.evaluate(() => {
    document.documentElement.dataset.theme = 'light';
    localStorage.setItem('theme', 'dark');
    dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.evaluate(() => {
    localStorage.removeItem('theme');
    dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  });
  await expect(page.locator('html')).not.toHaveAttribute('data-theme');
});
