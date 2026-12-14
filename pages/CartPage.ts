import {Page,Locator} from "@playwright/test";

export class CartPage {
    readonly page: Page;
    readonly cartItems:Locator;
    readonly itemNames:Locator;
    readonly checkoutButton:Locator;
    readonly continueShoppingButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.cartItems=page.getByTestId('inventory-item');
        this.itemNames=page.getByTestId('inventory-item-name');
        this.checkoutButton=page.getByTestId('checkout');
        this.continueShoppingButton=page.getByTestId('continue-shopping');
       }
       removeButton(productSlug: string): Locator {
    return this.page.getByTestId(`remove-${productSlug}`);
  }

  async removeItem(productSlug: string) {
    await this.removeButton(productSlug).click();
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}