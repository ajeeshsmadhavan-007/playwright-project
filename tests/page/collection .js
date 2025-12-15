export class Collection {
    constructor (page){
        this.page=page;
        this.menu=page.getByRole('link', { name: 'PRODUCTS' })
        this.subMenu=page.getByRole('link', { name: 'COMPARTMENT LATCHES' })
    }
        
    async navigateToCollection(){
        await this.menu.hover({ force: true })
        //await this.subMenu.waitFor({ state: 'visible' }) 
        await this.subMenu.click()
    }
}