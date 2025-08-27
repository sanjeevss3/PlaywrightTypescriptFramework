import {test, expect, Browser, Page, Locator, BrowserContext} from '@playwright/test'
import {webkit, chromium, firefox} from 'playwright'

test('loginUsingBrowserContext', async() =>{

const browser:Browser = await chromium.launch({headless: false, channel: 'chrome'})

//browserContext1
const browserContext1:BrowserContext = await browser.newContext()
const page1:Page = await browserContext1.newPage()

//browserContext2
const browserContext2:BrowserContext = await browser.newContext()
const page2:Page = await browserContext2.newPage()

//browser1
await page1.goto("https://admin-demo.nopcommerce.com/login?ReturnUrl=%2Fadmin%2F")
const emaiId1:Locator = await page1.locator('#Email')
const password1:Locator = await page1.locator('#Password')
const loginButton1:Locator = await page1.locator('.buttons')
await emaiId1.fill('admin@yourstore.com')
await password1.fill('admin')
await loginButton1.click()

//browser2
await page2.goto("https://admin-demo.nopcommerce.com/login?ReturnUrl=%2Fadmin%2F")
const emaiId2:Locator = await page2.locator('#Email')
const password2:Locator = await page2.locator('#Password')
const loginButton2:Locator = await page2.locator('.buttons')
 await emaiId2.fill('admin@yourstore.com')
 await password2.fill('admin')
await loginButton2.click()

await browserContext1.close()
await browserContext2.close()

browser.close()
await new Promise(() => {}) //prevent your script from exiting. 

})