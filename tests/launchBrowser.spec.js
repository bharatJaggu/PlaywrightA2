
//fixtures --> pre defined env 
//in-built fixtures 
// 1. browser 
// 2. page 

//launch browser for single tab project 

import { test , expect } from "@playwright/test" ; 
// test --> allow us to write the tests 
// expect --> allow us to write the expected results (assertions)
test("launch browser 1" ,async({page})=>{

    // page --> opens a incognito browser / browser context + tab (page)
    // no cookies or sessions or details stored 
    // test is written 
    await page.goto("https://demowebshop.tricentis.com/"); 
    await page.waitForTimeout(5000); 
})
//npx playwright test launchBrowser.spec.js --headed 
//--headed -> will run the test in headed mode ( visible mode )