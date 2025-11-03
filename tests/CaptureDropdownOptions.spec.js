import {test,expect} from '@playwright/test'
test('',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    for(let i=0;i<8;i++){
        await page.keyboard.down('ArrowDown')
        // await page.waitForTimeout(2000)
    }
    let country=await page.locator('#country')
    await country.scrollIntoViewIfNeeded()
    let innerLocators=await country.innerText()
    // console.log(innerLocators)
    let allCheckbox=await page.locator('[type="checkbox"]').all()
    console.log(allCheckbox);
    let ddOptions=await page.locator('//select[@id="country"]/option').all()
    console.log(ddOptions);
    
    let dropdown=[]
    // for(let opt of ddOptions){
    //     let text=await opt.textContent()
    //     // await dropdown.push(text)
    //     console.log(text);  
    // }
    // console.log(dropdown);
    let start=await page.getByRole('button',{name:'START'})
    let startcolor=await start.evaluate(e=>
          window.getComputedStyle(e).getPropertyValue('background-color')
    )
    console.log(startcolor);
    
    await expect(start).toHaveCSS('background-color',startcolor)
    await start.click()
    await page.waitForTimeout(2000)
    let stop=await page.getByRole('button',{name:'STOP'})
    let stopcolor=await stop.evaluate(e=>window.getComputedStyle(e).getPropertyValue('background-color'))
    console.log(stopcolor);
    
    await expect(stop).toHaveCSS('background-color',stopcolor)
    

})