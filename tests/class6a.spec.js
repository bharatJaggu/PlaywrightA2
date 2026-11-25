//upload files 
import {test , expect } from "@playwright/test"; 

//upload single file 

test("upload single file @endToend" , async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.locator("#singleFileInput").setInputFiles("tests/webtech_Questions.pdf"); 
    await page.waitForTimeout(5000); 
})

//upload multiple files 
test("upload multiple files" , async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.locator("#singleFileInput").setInputFiles(["tests/webtech_Questions.pdf" , "tests/OpencartSetup.pdf"]); 
    await page.waitForTimeout(5000); 
})
