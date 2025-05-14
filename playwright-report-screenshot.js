// playwright-report-screenshot.js
// This script uses Playwright to take a screenshot of the Playwright HTML report summary section.
// Usage: npx playwright test && node playwright-report-screenshot.js

const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const reportPath = path.resolve(__dirname, 'playwright-report', 'index.html');
  const screenshotPath = path.resolve(__dirname, 'playwright-report', 'summary.png');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + reportPath);
  // Wait for the summary section to load (adjust selector as needed)
  await page.waitForSelector('main');
  // Take a screenshot of the main report area
  const main = await page.$('main');
  if (main) {
    await main.screenshot({ path: screenshotPath });
    console.log('Playwright report summary screenshot saved to', screenshotPath);
  } else {
    // fallback: full page screenshot
    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log('Playwright report full page screenshot saved to', screenshotPath);
  }
  await browser.close();
})();
