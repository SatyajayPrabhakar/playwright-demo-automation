import {Page, Locator, expect} from '@playwright/test';


export class CheckoutPage {
    readonly page: Page;
    readonly checkoutTitle: Locator;
    readonly firstnameInput: Locator;
    readonly lastnameInput :Locator;
    readonly pincodeInput: Locator;
    readonly continueButton: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;
    readonly orderConfirmationMessage: Locator;
    readonly urlCheckoutStepOne = 'https://www.saucedemo.com/checkout-step-one.html';
    readonly urlCheckoutStepTwo = 'https://www.saucedemo.com/checkout-step-two.html';
    readonly urlCheckoutComplete = 'https://www.saucedemo.com/checkout-complete.html';
    readonly urlCart = 'https://www.saucedemo.com/cart.html';



    constructor (page: Page) {

        this.page = page;
        this.checkoutTitle = page.getByText('Checkout: Your Information');;
        this.firstnameInput = page.getByPlaceholder('First Name');
        this.lastnameInput = page.getByPlaceholder('Last Name');
        this.pincodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueButton = page.getByRole('button', {name: 'Continue'});
        this.finishButton = page.getByRole('button', {name: 'Finish'});
        this.cancelButton = page.getByRole('button', {name: 'Cancel'});
        this.orderConfirmationMessage = page.getByText('Thank you for your order!');
    }

    async verifyCheckoutPage() {
        await expect(this.checkoutTitle).toBeVisible();
        await expect(this.firstnameInput).toBeVisible();
        await expect(this.lastnameInput).toBeVisible();
        await expect(this.pincodeInput).toBeVisible();
        await expect(this.continueButton).toBeVisible();
        await expect(this.cancelButton).toBeVisible();
        
    }

    async cancelCheckout() {
        await this.cancelButton.click();    
    }

    async fillCheckoutInformation(firstname: string, lastname: string, pincode: string) {
        await this.firstnameInput.fill(firstname);
        await this.lastnameInput.fill(lastname);
        await this.pincodeInput.fill(pincode);
        await this.continueButton.click();
        
    }

    async completeCheckout() {

        await this.finishButton.click();
        await expect(this.orderConfirmationMessage).toBeVisible();

    }


    // Price validation methods
  async getItemPrices(): Promise<number[]> {
    const prices = await this.page.locator('[data-test="inventory-item-price"]').allTextContents();
    return prices.map(price => parseFloat(price.replace('$', '')));
  }

  async getSubtotal(): Promise<number> {
    const subtotalText = await this.page.locator('[data-test="subtotal-label"]').textContent();
    return parseFloat(subtotalText!.replace('Item total: $', ''));
  }

  async getTax(): Promise<number> {
    const taxText = await this.page.locator('[data-test="tax-label"]').textContent();
    return parseFloat(taxText!.replace('Tax: $', ''));
  }

  async getTotal(): Promise<number> {
    const totalText = await this.page.locator('[data-test="total-label"]').textContent();
    return parseFloat(totalText!.replace('Total: $', ''));
  }

}




