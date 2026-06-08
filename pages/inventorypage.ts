import { Page } from '@playwright/test';

export class InventoryPage {

  constructor(private page: Page) {}

  async addBackpackToCart() {
    await this.page.click('#add-to-cart-sauce-labs-backpack');
  }

  async addBikeLightToCart() {
    await this.page.click('#add-to-cart-sauce-labs-bike-light');
  }

  async removeBackpackFromCart() {
    await this.page.click('#remove-sauce-labs-backpack');
  }
}