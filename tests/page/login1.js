export class login1{
    constructor (page){
        this.page=page;
        this.popupClose=page.locator('[class="z-index-1000 animation-finished"]')
        this.login=page.locator('[aria-label="My Account"]')
        this.email=page.getByRole('textbox', { name: 'Email Address:' })
        this.password=page.getByRole('textbox', { name: 'Password:' })
        this.signIn=page.getByRole('button', { name: 'Sign in' })
    }

    async launchUrl(url){
        await this.page.goto(url)
        await this.popupClose.click()
    }

    async signInToSite(email, password){
        await this.login.click()
        await this.email.fill(email)
        await this.password.fill(password)
        await this.signIn.click()
    }
}
