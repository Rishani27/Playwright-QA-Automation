import { test, expect } from '@playwright/test';

// TC_CHECKOUT_001 - Complete Checkout
test('Complete Checkout', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');

  await page.click('#checkout');

  await page.fill('#first-name', 'Ramesh');
  await page.fill('#last-name', 'QA');
  await page.fill('#postal-code', '11500');

  await page.click('#continue');
  await page.click('#finish');

  await expect(page.locator('.complete-header'))
    .toHaveText('Thank you for your order!');

});

// TC_CHECKOUT_002 - Checkout Without First Name
test('Checkout Without First Name', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');

  await page.click('#checkout');

  await page.fill('#last-name', 'QA');
  await page.fill('#postal-code', '11500');

  await page.click('#continue');

  await expect(page.locator('[data-test="error"]'))
    .toBeVisible();

});

// TC_CHECKOUT_003 - Checkout Without Postal Code
test('Checkout Without Postal Code', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('.shopping_cart_link');

  await page.click('#checkout');

  await page.fill('#first-name', 'Ramesh');
  await page.fill('#last-name', 'QA');

  await page.click('#continue');

  await expect(page.locator('[data-test="error"]'))
    .toBeVisible();

});