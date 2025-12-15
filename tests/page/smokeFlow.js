export class smokeFlow{
    constructor (page){
        this.page=page;
        this.menu=page.getByLabel('Bells and Chimes', { exact: true })
        this.subMenu=page.locator('#header-c').getByText('Koshi Chimes')
        this.product=page.getByRole('link', { name: 'Best Selling 🔥 Aqua Tuning' })
        this.qty=page.getByRole('button', { name: 'Increase Quantity of undefined' })
        this.addToCart=page.locator('#form-action-addToCart')
        this.closeCart=page.getByRole('button', { name: 'close' })
    
    }
    async navigateToProduct(){
        await this.menu.click()
        await this.subMenu.click()
        await this.product.click()
        await this.qty.click()
        await this.addToCart.click()
        await this.closeCart.click()
    }

}