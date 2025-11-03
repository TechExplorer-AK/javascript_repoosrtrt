import {test,expect} from '@playwright/test';
import path from 'path';
test('',async({browser})=>{
  let context=await browser.newContext()
  let page=await context.newPage()
  await page.goto('https://www.amazon.com/')
  await page.locator('#twotabsearchtextbox').first().fill('iphone 16')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(3000)
 let results= page.locator('//div[@data-component-type="s-search-result"]')
 await page.evaluate(() => {
    document.querySelectorAll('img').forEach(img => img.remove());
  });
await page.waitForTimeout(3000)
const products = await results.evaluateAll(items =>
  items.map(el => {
     const obj = {};
    const name = el.querySelector('a h2 span')?.innerText?.trim();
    const price = el.querySelector('.a-price-whole')?.innerText.replace(/[^\d,]/g,'')
    if (name) obj.name = name;
    if (price) obj.price = price;
 
    // Only return if at least one field exists
    return obj
  }).filter(Boolean) // removes undefined 
);
console.log(products);

})