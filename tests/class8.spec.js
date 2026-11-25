//child pages --> when clicked on an element or link it will redirect 
//itself to a new page and that new page is known as child page x

import {test , expect } from "@playwright/test" ; 

test("child page"  , async ({browser})=>{
    let context = await browser.newContext(); 
    let page = await context.newPage(); 
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"); 
    let [childPage] = await Promise.all([context.waitForEvent('page'),
          page.getByRole("link" , {name :"OrangeHRM, Inc"}).click()]) ; 
    await childPage.getByRole("button", {name :"Contact Sales"}).first().click() ; 
    await childPage.waitForTimeout(4000) ; 
})

//frame handling 
//frame --> website or page opened inside another page ( parent page )


test("frame"  , async ({browser})=>{
    let context = await browser.newContext(); 
    let page = await context.newPage();
    await page.goto("https://ui.vision/demo/iframes"); 
    let frame1 = await page.frame({url:"https://docs.google.com/forms/d/e/1FAIpQLScP-K8zi-9ar0MCq93D3VIFhegSNPveBfdLqiMfTYR9Q1iSKQ/viewform?embedded=true"})
    await frame1.locator(".Id5V1").first().click() ; 
    await page.waitForTimeout(4000) ; 
})

