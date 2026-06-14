import {test as base, expect} from '@playwright/test';
import { LoginPage } from './pages/loginpage';
import { InventoryPage } from './pages/InventoryPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

export {expect};

type MyFixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  loggedInPage: void
  cartWithItems: void
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({page}, use) => {

        const loginPage  = new LoginPage(page);
        await use (loginPage);

    },

    inventoryPage: async ({page}, use) => {

        const inventoryPage = new InventoryPage(page);
        await use (inventoryPage);

    },

    cartPage: async ({page}, use) => {

        const cartPage = new CartPage(page);
        await use (cartPage);

    },

    checkoutPage: async ({page}, use) => {

        const checkOutPage = new CheckoutPage(page);
        await use (checkOutPage);

    },

    loggedInPage: async ({loginPage}, use) => {

        await loginPage.goto();
        await loginPage.login('standard_user', 'secret_sauce');
        await use();
    },

    cartWithItems: async ({loggedInPage, inventoryPage}, use) => {

        await inventoryPage.addItemToCart('sauce-labs-backpack');
        await inventoryPage.addItemToCart('sauce-labs-bike-light');
        await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
        await inventoryPage.addItemToCart('sauce-labs-onesie');
        await inventoryPage.addItemToCart('sauce-labs-fleece-jacket');
        await inventoryPage.addItemToCart('test.allthethings()-t-shirt-(red)');
        await use();
    },

});