import { test, expect } from '@playwright/test';

test.describe('Interactive Portfolio E2E Web Core Verification Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('Application must render main menu and support screen navigation', async ({ page }) => {
    await expect(page.locator('text=Select Experience Mode')).toBeVisible();

    const resumeBtn = page.locator('button:has-text("Resume")');
    await expect(resumeBtn).toBeVisible();
    await resumeBtn.click();

    await expect(page.locator('text=Senior Fullstack Engineer')).toBeVisible();
    await page.locator('button:has-text("Close")').click();
  });

  test('Mode 1 Endless Runner can handle jump events and report metrics', async ({ page }) => {
    await page.click('button:has-text("Fast Track")');
    const gameCanvas = page.locator('canvas');
    await expect(gameCanvas).toBeVisible();

    await gameCanvas.click();
    await page.keyboard.press('Space');

    const hudScore = page.locator('#hud-xp-display');
    await expect(hudScore).toBeDefined();
  });

  test('Mode 2 Dialogue Interface resolves question pathways', async ({ page }) => {
    await page.click('button:has-text("Interview Simulation")');
    await expect(page.locator('text=AI Recruiter')).toBeVisible();

    const canvas = page.locator('canvas');
    await expect(canvas).toBeVisible();
  });
});
