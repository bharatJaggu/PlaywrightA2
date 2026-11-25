import { test , expect} from "@playwright/test" ; 
//browser fixture --> recommended when working with more than 1 tab 
//steps to launch a browser using browser fixture 
//1.create a context 
//2.on the created context create a new page

test('launch browser' , async({browser})=>{

    let context = await browser.newContext() ; 
    let page1= await context.newPage() ; // indicates the 1st tab 
    let page2 = await context.newPage() ; // indicates the 2nd tab 

    await page1.goto("https://demowebshop.tricentis.com/"); 
    await page2.goto("https://www.flipkart.com/"); 
    await page1.waitForTimeout(3000); 

})
