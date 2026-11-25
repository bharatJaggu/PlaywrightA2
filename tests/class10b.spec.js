//group the tests 
//npm playwright test --grep "group name" --> it will execute wrt entire folder 
//npx playwright test fileName --grep "group name"--> it will execute wrt the given file name 

import {test , expect } from "@playwright/test" ; 

test.describe("group1" , ()=>{
    test("multiple selects" , async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.getByLabel("Colors:").selectOption(["Red", "Green" , "Yellow"]); 
    await page.waitForTimeout(5000); 
})

test("double Click" , async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/") ; 
    await page.locator('button[ondblclick="myFunction1()"]').dblclick(); 
    let text = await page.locator("#field2"); 
    await expect(text).toHaveValue("Hello World!"); 
    await page.waitForTimeout(3000); 
})
})


test.describe("group2" , ()=>{
test("drag and drop 1 " , async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    let element = await page.locator("#draggable"); 
    let source = await page.locator("#droppable") ;
    await element.dragTo(source); 
    await page.waitForTimeout(3000); 
})

test("simple alert" , async ({page})=>{
    page.on("dialog" , (dailog)=>{
        dailog.accept(); 
    })
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.getByRole("button" ,{name:"Simple Alert"}).click() ; 

})
})




