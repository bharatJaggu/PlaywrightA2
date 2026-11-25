import {test , expect} from "@playwright/test" 

test("task2" , async ({page})=>{
    await page.goto("https://demowebshop.tricentis.com/"); 
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill("bharat1234@gmail.com");
    await page.locator("#Password").fill("Bharat"); //invalid password 
    await page.locator(".login-button").click() ;
    let error = await page.locator(".validation-summary-errors"); 
    await expect(error).toContainText("The credentials provided are incorrect"); 
    await expect(error).toBeVisible() ; 
})