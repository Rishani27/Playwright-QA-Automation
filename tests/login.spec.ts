import { test, expect } from '@playwright/test';

test('Valid Login Test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  await expect(page).toHaveURL(/inventory/);

});

test('Invalid Login Test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'wrong_password');

  await page.click('#login-button');

  await expect(page.locator('[data-test="error"]')).toBeVisible();

});

test('Empty Username Test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  await expect(page.locator('[data-test="error"]')).toBeVisible();

});

test('Empty Password Test', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');

  await page.click('#login-button');

  await expect(page.locator('[data-test="error"]')).toBeVisible();

});