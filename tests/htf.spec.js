import { Login } from "./page/login";
import {test, expect, chromium} from '@playwright/test'
import { Collection } from "./page/collection ";

test('@smoke sign in to site',async({page})=>{
    const login = new Login(page)
    await login.launchUrl("https://www.htfhardware.com/")
    await login.signInToSite("ajeeshmadhavan.s@innoppl.com","Test@123")
    const collection = new Collection(page)
    await collection.navigateToCollection()
})