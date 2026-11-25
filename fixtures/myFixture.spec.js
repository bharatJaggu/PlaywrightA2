//import { test , expect } from "@playwright/test" ; 
//const { test , expect } = require("@playwright/test")
//above are the two ways to import the playwright test into the test file 

const { test :Base } = require("@playwright/test")

export const test = Base.extend({
    webPage : async({page} , use) =>{
    await page.goto("https://demowebshop.tricentis.com/"); 
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill("bharat1234@gmail.com"); 
    await page.locator("#Password").fill("Bharat@123"); 
    await page.locator(".login-button").click() ;
    await use(page); 
    await  console.log("test completed") // tear down for clean up 
    }

    
})