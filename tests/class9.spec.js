//child frames , inner frames , nested frames 
//a frame inside another frame is known as child frame 

import { test , expect} from "@playwright/test" ; 

test("iframes handling" , async({browser})=>{
    let context = await browser.newContext() ; 
    let page = await context.newPage() ; 
    await page.goto("https://demo.automationtesting.in/Frames.html#google_vignette"); 
    await page.getByRole("link" , {name:"Iframe with in an Iframe"}).click() ; 
    let Mainframe = await page.frame({url:"https://demo.automationtesting.in/MultipleFrames.html"}); 
    let multipleFrames = await Mainframe.childFrames() ; 
    let childFrame1 = await multipleFrames[0] ; 
    await childFrame1.getByRole("textbox").fill("bharat"); 
    await childFrame1.waitForTimeout(4000) ; 

})

test("task9" , async({browser})=>{
    let context = await browser.newContext() ; 
    let page = await context.newPage() ; 
    await page.goto("https://vinothqaacademy.com/iframe/"); 
    //frameLocator()--> used to identify the frame using css locators 
    let frame3 = await page.frameLocator('iframe[title="Registration Form"]') 
    await frame3.locator("#vfb-5").fill("BHARAT"); 
    await frame3.waitForTimeout(4000) ; 
})