import { test, expect } from '../fixtures';

test('login with valid credentials', async ({ page, loggedInPage, inventoryPage }) => {
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await expect(inventoryPage.productsTitle).toBeVisible();
});

test('invalid login shows error message', async ({ loginPage }) => {
  await loginPage.goto();
  await loginPage.login('invalid_user', 'wrong_password');
  await expect(loginPage.errorMessage).toBeVisible();
  await expect(loginPage.errorMessage).toContainText('Username and password do not match');
});

test('add item to cart', async ({ inventoryPage, cartWithItems }) => {
  await expect(inventoryPage.cartBadge).toHaveText('6');
});

test('go to cart page and verify contents', async ({ inventoryPage, cartPage, cartWithItems }) => {
  await inventoryPage.goToCart();
  await expect(cartPage.cartTitle).toBeVisible();
  await expect(cartPage.cartItems).toHaveCount(6);
});

test('remove item from cart and verify contents', async ({ inventoryPage, cartPage, cartWithItems }) => {
  await inventoryPage.goToCart();
  await expect(cartPage.cartItems).toHaveCount(6);
  await cartPage.removeItemFromCart('sauce-labs-fleece-jacket');
  await expect(cartPage.cartItems).toHaveCount(5);
});

test('cancel checkout', async ({ page, loggedInPage, inventoryPage, cartPage, checkoutPage }) => {
  await inventoryPage.goToCart();
  await cartPage.goToCheckout();
  await checkoutPage.cancelCheckout();
  await expect(page).toHaveURL(checkoutPage.urlCart);
});

test('checkout process and order completion', async ({ page, inventoryPage, cartPage, checkoutPage, cartWithItems }) => {
  await inventoryPage.goToCart();
  await cartPage.goToCheckout();
  await checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
  await expect(page).toHaveURL(checkoutPage.urlCheckoutStepTwo);

  const itemPrices = await checkoutPage.getItemPrices();
  const calculatedSubtotal = itemPrices.reduce((sum, price) => sum + price, 0);
  const displayedSubtotal = await checkoutPage.getSubtotal();
  const tax = await checkoutPage.getTax();
  const total = await checkoutPage.getTotal();

  expect(calculatedSubtotal).toBeCloseTo(displayedSubtotal, 2);
  expect(displayedSubtotal + tax).toBeCloseTo(total, 2);

  await checkoutPage.completeCheckout();
  await expect(page).toHaveURL(checkoutPage.urlCheckoutComplete);
  await expect(page.getByText('Thank you for your order!')).toBeVisible();
});