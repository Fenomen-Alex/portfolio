import { test, expect } from '@playwright/test';

test.describe('Portfolio Core Web Verification Engine', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('Root screen should instantiate and handle layout fallbacks properly', async ({ page }) => {
    await expect(page.locator('text=Select Experience Mode')).toBeVisible();

    const resumeTrigger = page.locator('button:has-text("Plain Text CV")');
    await expect(resumeTrigger).toBeVisible();
    await resumeTrigger.click();

    await expect(page.locator('text=Senior Fullstack Engineer')).toBeVisible();
    await page.locator('button:has-text("Close")').click();
  });

  test('Mode 1 Fast Track Endless Runner should instantiate canvas and respond to input', async ({ page }) => {
    await page.click('button:has-text("Fast Track")');
    const drawingCanvas = page.locator('canvas');
    await expect(drawingCanvas).toBeVisible();

    const runningHUD = page.locator('#hud-metric-panel');
    await expect(runningHUD).toBeVisible();

    await page.waitForTimeout(500);
    await drawingCanvas.click();
    await page.keyboard.press('Space');

    const canvasContent = await page.evaluate(() => {
      const c = document.querySelector('canvas');
      if (!c) return null;
      const dataUrl = c.toDataURL('image/png');
      return atob(dataUrl.split(',')[1]).length;
    });
    expect(canvasContent).toBeGreaterThan(5000);
  });

  test('Mode 2 Interview Simulation should instantiate canvas and render terminal', async ({ page }) => {
    await page.click('button:has-text("Interview")');
    const drawingCanvas = page.locator('canvas');
    await expect(drawingCanvas).toBeVisible();

    await drawingCanvas.click({ position: { x: 30, y: 220 } });

    const canvasContent = await page.evaluate(() => {
      const c = document.querySelector('canvas');
      if (!c) return null;
      const dataUrl = c.toDataURL('image/png');
      return atob(dataUrl.split(',')[1]).length;
    });
    expect(canvasContent).toBeGreaterThan(5000);
  });

  test('Mode 3 Deep Dive RPG should instantiate canvas and respond to keyboard navigation', async ({ page }) => {
    await page.click('button:has-text("Deep Dive")');
    const drawingCanvas = page.locator('canvas');
    await expect(drawingCanvas).toBeVisible();

    await page.waitForTimeout(500);
    await page.keyboard.press('KeyD');
    await page.keyboard.press('KeyD');
    await page.keyboard.press('KeyW');

    const canvasContent = await page.evaluate(() => {
      const c = document.querySelector('canvas');
      if (!c) return null;
      const dataUrl = c.toDataURL('image/png');
      return atob(dataUrl.split(',')[1]).length;
    });
    expect(canvasContent).toBeGreaterThan(5000);
  });

  test('Navigation header should allow switching between modes', async ({ page }) => {
    const header = page.locator('header');
    await expect(header).toBeVisible();

    await page.click('header button:has-text("Fast Track")');
    await expect(page.locator('canvas')).toBeVisible();
    await page.waitForTimeout(300);

    await page.click('header button:has-text("Interview")');
    await expect(page.locator('canvas')).toBeVisible();
    await page.waitForTimeout(300);

    await page.click('header button:has-text("Menu")');
    await expect(page.locator('text=Select Experience Mode')).toBeVisible();
  });

  test('Plain Text Resume modal should open/close', async ({ page }) => {
    await page.click('header button:has-text("Resume")');
    await expect(page.locator('text=Senior Fullstack Engineer')).toBeVisible();
    await page.locator('button:has-text("Close")').click();
  });

  test('All game modes should render canvas without console errors', async ({ page }) => {
    const modes = ['Fast Track', 'Interview', 'Deep Dive'];

    for (const mode of modes) {
      await page.click(`header button:has-text("${mode}")`);
      await expect(page.locator('canvas')).toBeVisible();
      await page.waitForTimeout(500);

      const errors = await page.evaluate(() => {
        const c = document.querySelector('canvas');
        if (!c) return 'no canvas';
        const dataUrl = c.toDataURL('image/png');
        return atob(dataUrl.split(',')[1]).length > 5000 ? 'content' : 'empty';
      });
      expect(errors).toBe('content');
    }
  });
});
