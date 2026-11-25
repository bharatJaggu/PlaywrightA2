//multiple selects 
import {test , expect } from "@playwright/test" ; 

test("multiple selects @san" , async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.getByLabel("Colors:").selectOption(["Red", "Green" , "Yellow"]); 
    await page.waitForTimeout(5000); 
})

//selecting  multiple options in a drop down we use array in the select option function 
//example selectOption(['value 1' , 'value 2' ,......'value n']); 