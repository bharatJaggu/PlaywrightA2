//keyboard actions 

import { test } from "@playwright/test" ; 

test('keyboard actions @san' , async({page})=>{
    await page.goto('https://demoqa.com/automation-practice-form') ; 
    await page.getByPlaceholder("First Name").fill("bharat"); 
    await page.keyboard.press("Control+A") ; 
    await page.keyboard.press("Control+C") ; 
    await page.keyboard.press("Tab"); 
    await page.keyboard.press("Control+V"); 
    await page.keyboard.press()
    await page.waitForTimeout(4000); 
})