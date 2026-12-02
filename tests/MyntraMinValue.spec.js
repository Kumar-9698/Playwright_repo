import { test } from '@playwright/test'

test('Myntra MInimum value Task', async ({ page }) => {


  await page.goto('https://www.myntra.com/boy-tshirts')

  //Task 1: To find the tital listed products count
  const productsCount = await page.locator('//li[@class="product-base"]').count();
  console.log('Total Products in the page ' + productsCount);

  //Task 2:  To find minimum value in discounted price
  const discountedPrices = page.locator('//span[@class="product-discountedPrice"]');
  console.log('Total discounted products count ' + await discountedPrices.count());


  const prices = await discountedPrices.allTextContents();
  const values = prices.map(price => Number(price.replace(/\D/g, '')));
  const discountminValue = Math.min(...values)
  console.log("Discounted min value: " + discountminValue);

  // Task 3: To print title of discounted products minimum value

  const discountminbrandName = await page.locator(
    '//li[@class="product-base"][.//span[@class="product-discountedPrice"][normalize-space()="Rs. ' + discountminValue + '"]]//h3[@class="product-brand"]').first().textContent();

  console.log("Minimum value Product Title: " + discountminbrandName);

  // TASK 4 - Minimum product title in all 50 products listed
  const combinedXPath = page.locator('//span[@class="product-discountedPrice"] | //div[@class="product-price"]/span[not(@class) and text()]');

  console.log("Combined product count: " + await combinedXPath.count());

  const TotalpricesText = await combinedXPath.allTextContents();

  const totalValues = TotalpricesText.map(totalprice => Number(totalprice.replace(/\D/g, '')));
  const totalMinValue = Math.min(...totalValues)
  console.log("Overall Min Value " + totalMinValue);

  const FinalBrand = await page.locator(
    `//div[@class="product-price"]//span[(@class="product-discountedPrice" or not(@class) and text()) and normalize-space()="Rs. ${totalMinValue}"]/ancestor::div[@class="product-productMetaInfo"]/h3[@class="product-brand"]`).first().textContent();


  console.log("Overall Minimum value Product Title: " + FinalBrand);



})