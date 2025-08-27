import {test, expect, Browser, Page, Locator} from '@playwright/test'
import {webkit, chromium, firefox} from 'playwright'

test('login', async()=>{
    const browser:Browser= await chromium.launch({headless: false, channel: 'chrome'})
    const page:Page= await browser.newPage(); 

    await page.goto("https://admin-demo.nopcommerce.com/login?ReturnUrl=%2Fadmin%2F")
    const emaiId:Locator = await page.locator('#Email')
    const password:Locator = await page.locator('#Password')
    const loginButton:Locator = await page.locator('.buttons')
    await emaiId.fill('admin@yourstore.com')
    await password.fill('admin')
    await loginButton.click()

    const title = await page.title()
    console.log("home page title: ",title)

    await page.screenshot({path: 'homepage.png'})

    expect(title).toEqual('Dashboard / nopCommerce administration')

    await browser.close()


})
