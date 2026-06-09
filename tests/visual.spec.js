const { test, expect } = require('@playwright/test');

// Import the URLs from our new JSON file
const pagesToTest = require('../urls.json');

async function scrollPage(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 300;

      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;

        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });
}

test.describe('Visual Regression Tests for UN Women', () => {

  // Loop through each page and create a test for it
  for (const pageInfo of pagesToTest) {
    test(`Visual test for ${pageInfo.name}`, async ({ page }) => {
      // 1. Navigate to the specific URL
      await page.goto(pageInfo.url);

      // 2. Wait for the page to load (avoiding networkidle as it can timeout if the page has ongoing requests)
      await page.waitForLoadState('load');

      // trigger lazy loaded elements
      await scrollPage(page);

      // scroll back to top
      await page.evaluate(() => window.scrollTo(0, 0));

      // wait for images/components to render
      await page.waitForTimeout(1500);

      // 3. Take a screenshot. We use a dynamic name so each page gets its own image!
      // This will create files like: 'homepage-full.png', 'about-us-full.png', etc.
      const screenshotName = `${pageInfo.name.toLowerCase().replace(/\s+/g, '-')}-full.png`;

      await expect(page).toHaveScreenshot(screenshotName, {
        fullPage: true,
        mask: [page.locator('iframe[src*="youtube"]')]
      });
    });
  }

});
