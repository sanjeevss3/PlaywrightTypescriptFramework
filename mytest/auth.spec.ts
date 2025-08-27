import {test, expect, Browser, Page, Locator, BrowserContext} from '@playwright/test'
import {webkit, chromium, firefox} from 'playwright'


test('authtest', async() => {
    const browser:Browser= await firefox.launch({headless: false})
    const page:Page= await browser.newPage(); 

  const username = 'admin';
  const password = 'admin';

  await page.setExtraHTTPHeaders({
    Authorization: createAuthHeader(username, password),
  });

  await page.goto('https://the-internet.herokuapp.com/basic_auth');

});

function createAuthHeader(username: string, password: string): string {
  const encoded = Buffer.from(`${username}:${password}`).toString('base64');
  return `Basic ${encoded}`;
}
