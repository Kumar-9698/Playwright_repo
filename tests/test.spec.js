import {test} from'@playwright/test'

test('Test script 01', async({page})=>{

    await page.goto('https://www.amazon.in/');

    console.log("page Title: " + await page.title());

    await page.waitForTimeout(3000);

    await page.locator('#er').click();
})