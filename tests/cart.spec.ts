import { test, expect } from '@playwright/test';

// TC_CART_001 - Add Product To Cart
test('Add Product To Cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');

  await expect(page.locator('.shopping_cart_badge'))
    .toHaveText('1');

});

// TC_CART_002 - Remove Product From Cart
test('Remove Product From Cart', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');

  await expect(page.locator('.shopping_cart_badge'))
    .toHaveText('1');

  await page.click('#remove-sauce-labs-backpack');

  await expect(page.locator('.shopping_cart_badge'))
    .toHaveCount(0);

});

// TC_CART_003 - Verify Cart Badge Count
test('Verify Cart Badge Count', async ({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  await page.click('#add-to-cart-sauce-labs-backpack');
  await page.click('#add-to-cart-sauce-labs-bike-light');

  await expect(page.locator('.shopping_cart_badge'))
    .toHaveText('2');

});