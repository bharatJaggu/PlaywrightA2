import { test , expect} from "@playwright/test"

//locate the element on the website 
//1. css locator 
//2. playwright loactors 

//css locators 
//id 
//#id_value --> #Email
//class 
//.class_value --> .ico-login
//tag_name + attribute + value 

//click() --> it is used to click on the given element 
//type() --> it is used to type or fill the given value or string 
//fill() --> it is used to type or fill the given value or string(rec)

test("login test" , async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/") ; 
    await page.locator(".ico-login").click() ; 
    await page.locator("#Email").fill("bharat1234@gmail.com"); 
    await page.locator("#Password").fill("Bharat@123"); 
    await page.waitForTimeout(3000); 
    await page.locator(".login-button").click() ; 
    //assertion 
    //store the element 
    let logout =  await page.locator(".ico-logout") ; 
    await expect (logout).toHaveText("Log out"); 

    //toHaveText --> it will check whether the given value or string is 
    //is present in the given element or not ( expects exact text )
})

//to run the test on a particular browser 
//npx playwright test test_name --headed --project=chromium 