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
    const output = page.locator('#output');
    await expect(output).toContainText('Speed');
    await expect(output).toContainText('Pace');
    await expect(output).toContainText('Run Power');
    await expect(output).toContainText('Total Watts Produced');
    await expect(output).toContainText('Hourly Power Output');
    await expect(output).toContainText('Bitcoin Mined');
    await expect(output).toContainText('Estimated Value of Mined Bitcoin');
    await expect(output).toContainText('Accolade');
    await expect(output).toContainText('Training Zones');
    // Add new output checks if new fields were added
    // Example: await expect(output).toContainText('New Output Field');
  });

  test('Running FTP Pace calculator works', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'run');
    await page.fill('#ftpRunPaceM', '7');
    await page.fill('#ftpRunPaceS', '30');
    await page.click('button:has-text("Calculate Running FTP Pace")');
    await expect(page.locator('#ftpCalcOutput')).not.toBeEmpty();
    // Add new checks for updated output if needed
  });

  test('Cycling Power Calculator calculates and displays all metrics', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'cycling');
    await page.fill('#cycleWeight', '70');
    await page.fill('#bikeWeight', '8');
    await page.fill('#cycleDistance', '25');
    await page.fill('#cycleSlope', '0');
    await page.fill('#cycleWind', '0');
    await page.fill('#cycleElevation', '0');
    await page.fill('#cycleTime', '60');
    await page.click('button:has-text("Calculate Cycling Power")');
    const cyclingOutput = page.locator('#cyclingOutput');
    await expect(cyclingOutput).toContainText('Estimated Cycling Power:');
    await expect(cyclingOutput).toContainText('Average Speed:');
    await expect(cyclingOutput).toContainText('Cycling FTP Training Zones');
    // Add new checks for updated cycling output fields if needed
  });

  test('Cycling FTP (20-min) calculator works', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'cycling');
    await page.fill('#ftpCycling20', '250');
    await page.click('button:has-text("Calculate Cycling FTP (20-min)")');
    await expect(page.locator('#cyclingOutput')).toContainText('Cycling FTP (20-min):');
    // Add new checks for updated FTP output if needed
  });

  test('Swimming Power Calculator calculates and displays all metrics', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'swim');
    await page.fill('#swimDistance', '1000');
    await page.fill('#swimTimeM', '20');
    await page.fill('#swimTimeS', '0');
    await page.click('button:has-text("Calculate Swimming Power")');
    const swimOutput = page.locator('#swimOutput');
    await expect(swimOutput).toContainText('Estimated Power (Swim):');
    await expect(swimOutput).toContainText('Accolade:');
    // Add new checks for updated swim output fields if needed
  });

  test('Swimming FTP calculators work', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'swim');
    await page.fill('#ftpSwim30', '1000');
    await page.click('button:has-text("Calculate 30-min Swim FTP")');
    await expect(page.locator('#swimOutput')).not.toBeEmpty();
    await page.fill('#ftpSwim60', '1900');
    await page.click('button:has-text("Calculate 60-min Swim FTP")');
    await expect(page.locator('#swimOutput')).not.toBeEmpty();
    // Add new checks for updated swim FTP output if needed
  });

  test('Estimate Run FTP (Any Distance) calculator works', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'runftpest');
    await page.fill('#runFtpEstDistance', '3.1');
    await page.fill('#runFtpEstTimeH', '0');
    await page.fill('#runFtpEstTimeM', '25');
    await page.fill('#runFtpEstTimeS', '0');
    await page.click('button:has-text("Estimate FTP")');
    const runFtpEstOutput = page.locator('#runFtpEstOutput');
    await expect(runFtpEstOutput).toContainText('Estimated FTP (Any Distance):');
    await expect(runFtpEstOutput).toContainText('Accolade:');
  });

  test('VBT Power Calculator calculates and displays all metrics', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('#calculatorSelect', 'vbt');
    await page.fill('#vbtLoad', '100');
    await page.fill('#vbtDistance', '2');
    await page.fill('#vbtTime', '1.2');
    await page.fill('#contactTime', '0.25');
    await page.fill('#strideDistance', '1.5');
    await page.click('button:has-text("Calculate VBT Power")');
    const vbtOutput = page.locator('#vbtOutput');
    await expect(vbtOutput).toContainText('Estimated VBT Power:');
    await expect(vbtOutput).toContainText('Inputs:');
  });
});
