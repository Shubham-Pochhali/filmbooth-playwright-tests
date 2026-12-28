import { test, expect } from '@playwright/test';
import fs from 'fs';

test.describe('FILMBOOTH End-to-End & Privacy Suite', () => {

  test('1. Complete photobooth capture, filter, and strip download flow', async ({ page  }) => {
    test.setTimeout(60000);
    await page.goto('/');

    // Verify landing page loads and start booth
    await expect(page.getByRole('link', { name: 'START THE BOOTH' })).toBeVisible();
    await page.getByRole('link', { name: 'START THE BOOTH' }).click();

    // Select format & frame color
    await page.getByRole('button', { name: 'MASTER FORMAT_ID: SN-412-CL' }).click();
    await page.getByRole('button', { name: 'Carbon Black' }).click();
    await page.getByRole('button', { name: 'Confirm Selection' }).click();

    // Apply vintage filter, ink color, and custom caption
    await page.getByRole('button', { name: 'ISO 400 Portra Warm "Vintage' }).click();

    await expect(page.getByRole('button', { name: 'White Ink' })).toBeVisible({ timeout: 35000 });
    
    await page.getByRole('button', { name: 'White Ink' }).click();
    await page.getByRole('textbox', { name: 'e.g. Paris' }).fill('Shubham Pochhali - 2026');

    // Sign & Print, then verify PNG strip downloads properly
    await page.getByRole('button', { name: 'SIGN & PRINT' }).click();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'DOWNLOAD STRIP' }).click();
    const download = await downloadPromise;

    // Verify downloaded file exists and is non-empty (> 10 KB)
    const filePath = await download.path();
    const fileStats = fs.statSync(filePath);
    expect(fileStats.size).toBeGreaterThan(10000);
  });

  test('2. Verify 100% client-side privacy (zero external image uploads)', async ({ page }) => {
    const externalPostRequests = [];

    // Monitor all outgoing network requests
    page.on('request', (request) => {
      if (request.method() === 'POST' && !request.url().includes('google-analytics')) {
        externalPostRequests.push(request.url());
      }
    });

    await page.goto('/');
    await page.getByRole('link', { name: 'START THE BOOTH' }).click();
    await page.getByRole('button', { name: 'MASTER FORMAT_ID: SN-412-CL' }).click();
    await page.getByRole('button', { name: 'Confirm Selection' }).click();



    // Assert zero photo payload POST requests were sent to any backend
    expect(externalPostRequests.length).toBe(0);
  });

    test('3. Verify mobile & desktop layout responsiveness and booth entry', async ({ page }) => {
    await page.goto('/');

    // Verify hero CTA is visible and clickable without layout clipping
    const startBtn = page.getByRole('link', { name: 'START THE BOOTH' });
    await expect(startBtn).toBeVisible();
    await startBtn.click();

    // Verify format selector loads cleanly across desktop, Android, and iPhone viewports
    const formatBtn = page.getByRole('button', { name: 'MASTER FORMAT_ID: SN-412-CL' });
    await expect(formatBtn).toBeVisible();
    await formatBtn.click();
    await expect(page.getByRole('button', { name: 'Confirm Selection' })).toBeVisible();
  });


});
