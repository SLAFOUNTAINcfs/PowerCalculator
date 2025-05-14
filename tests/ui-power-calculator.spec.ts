import { test, expect } from '@playwright/test';

// Update this URL if your app runs on a different port or path
const APP_URL = 'file:///C:/Users/StephenLaFountain/source/repos/SLAFOUNTAINcfs/PowerCalculator/index.html';

test.describe('Power Calculator UI', () => {
  test('Running Power Calculator fields and calculation', async ({ page }) => {
    await page.goto(APP_URL);
    // Select Running Power Calculator
    await page.selectOption('#calculatorSelect', 'run');
    // Fill in fields
    await page.fill('#weight', '180');
    await page.fill('#ftp', '8');
    await page.fill('#distance', '50.599');
    await page.fill('#elevation', '3497');
    await page.fill('#timeH', '12');
    await page.fill('#timeM', '52');
    await page.fill('#timeS', '20');
    // Click calculate
    await page.click('button:has-text("Calculate Run Power")');
    // Check output
    await expect(page.locator('#output')).toContainText('Speed');
    await expect(page.locator('#output')).toContainText('Run Power');
  });

  test('Switch to Cycling Power Calculator and check fields', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'cycling');
    await expect(page.locator('#cyclingSection')).toBeVisible();
    await expect(page.locator('#cycleWeight')).toBeVisible();
    await expect(page.locator('#bikeWeight')).toBeVisible();
  });

  test('Switch to Swimming Power Calculator and check fields', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'swim');
    await expect(page.locator('#swimSection')).toBeVisible();
    await expect(page.locator('#swimDistance')).toBeVisible();
    await expect(page.locator('#swimTimeM')).toBeVisible();
    await expect(page.locator('#swimTimeS')).toBeVisible();
  });

  test('Switch to Estimate Run FTP (Any Distance) and check fields', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'runftpest');
    await expect(page.locator('#runFtpEstSection')).toBeVisible();
    await expect(page.locator('#runFtpEstDistance')).toBeVisible();
    await expect(page.locator('#runFtpEstTimeH')).toBeVisible();
    await expect(page.locator('#runFtpEstTimeM')).toBeVisible();
    await expect(page.locator('#runFtpEstTimeS')).toBeVisible();
  });
});
