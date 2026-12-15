const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const assert = require('assert');
const LoginPage = require('../../pages/LoginPage');

Before(async function () {
    this.browser = await chromium.launch({ headless: true });
    this.page = await this.browser.newPage();
    this.loginPage = new LoginPage(this.page);
});

After(async function () {
    await this.browser.close();
});

Given('que el usuario ingresa a Sauce Demo', async function () {
    await this.loginPage.open();
});

When('inicia sesión con credenciales válidas', async function () {
    await this.loginPage.login('standard_user', 'secret_sauce');
});

Then('debe visualizar la página de productos', async function () {
    const visible = await this.loginPage.isProductsPageVisible();
    assert.strictEqual(visible, true);
});
When('inicia sesión con el usuario bloqueado', async function () {
    await this.loginPage.open();
    await this.loginPage.login('locked_out_user', 'secret_sauce');
});

Then('debe visualizar un mensaje de error de usuario bloqueado', async function () {
    const mensaje = await this.loginPage.getErrorMessage();

    assert.ok(
        mensaje.includes('Sorry, this user has been locked out'),
        'No se mostró el mensaje esperado'
    );
});
const CartPage = require('../../pages/CartPage');
const CheckoutPage = require('../../pages/CheckoutPage');

When('agrega el producto Sauce Labs Backpack al carrito', async function () {
    this.cartPage = new CartPage(this.page);
    await this.cartPage.addProduct();
});

Then('debe visualizar el producto Sauce Labs Backpack en el carrito', async function () {
    await this.cartPage.openCart();

    const visible = await this.cartPage.isProductVisible();

    assert.strictEqual(visible, true);
});
When('procede al checkout', async function () {
    await this.cartPage.proceedToCheckout();
    this.checkoutPage = new CheckoutPage(this.page);
});

When('completa los datos del comprador', async function () {
    await this.checkoutPage.fillInformation(
        'Adrian',
        'Diaz',
        '15001'
    );
});

When('continúa con el proceso de compra', async function () {
    await this.checkoutPage.continueCheckout();
});

When('finaliza la compra', async function () {
    await this.checkoutPage.finishCheckout();
});

Then('debe visualizar el mensaje de compra completada', async function () {
    const completado = await this.checkoutPage.isOrderComplete();
    assert.strictEqual(completado, true);
});
