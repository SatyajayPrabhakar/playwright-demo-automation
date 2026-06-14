import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import { InventoryPage } from '../pages/InventoryPage';
import {CartPage} from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';


//login to the app

test('login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await expect(page).toHaveURL(/inventory/);
  await expect(inventoryPage.productsTitle).toBeVisible();
});

//login with invalid credentials

test('invalid login shows error message', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login('invalid_user', 'wrong_password');

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('Username and password do not match');
});


//add items to cart and verify cart badge count

test('add item to cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);

  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');

  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.addItemToCart('sauce-labs-bike-light');
  await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
  await inventoryPage.addItemToCart('sauce-labs-onesie');
  await inventoryPage.addItemToCart('sauce-labs-fleece-jacket');
  await inventoryPage.addItemToCart('test.allthethings()-t-shirt-(red)');
  await expect(inventoryPage.cartBadge).toHaveText('6');
});

//go to cart page and verify contents

test('go to cart page and verify contents', async ({ page }) => {

  const login = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.addItemToCart('sauce-labs-bike-light');
  await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
  await inventoryPage.addItemToCart('sauce-labs-onesie');
  await inventoryPage.addItemToCart('sauce-labs-fleece-jacket');
  await inventoryPage.addItemToCart('test.allthethings()-t-shirt-(red)');
  await expect(inventoryPage.cartLink).toHaveText('6');
  await inventoryPage.goToCart();

  await expect(cartPage.cartTitle).toBeVisible();
  await expect(cartPage.cartItems).toHaveCount(6);


});

//remove item from cart and verify contents

test('remove item from cart and verify contents', async ({ page }) => {
  const login = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');
  await inventoryPage.addItemToCart('sauce-labs-backpack');
  await inventoryPage.addItemToCart('sauce-labs-bike-light');
  await inventoryPage.addItemToCart('sauce-labs-bolt-t-shirt');
  await inventoryPage.addItemToCart('sauce-labs-onesie');
  await inventoryPage.addItemToCart('sauce-labs-fleece-jacket');
  await inventoryPage.addItemToCart('test.allthethings()-t-shirt-(red)');
  await expect(inventoryPage.cartLink).toHaveText('6');
  await inventoryPage.goToCart();

  await cartPage.removeItemFromCart('sauce-labs-fleece-jacket');
  await expect(cartPage.cartItems).toHaveCount(5);
  await cartPage.continueShopping();
  await inventoryPage.goToCart();

});

//cancel checkout and verify redirection to cart page

test('cancel checkout', async ({ page }) => {
  const login = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');   
  await inventoryPage.goToCart();
  await cartPage.checkoutButton.click();
  await checkoutPage.cancelCheckout();

  await expect(checkoutPage.page).toHaveURL(checkoutPage.urlCart);
  

});

//checkout process and order completion

test('checkout process and order completion', async ({ page }) => {
  const login = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await login.goto();
  await login.login('standard_user', 'secret_sauce');   
  await inventoryPage.goToCart();
  await cartPage.checkoutButton.click();
  await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
  await expect(checkoutPage.page).toHaveURL(checkoutPage.urlCheckoutStepTwo);

  await checkoutPage.getItemPrices();
  await checkoutPage.getSubtotal();
  await checkoutPage.getTax();
  await checkoutPage.getTotal();

   // Price validation
  const itemPrices = await checkoutPage.getItemPrices();
  const calculatedSubtotal = itemPrices.reduce((sum, price) => sum + price, 0);
  const displayedSubtotal = await checkoutPage.getSubtotal();
  const tax = await checkoutPage.getTax();
  const total = await checkoutPage.getTotal();

  expect(calculatedSubtotal).toBeCloseTo(displayedSubtotal, 2);
  expect(displayedSubtotal + tax).toBeCloseTo(total, 2);

  await checkoutPage.completeCheckout();

 
  await expect(checkoutPage.page).toHaveURL(checkoutPage.urlCheckoutComplete);
  await expect(checkoutPage.page.getByText('Thank you for your order!')).toBeVisible();

})

