
class CartPage {
    constructor(page) {
        this.page = page;

        this.addProductButton = page.locator(
            '#add-to-cart-sauce-labs-backpack'
        );

        this.cartButton = page.locator(
            '.shopping_cart_link'
        );
        this.checkoutButton = page.locator(
            '[data-test="checkout"]'
        );

        this.productInCart = page.locator(
            '.cart_item .inventory_item_name'
        );
    }
    async proceedToCheckout() {
        await this.checkoutButton.click();
    }
    async addProduct() {
        await this.addProductButton.click();
    }

    async openCart() {
        await this.cartButton.click();
    }

    async isProductVisible() {
        await this.productInCart.waitFor({
            state: 'visible',
            timeout: 10000
        });

        return await this.productInCart.isVisible();
    }
}

module.exports = CartPage;
