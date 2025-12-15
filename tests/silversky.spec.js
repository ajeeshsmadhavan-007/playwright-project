import {test, expect, chromium} from '@playwright/test'
import { login1 } from './page/login1'
import { smokeFlow } from './page/smokeFlow'    

test('@smoke1 sign in to site',async({page})=>{
    const login = new login1(page)
    await login.launchUrl("https://www.silverskyimports.com")
    await login.signInToSite("madhan.s@innoppl.com","Test@123")
    const smoke = new smokeFlow(page)
    await smoke.navigateToProduct()
})
