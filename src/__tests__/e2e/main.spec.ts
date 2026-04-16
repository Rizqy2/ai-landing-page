```typescript
// File: ai-landing-page.spec.ts

import { test, expect } from '@playwright/test';

test('should navigate to home page', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('AI Landing Page');
});

test('should display hero section', async ({ page }) => {
  await page.goto('/');
  const heroSection = page.locator('section.hero');
  await expect(heroSection).toBeVisible();
  await expect(heroSection.locator('h1')).toContainText('Introduction to AI Startup');
});

test('should display pricing section', async ({ page }) => {
  await page.goto('/');
  const pricingSection = page.locator('section.pricing');
  await expect(pricingSection).toBeVisible();
  await expect(pricingSection.locator('h2')).toContainText('Pricing Plans');
});

test('should display waitlist section', async ({ page }) => {
  await page.goto('/');
  const waitlistSection = page.locator('section.waitlist');
  await expect(waitlistSection).toBeVisible();
  await expect(waitlistSection.locator('h2')).toContainText('Join Our Waitlist');
});

test('should display about section', async ({ page }) => {
  await page.goto('/');
  const aboutSection = page.locator('section.about');
  await expect(aboutSection).toBeVisible();
  await expect(aboutSection.locator('h2')).toContainText('About Our Startup');
});

test('should submit waitlist form', async ({ page }) => {
  await page.goto('/');
  const waitlistForm = page.locator('section.waitlist form');
  await waitlistForm.locator('input[name="email"]').fill('test@example.com');
  await waitlistForm.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/waitlist\/thank-you/);
});

test('should validate waitlist form', async ({ page }) => {
  await page.goto('/');
  const waitlistForm = page.locator('section.waitlist form');
  await waitlistForm.locator('button[type="submit"]').click();
  await expect(waitlistForm.locator('input[name="email"]')).toHaveError();
});
```