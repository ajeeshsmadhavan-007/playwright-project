export class Login {
    constructor (page){
        this.page=page;
        this.login=page.locator('[class="my-account"]')
        this.email=page.locator('[id="email"]')
        this.password=page.locator('[title="Password"]')
        this.signIn=page.getByRole('button', { name: 'Sign In' })
    }

    async launchUrl(url){
        await this.page.goto(url)
    }

    async signInToSite(email, password){
        await this.login.click()
        await this.email.fill(email)
        await this.password.fill(password)
        await this.signIn.click()
    }
}