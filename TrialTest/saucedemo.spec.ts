import {test, expect} from '@playwright/test';

test('Login with invalid credentials', async ({page}) => {

    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('visual_user');
        await page.getByPlaceholder('Password').fill('secret123_sauce');

        await page.getByRole('button', {name:'Login'}).click();
            await expect(page.locator('[data-test="error"]')).toBeVisible({timeout: 5000}); 
            await expect(page.locator('[data-test="error"]'))
            .toHaveText('Epic sadface: Username and password do not match any user in this service', {timeout: 5000});

});

test('Login with valid credentials and verify products page', async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('visual_user');


    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', {name:'Login'}).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');    
    await expect(page.getByText('Products')).toBeVisible();


});

test('Add items to cart and verify cart contents', async ({page}) => {
    
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('visual_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', {name:'Login'}).click();
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
        await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
        await page.locator('[data-test="shopping-cart-badge"]').click();
        await expect(page.getByText('Your Cart')).toBeVisible();
        await page.locator('[data-test="remove-test.allthethings()-t-shirt-(red)"]').click();
        await page.getByRole('button', {name:'Continue Shopping'}).click();
                await page.locator('[data-test="shopping-cart-badge"]').click();
                        await expect(page.getByText('Your Cart')).toBeVisible();
                        await expect(page.locator('.cart_item')).toHaveCount(5);
        await page.getByRole('button', {name: 'Checkout'}).click();


});

test('Checkout process and order completion', async ({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('visual_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', {name:'Login'}).click();
        await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
        await page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]').click();
        await page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]').click();
        await page.locator('[data-test="shopping-cart-badge"]').click();
        await expect(page.getByText('Your Cart')).toBeVisible();
        await page.locator('[data-test="remove-test.allthethings()-t-shirt-(red)"]').click();
        await page.getByRole('button', {name:'Continue Shopping'}).click();
                await page.locator('[data-test="shopping-cart-badge"]').click();
                        await expect(page.getByText('Your Cart')).toBeVisible();
                        await expect(page.locator('.cart_item')).toHaveCount(5);
        await page.getByRole('button', {name: 'Checkout'}).click();

        await page.getByPlaceholder('First Name').fill('Mr. Visual');
        await page.getByPlaceholder('Last Name').fill('Testing');
        await page.getByPlaceholder('Zip/Postal Code').fill('12345');
        await page.getByRole('button', {name:'Continue'}).click();

                await expect(page).toHaveURL('https://www.saucedemo.com/checkout-step-two.html');
                await expect(page.getByText('Checkout: Overview')).toBeVisible();


    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(['$29.99', '$15.99', '$7.99', '$9.99', '$49.99']);
    await expect(page.locator('[data-test="tax-label"]')).toHaveText('Tax: $9.12');
    await expect(page.locator('[data-test="total-label"]')).toHaveText('Total: $123.07');
    
    await page.getByRole('button', {name:'Finish'}).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/checkout-complete.html');
    await expect(page.getByText('Thank you for your order!')).toBeVisible();

    //need to learn how to add these values and verify the total price, tax and subtotal values.
    
});



