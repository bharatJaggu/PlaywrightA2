import {test , expect} from "@playwright/test" 

//dblClick() --> it is used click on the given element twice simultaneously 

test("double Click @san" , async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/") ; 
    await page.locator('button[ondblclick="myFunction1()"]').dblclick(); 
    let text = await page.locator("#field2"); 
    await expect(text).toHaveValue("Hello World!"); 
    await page.waitForTimeout(3000); 
})

//toHaveValue() --> used when the value or input value is not present in the html or dom 

