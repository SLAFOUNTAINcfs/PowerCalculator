import { test, expect } from '@playwright/test';

// Update this URL if your app runs on a different port or path
const APP_URL = 'file:///C:/Users/StephenLaFountain/source/repos/SLAFOUNTAINcfs/PowerCalculator/index.html';

test.describe('Power Calculator UI', () => {
  test('Running Power Calculator fields and calculation', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('[data-testid="calculator-select"]', 'run');
    await page.fill('[data-testid="weight-input"]', '180');
    await page.fill('[data-testid="ftp-input"]', '8');
    await page.fill('[data-testid="distance-input"]', '50.599');
    await page.fill('[data-testid="elevation-input"]', '3497');
    await page.fill('[data-testid="timeH-input"]', '12');
    await page.fill('[data-testid="timeM-input"]', '52');
    await page.fill('[data-testid="timeS-input"]', '20');
    await page.click('[data-testid="calculate-run-power-btn"]');
    const output = page.locator('[data-testid="run-output"]');
    await expect(output).toContainText('Speed');
    await expect(output).toContainText('Pace');
    await expect(output).toContainText('Run Power');
    await expect(output).toContainText('Total Watts Produced');
    await expect(output).toContainText('Hourly Power Output');
    await expect(output).toContainText('Bitcoin Mined');
    await expect(output).toContainText('Estimated Value of Mined Bitcoin');
    await expect(output).toContainText('Accolade');
    await expect(output).toContainText('Training Zones');
  });

  test('Running FTP Pace calculator works', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('[data-testid="calculator-select"]', 'run');
    await page.fill('[data-testid="ftpRunPaceM-input"]', '7');
    await page.fill('[data-testid="ftpRunPaceS-input"]', '30');
    await page.click('[data-testid="calculate-ftp-run-btn"]');
    await expect(page.locator('[data-testid="ftp-calc-output"]')).not.toBeEmpty();
  });

  test('Cycling Power Calculator calculates and displays all metrics', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('[data-testid="calculator-select"]', 'cycling');
    await page.fill('[data-testid="cycleWeight-input"]', '70');
    await page.fill('[data-testid="bikeWeight-input"]', '8');
    await page.fill('[data-testid="cycleDistance-input"]', '25');
    await page.fill('[data-testid="cycleSlope-input"]', '0');
    await page.fill('[data-testid="cycleWind-input"]', '0');
    await page.fill('[data-testid="cycleElevation-input"]', '0');
    await page.fill('[data-testid="cycleTime-input"]', '60');
    await page.click('[data-testid="calculate-cycling-power-btn"]');
    const cyclingOutput = page.locator('[data-testid="cycling-output"]');
    await expect(cyclingOutput).toContainText('Estimated Cycling Power:');
    await expect(cyclingOutput).toContainText('Average Speed:');
    await expect(cyclingOutput).toContainText('Cycling FTP Training Zones');
  });

  test('Cycling FTP (20-min) calculator works', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('[data-testid="calculator-select"]', 'cycling');
    await page.fill('[data-testid="ftpCycling20-input"]', '250');
    await page.click('[data-testid="calculate-ftp-cycling20-btn"]');
    await expect(page.locator('[data-testid="cycling-output"]')).toContainText('Cycling FTP (20-min):');
  });

  test('Swimming Power Calculator calculates and displays all metrics', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('[data-testid="calculator-select"]', 'swim');
    await page.fill('[data-testid="swimDistance-input"]', '1000');
    await page.fill('[data-testid="swimTimeM-input"]', '20');
    await page.fill('[data-testid="swimTimeS-input"]', '0');
    await page.click('[data-testid="calculate-swim-power-btn"]');
    const swimOutput = page.locator('[data-testid="swim-output"]');
    await expect(swimOutput).toContainText('Estimated Power (Swim):');
    await expect(swimOutput).toContainText('Accolade:');
  });

  test('Swimming FTP calculators work', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('[data-testid="calculator-select"]', 'swim');
    await page.fill('[data-testid="ftpSwim30-input"]', '1000');
    await page.click('[data-testid="calculate-ftp-swim30-btn"]');
    await expect(page.locator('[data-testid="swim-output"]')).not.toBeEmpty();
    await page.fill('[data-testid="ftpSwim60-input"]', '1900');
    await page.click('[data-testid="calculate-ftp-swim60-btn"]');
    await expect(page.locator('[data-testid="swim-output"]')).not.toBeEmpty();
  });

  test('Estimate Run FTP (Any Distance) calculator works', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('[data-testid="calculator-select"]', 'runftpest');
    await page.fill('[data-testid="runFtpEstDistance-input"]', '3.1');
    await page.fill('[data-testid="runFtpEstTimeH-input"]', '0');
    await page.fill('[data-testid="runFtpEstTimeM-input"]', '25');
    await page.fill('[data-testid="runFtpEstTimeS-input"]', '0');
    await page.click('[data-testid="estimate-run-ftp-btn"]');
    const runFtpEstOutput = page.locator('[data-testid="runFtpEst-output"]');
    await expect(runFtpEstOutput).toContainText('Estimated FTP (Any Distance):');
    await expect(runFtpEstOutput).toContainText('Accolade:');
  });

  test('VBT Power Calculator calculates and displays all metrics', async ({ page }) => {
    await page.goto(APP_URL);
    await page.selectOption('[data-testid="calculator-select"]', 'vbt');
    await page.fill('[data-testid="vbtLoad-input"]', '100');
    await page.fill('[data-testid="vbtDistance-input"]', '2');
    await page.fill('[data-testid="vbtTime-input"]', '1.2');
    await page.fill('[data-testid="contactTime-input"]', '0.25');
    await page.fill('[data-testid="strideDistance-input"]', '1.5');
    await page.click('[data-testid="calculate-vbt-btn"]');
    const vbtOutput = page.locator('[data-testid="vbt-output"]');
    await expect(vbtOutput).toContainText('Estimated VBT Power:');
    await expect(vbtOutput).toContainText('Inputs:');
  });
});
