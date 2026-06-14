import {Page, Locator, expect} from '@playwright/test';


export class CartPage {
    readonly page: Page
    readonly cartTitle: Locator;
    readonly cartItems: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartTitle = page.getByText('Your Cart');
        this.checkoutButton = page.getByRole('button', {name: 'Checkout'});
        this.continueShoppingButton = page.getByRole('button', {name: 'Continue Shopping'});
        this.cartItems = page.locator('.cart_item');
    }

    async verifyCartPage() {
        await expect(this.cartTitle).toBeVisible();
        await expect(this.checkoutButton).toBeVisible();
        await expect(this.cartItems).toHaveCount(6);
        
    }

    async gotoCheckout() {
        await this.checkoutButton.click();
    }

    async removeItemFromCart(itemName: string) {
        
        await this.page.locator(`[data-test="remove-${itemName}"]`).click();
        await expect(this.continueShoppingButton).toBeVisible();
        
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
    
}   
