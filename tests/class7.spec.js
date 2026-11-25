//alert handling / dailog box 
//website alert / dailog box can be handeled directly using locators or modern locators 
//js alerts have to be handled explicitly 
import {test , expect} from "@playwright/test"; 
//alerts are classified into 3 types 
//simple alert --> always has only one button to click 
//confirmation alert --> has 2 buttons ( positive and negative)
//prompt alert -->has 2 buttons ( positive and negative) and recieves a prompt 

//simple alert 

test("simple alert" , async ({page})=>{
    page.on("dialog" , (dailog)=>{
        dailog.accept(); 
    })
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.getByRole("button" ,{name:"Simple Alert"}).click() ; 

})

test("confirmation alert" , async ({page})=>{
    page.on("dialog" , (dailog)=>{
        dailog.dismiss(); 
    })
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.getByRole("button" ,{name:"Confirmation Alert"}).click() ; 
})

test("prompt alert" , async ({page})=>{
    page.on("dialog" , (dailog)=>{
        dailog.accept("Bharat"); 
    })
    await page.goto("https://testautomationpractice.blogspot.com/"); 
    await page.getByRole("button" ,{name:"Prompt Alert"}).click() ; 
    let alertMsg = await page.locator("#demo"); 
    await expect(alertMsg).toHaveText("Hello Bharat! How are you today?")
    //shadow root handling can be done using modern loactors 
    await page.getByRole("button" , {name :"Choose File"}).last().setInputFiles("tests/OpencartSetup.pdf"); 
    await page.waitForTimeout(5000); 
}) 



